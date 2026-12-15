(() => {
  const BUILD = 108;  // bump with ?v= in the pages — lets anyone confirm which build a browser is running
  const config = window.PROTOTYPE_CONFIG || {};
  // Each agent has a keyword set tuned to the kinds of businesses that genuinely need it
  // (typed "type of company" text drives the ranking) and a deliberately DISTINCT scene —
  // its own outfit, props and environment — so the generated marketplace portraits don't
  // all end up in the same room wearing the same thing.
  const catalog = [
    {id:'logistics',icon:'▣',name:'Logistics Agent',industries:['retail','all'],keywords:['e-commerce','ecommerce','shipping','delivery','logistics','warehouse','freight','courier','luggage','travel','orders','tracking','parcel','auspost','carrier','shopify','fulfilment','fulfillment','supply','store','shop'],summary:'Tracks every order and shipment, chases carriers and keeps customers informed.',portrait:'/assets/agents/agent-logistics.webp',team:'Logistics',scene:'It is a logistics agent wearing a hi-vis orange safety vest and holding a barcode scanner, standing in a busy warehouse aisle between tall shelves of labelled parcels, with a conveyor belt of boxes and a shipping-routes wall map behind it.',mcps:['Shopify','ShipStation','AfterShip','Gmail','Slack'],outcomes:['Track every order from checkout to doorstep','Chase carriers on late or stuck shipments','Send customers proactive delivery updates','Flag lost parcels before customers complain','Prepare daily fulfilment summaries']},
    {id:'marketing',icon:'✦',name:'Marketing Agent',industries:['retail','technology','all'],keywords:['e-commerce','ecommerce','marketing','ads','advertising','paid','ppc','seo','social','brand','growth','shop','store','d2c','retail','campaign'],summary:'Runs your campaigns end to end — paid ads, SEO and social — and reports what actually converts.',portrait:'/assets/agents/agent-marketing.webp',team:'Marketing',scene:'It is a marketing agent wearing a stylish beret and round glasses, holding a colour-swatch tablet in a bright creative studio, surrounded by mood boards, a ring light, and floating holographic ad-campaign dashboards with rising graphs.',mcps:['Google Ads','Meta Ads','Google Analytics','Klaviyo','Canva'],outcomes:['Draft and schedule ad campaigns','Rebalance spend toward what converts','Prepare weekly performance reports','Keep product listings search-friendly','Draft on-brand social and email content']},
    {id:'support',icon:'◉',name:'Support Agent',industries:['retail','healthcare','technology','all'],keywords:['support','enquiry','ticket','customer service','help desk','reply','triage','complaint','inbox','customer'],summary:'Triages customer enquiries, drafts helpful replies and escalates what matters.',portrait:'/assets/agents/agent-support.webp',team:'Support',scene:'It is a customer support agent wearing an over-ear headset with a boom microphone, sitting at a cosy help-desk pod with a warm desk lamp, a mug, and a wall of floating chat bubbles and five-star reviews behind it.',mcps:['Zendesk','Intercom','Gmail','Slack','Microsoft Teams'],outcomes:['Classify every inbound enquiry','Draft replies in your support voice','Surface urgent or sensitive cases','Find answers from your knowledge base','Track recurring customer issues']},
    {id:'returns',icon:'⇄',name:'Returns Agent',industries:['retail','all'],keywords:['e-commerce','ecommerce','returns','refund','exchange','warranty','rma','store','shop','retail','luggage'],summary:'Handles returns and exchanges end to end — labels, refunds and restocking.',portrait:'/assets/agents/agent-success.webp',team:'Support',scene:'It is a returns agent wearing a red apron and holding a tape gun, standing at a returns counter stacked with open parcels and bubble wrap, scanning a prepaid return label under a big hanging RETURNS & EXCHANGES sign.',mcps:['Shopify','Loop Returns','Stripe','Gmail','Slack'],outcomes:['Issue return labels automatically','Approve straightforward refunds instantly','Spot serial refunders and fraud patterns','Route damaged-item claims with photos','Report the top reasons items come back']},
    {id:'sales',icon:'↗',name:'Sales Agent',industries:['professional-services','technology','all'],keywords:['sales','lead','prospect','crm','outreach','follow up','pipeline','revenue','deal','b2b','wholesale'],summary:'Qualifies opportunities, researches prospects and keeps every follow-up moving.',portrait:'/assets/agents/agent-sales.webp',team:'Sales',scene:'It is a sales agent wearing a sharp navy blazer and a wireless earpiece, leaning on a standing desk on a glass-walled sales floor at golden hour, with a big screen of pipeline deal cards and a ringing phone beside it.',mcps:['HubSpot','Salesforce','Gmail','Slack','LinkedIn'],outcomes:['Research every new lead automatically','Score and prioritise opportunities','Draft outreach in your company voice','Schedule timely follow-ups','Keep your CRM records current']},
    {id:'inventory',icon:'▤',name:'Inventory Agent',industries:['retail','construction','all'],keywords:['inventory','stock','sku','restock','warehouse','product','e-commerce','ecommerce','retail','store','shop','supplier'],summary:'Watches stock levels, predicts sell-outs and drafts purchase orders in time.',portrait:'/assets/agents/agent-research.webp',team:'Operations',scene:'It is an inventory agent wearing work gloves and a tool belt with a clipboard holster, counting labelled crates on steel shelving in a stockroom, with a glowing stock-level dashboard on a wall-mounted tablet beside it.',mcps:['Shopify','Cin7','Xero','Google Sheets','Slack'],outcomes:['Watch stock levels across every channel','Predict sell-outs before they happen','Draft purchase orders for approval','Reconcile deliveries against orders','Flag slow movers tying up cash']},
    {id:'invoices',icon:'$',name:'Invoice Agent',industries:['professional-services','retail','construction','all'],keywords:['invoice','finance','accounts','payment','expense','bookkeeping','xero','billing','purchase order','accounting'],summary:'Reads invoices, checks records, flags anomalies and prepares approvals.',portrait:'/assets/agents/agent-invoice.webp',team:'Finance',scene:'It is a finance agent wearing a green accountant’s visor and sleeve garters, seated at a tidy desk with a receipt printer, a vintage calculator and neat stacks of invoices, in front of a softly glowing ledger screen.',mcps:['Xero','MYOB','QuickBooks','Gmail','Google Drive'],outcomes:['Capture invoice data automatically','Match invoices to business records','Flag duplicates and unusual amounts','Prepare approval queues','Produce scheduled finance summaries']},
    {id:'documents',icon:'▥',name:'Document Agent',industries:['professional-services','legal','construction','all'],keywords:['document','proposal','contract','report','brief','policy','pdf','draft','legal','template','law','agency','consult'],summary:'Turns briefs and source material into polished documents using your templates.',portrait:'/assets/agents/agent-copywriting.webp',team:'Documents',scene:'It is a document agent wearing a smart tweed waistcoat and half-moon reading glasses, stamping a thick contract with a wax seal in a wood-panelled library office, beside tall shelves of colour-coded binders and a brass desk lamp.',mcps:['Google Drive','Microsoft 365','Notion','Dropbox','Slack'],outcomes:['Create proposals from approved templates','Summarise long source documents','Prepare client-ready reports','Maintain consistent tone and branding','Route drafts for human approval']},
    {id:'website',icon:'◇',name:'Website Agent',industries:['all'],keywords:['website','content','publish','webflow','wordpress','page','blog','copy','web','online'],summary:'Keeps website content accurate, on-brand and ready for approval before publishing.',portrait:'/assets/agents/agent-coding.webp',team:'Marketing',scene:'It is a website agent wearing a comfy hoodie and headphones around its neck, at a dual-monitor desk in a loft studio at night editing a colourful online storefront, with sticky notes on the window and a small cactus by the keyboard.',mcps:['GitHub','Webflow','WordPress','Google Drive','Slack'],outcomes:['Draft new website pages','Update approved copy and details','Check pages for stale information','Prepare search-friendly metadata','Publish only after human approval']},
    {id:'operations',icon:'✓',name:'Operations Agent',industries:['professional-services','construction','healthcare','all'],keywords:['operations','workflow','project','task','deadline','schedule','coordination','process','compliance','ops','clinic','manufacturing'],summary:'Coordinates repeatable workflows and keeps teams informed when work changes state.',portrait:'/assets/agents/agent-recruiting.webp',team:'Operations',scene:'It is an operations agent wearing a project-manager lanyard and holding a marker, standing at a wall-sized kanban board covered in swim-lanes and sticky notes in a bright planning room, with interlocking gears drawn on a whiteboard behind it.',mcps:['Monday.com','Asana','Notion','Slack','Microsoft Teams'],outcomes:['Turn requests into structured work','Monitor deadlines and blockers','Prepare daily operating summaries','Chase missing information','Escalate exceptions to the right person']}
  ];
  const state = {step:0,q:0,bizType:'',size:'',pains:[],you:'',email:'',optIn:false,optInAt:'',contactSaved:false,emailVerified:null,emailProof:'',codeSent:'',verifyTicket:'',lastCodeFor:'',name:'',biz:'',industry:'',website:'',tools:[],toolsOpen:false,look:'',team:null,teamBusy:false,refPhoto:'',brand:null,refBusy:false,refError:'',slots:[],variant:null,selectedImage:'',done:false,marketImages:{},marketRefKey:'',marketStarted:false,added:[],tab:'profiles',chatActive:0,chatExtra:{},chatTyping:{},company:'',editUses:0,profiles:[],sid:'',startedAt:0,merch:{robot:'__you',product:'tee',color:0,size:'S',qty:1,basket:[],note:false}};
  const root = document.getElementById('prototype-app');
  const co = () => state.company || config.company || 'Your Company';
  // What makes the three designs differ. build and finish suit any character; face only applies
  // when the prospect's words name no subject and the character is a robot (see designBrief).
  const DESIGN_AXES={
    build:['compact and chibi, with a big round head and stubby limbs','tall and slender','chunky and sturdy','small and rounded, hovering just off the ground'],
    face:['two big expressive round eyes','a single friendly camera-lens eye','a wide glowing visor face','a pixel-matrix screen face with a smiley expression'],
    finish:['a soft matte finish','smooth satin surfaces','matte vinyl like a designer toy','clean matte moulded plastic']
  };
  const shuffle=a=>{const c=[...a];for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]];}return c;};
  // With a reference photo the three designs must ALL be recognisably that person, so the
  // body/face axes above (which would give them a hovering ball body or a single camera eye)
  // are not used; only the robot styling varies between designs.
  const PHOTO_STYLES=[
    'a sleek humanoid android with human proportions, smooth panelled skin and glowing seams',
    'a cute chibi robot caricature with a big head and small body, features exaggerated but still recognisable',
    'a chunky retro tin-toy robot with boxy panels, rivets and a warm vintage finish'
  ];
  function dealDesignAxes(){state.axes={build:shuffle(DESIGN_AXES.build),face:shuffle(DESIGN_AXES.face),finish:shuffle(DESIGN_AXES.finish),photoStyle:shuffle(PHOTO_STYLES)};}
  function designBrief(variant){
    const ax=state.axes||{};
    if(state.refPhoto){
      // Likeness first, the prospect's own words last: the proxy trims the brief at 600 chars.
      const style=(ax.photoStyle||PHOTO_STYLES)[variant%3];
      return `A robot version of the person in the reference photo. It must be instantly recognisable as them: same face shape and expression, same hairstyle and hair colour, same skin tone (as the face-plate tone), and the same clothing colours and style, all rebuilt from robot parts. Copy their glasses or facial hair only if the photo actually shows them; never add any. Render it as ${style}. ${state.look}`;
    }
    return lookBrief(state.look,variant,ax);
  }
  // A new design from the prospect's own words: the hatch's three designs and the edit dialog's
  // "Hatch a new look" both come through here.
  function lookBrief(words,variant,ax){
    ax=ax||{};
    const pick=k=>((ax[k]||DESIGN_AXES[k])[variant%4]);
    // The prospect's words decide what the character is (23 Nov). "an airplane" or "a cute orange
    // cat" used to come back as three robots holding tools, because the brief always said "Show
    // ONE robot" and added robot-only traits. Now a named thing, animal or person IS the
    // character, with a light tech touch; only words that name no subject (colours, mood, style)
    // give a robot. Their words must come FIRST: with the rule first and their words last, the
    // model went back to robots (checked against the live proxy). The proxy trims briefs at 600,
    // so their words are cut here, never the rule after them; a long description drops the
    // variety line before it loses words.
    const look=String(words||'').trim();
    const vary=` Make it ${pick('build')}, ${pick('finish')}.`;
    const simple=' Simple and understated: one main colour plus one accent, soft muted tones, rounded shapes, few details, no props or one small one.';
    if(!look)return `A friendly robot with ${pick('face')}.${simple}${vary}`;
    const rule=`". If they name a thing, animal or person, the character IS it (a friendly 3D cartoon mascot, not a robot holding it), with glowing eyes as its tech touch. If they name only colours or mood, it is a friendly robot with ${pick('face')}.${simple}`;
    // Their words open the brief and close it: said once, a short subject ("an airplane") lost to
    // the robot wording about one design in three on the live proxy.
    const close=w=>` The character's body: ${w}.`;
    const lead='The customer\u2019s words for the look: "';
    const full=lead+look+rule+vary+close(look);
    if(full.length<=590)return full;
    const plain=lead+look+rule+close(look);
    if(plain.length<=590)return plain;
    // A long description: their words once, cut to fit, then the rule (never the other way round).
    return lead+look.slice(0,590-lead.length-rule.length)+rule;
  }

  const industry = config.industry || 'professional-services';
  const industryLabel = config.industryLabel || 'Your industry';
  // Real portrait generation through the proxy. If a design can't be drawn (proxy down, page
  // served from a domain the proxy doesn't allow, a used-up limit), that egg says so and offers
  // Try again; it never stands in the stock mascot as if it were a design. generatePortraits:false
  // skips the call on purpose and shows the stock mascot.
  const portraitEndpoint = config.portraitEndpoint || 'https://agent-hatchers-portrait-proxy.vercel.app/api/prototype-portrait';
  const usePortraits = config.generatePortraits !== false && !!portraitEndpoint;
  const chatEndpoint = config.chatEndpoint || portraitEndpoint.replace('prototype-portrait','prototype-chat');
  const brandEndpoint = config.brandEndpoint || portraitEndpoint.replace('prototype-portrait','prototype-brand');
  const teamEndpoint = config.teamEndpoint || portraitEndpoint.replace('prototype-portrait','prototype-team');
  const profileEndpoint = config.profileEndpoint || portraitEndpoint.replace('prototype-portrait','prototype-profile');
  const recommended = new Set(config.recommendedAgents||[]);
  // Eligibility is a business rule, not a ranking score. Names, robot styling,
  // tools and AI/config recommendations must never unlock a physical-goods role.
  // Live/saved business input takes precedence over the prospect template defaults.
  function businessText(){return (state.biz||state.industry ? `${state.biz} ${state.industry}` : `${config.industry||''} ${config.industryLabel||''}`).toLowerCase();}
  function eligibleAgents(){
    const text=businessText().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\b(?:no|not|without|don't|doesn't|do not|does not)\b[^.;\n]*/g,'');
    // Generic commerce words alone are ambiguous for digital products and services.
    const service=/\b(travel|tourism|flights?|holidays?|bookings?|software|saas|digital|downloads?|courses?|training|consultancy|consulting)\b/.test(text);
    const goodsPattern='physical (?:goods|products)|clothing|apparel|footwear|furniture|luggage|jewellery|jewelry|florist|hardware store|gift (?:shop|store)|pet supplies';
    const goods=new RegExp(`\\b(${goodsPattern})\\b`).test(text);
    // A service can also sell goods, but merely mentioning clients' stock or luggage
    // is not evidence that it runs a shop. Require a concrete selling statement.
    const sellsGoods=new RegExp(`\\b(?:sell(?:s|ing)?|retail(?:s|ing)?)\\s+(?:physical\\s+)?(?:${goodsPattern})\\b`).test(text);
    const retail=service?sellsGoods:(goods||/\b(retail|retailer|e-?commerce|wholesale|shopify|online (?:shop|store))\b/.test(text));
    const freight=!service&&/\b(freight|courier|parcels?|shipments?|fulfilment|fulfillment)\b/.test(text);
    const stock=!service&&/\b(inventory|stockroom|warehouse|warehousing|manufacturing|manufacturer|restaurant|café|cafe|bakery|grocery|supermarket)\b/.test(text);
    const allowed={returns:retail,logistics:retail||freight||(!service&&/\b(logistics|distribution)\b/.test(text)),inventory:retail||stock};
    return catalog.filter(a=>Object.hasOwn(allowed,a.id)?allowed[a.id]:a.industries.includes('all'));
  }
  // The researched team overrides the stock catalog entry it is based on: same id (so art,
  // portraits, categories, eligibility and hand-offs keep working), but the name, one-liner,
  // outcomes, tools and portrait scene are the ones written for THIS business. Everything that
  // shows an agent goes through agentById/liveCatalog so a "Recall & Rebooking Agent" never
  // turns back into a "Support Agent" halfway through the dashboard.
  // Marketplace extras are ten MORE researched roles (ids "more-1"…"more-10"), each pinned to a
  // catalog base for artwork, category and hand-offs, but otherwise entirely their own agent.
  const agentById=id=>{
    if(/^more-/.test(String(id))){const x=(state.team&&state.team.extras||[]).find(e=>e.id===id);const b=x&&catalog.find(c=>c.id===x.base);return x&&b?{...b,...x,keywords:[],industries:['all'],bespoke:true,extra:true}:null;}
    const a=catalog.find(x=>x.id===id);if(!a)return null;const o=state.team&&state.team.agents&&state.team.agents[id];return o?{...a,...o,bespoke:true}:a;};
  const extraAgents=()=>(state.team&&state.team.extras||[]).map(e=>agentById(e.id)).filter(Boolean);
  const liveCatalog=()=>[...catalog.map(a=>agentById(a.id)),...extraAgents()];
  function rankAgents(){const text=businessText();const boost=bizBoost(text);const teamIds=(state.team&&state.team.ids)||[];return [...eligibleAgents().map(a=>agentById(a.id)),...extraAgents()].map((agent,index)=>{let score=boost[agent.id]||0;const t=teamIds.indexOf(agent.id);if(t>=0)score+=10000-t*100;if(agent.extra)score+=5000-index;agent.keywords.forEach(k=>{if(text.includes(k))score+=4});if(agent.industries.includes(text.trim()))score+=2;if(recommended.has(agent.id))score+=1;return{agent,score,index};}).sort((a,b)=>b.score-a.score||a.index-b.index);}
  // The 6 best-matched agents for this business get generated portraits + the Recommended row.
  // The researched/ranked six, plus anything the prospect added from the Marketplace.
  const topAgents = () => {
    const eligible=eligibleAgents();
    const suggested=Array.isArray(state.team?.ids)?[...new Set(state.team.ids)].map(id=>eligible.find(a=>a.id===id)).filter(Boolean).map(a=>agentById(a.id)):[];
    const base=suggested.length?suggested:rankAgents().slice(0,6).map(r=>r.agent);
    // Explicit additions are user choices, not stale model recommendations. Preserve them
    // in Agents/Chats on restore; never offer a new ineligible marketplace addition.
    (state.added||[]).forEach(id=>{const a=agentById(id);if(a&&!base.some(b=>b.id===a.id))base.push(a);});
    return base;
  };
  // "Add to your team" on a Marketplace card: the portrait is already drawn, so joining is
  // free and instant — the card is marked Installed and the agent shows up under Agents and Chats.
  function addAgent(id){
    const agent=(eligibleAgents().some(a=>a.id===id)||/^more-/.test(String(id)))?agentById(id):null;if(!agent||topAgents().some(t=>t.id===agent.id))return;
    state.added=[...(state.added||[]),id];celebrate();render();
    document.querySelectorAll('.create-pop').forEach(p=>p.remove());
    const pop=document.createElement('div');pop.className='create-pop wb-pop';pop.innerHTML=`${ci.check}<span><b>${escapeHtml(agent.name)}</b> joined your team — it’s now under Agents and Chats.</span>`;
    document.body.appendChild(pop);setTimeout(()=>pop.classList.add('show'),10);setTimeout(()=>{pop.classList.remove('show');setTimeout(()=>pop.remove(),300)},4600);
  }
  // ---------- Team research: a model reasons about THIS business before we show a team ----------
  // The proxy researches the business first (roles, systems, where the hours go — with a web
  // search when it can) and then designs six agents for it. Each comes back pinned to a catalog
  // base with its own name, one-liner, outcomes, tools and portrait scene; v1 responses (id +
  // does + job only) still work and just keep the stock names. `extra` carries the industry
  // label and connector list from the caller.
  // Each research run gets a number; only the newest one may set the team. (It used to be
  // keyed on the business text, so editing "Type of company" on the create screen — or the
  // field's 60-character cut of a longer intro answer — threw a slow answer away and left the
  // prospect with the generic stock team.)
  let teamRun=0;
  async function researchTeam(biz,research=biz,extra={}){
    state.team=null;state.teamBusy=true;state.teamFor=biz;
    const started=Date.now();const run=++teamRun;
    const eligible=eligibleAgents();
    const roster=eligible.map(a=>({id:a.id,name:a.name,summary:a.summary}));
    let result=null;
    for(let attempt=0;attempt<2&&!result;attempt++){
      if(attempt) await sleep(600);
      try{
        const res=await fetch(teamEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({business:research,industry:extra.industry||'',company:state.company||config.company||'',website:state.website||'',tools:state.tools||[],connectors:extra.connectors||[],roster})});
        const body=await res.json().catch(()=>({}));
        if(res.ok&&body&&Array.isArray(body.team)&&body.team.length>=4){
          const lines={};const ids=[];const agents={};
          // One researched entry → the fields that override its base (null if it is just a stock label).
          const bespoke=(t,a)=>{const name=String(t.name||'').trim();if(!name||name.toLowerCase()===a.name.toLowerCase())return null;
            const o={name:name.slice(0,44),summary:String(t.does||a.summary).slice(0,170)};
            const outcomes=(Array.isArray(t.outcomes)?t.outcomes:[]).map(x=>String(x).trim()).filter(Boolean).slice(0,5);if(outcomes.length>=4)o.outcomes=outcomes;
            const mcps=[...new Set((Array.isArray(t.mcps)?t.mcps:[]).map(x=>String(x).trim()).filter(Boolean))].slice(0,6);if(mcps.length>=2)o.mcps=mcps;
            const scene=String(t.scene||'').trim();if(/^it is a/i.test(scene))o.scene=scene.slice(0,300);
            return o;};
          body.team.forEach(t=>{const a=eligible.find(x=>x.id===t?.id);if(a&&!ids.includes(a.id)){ids.push(a.id);lines[a.id]={does:String(t.does||PLAIN[a.id].does),job:String(t.job||PLAIN[a.id].job)};const o=bespoke(t,a);if(o)agents[a.id]=o;}});
          // Ten more for the marketplace: same bar, pinned to an eligible base, own id.
          const extras=[];const names=new Set(Object.values(agents).map(o=>o.name.toLowerCase()));
          (Array.isArray(body.more)?body.more:[]).forEach(t=>{const a=t&&eligible.find(x=>x.id===(t.base||t.id));if(!a||extras.length>=10)return;const o=bespoke(t,a);if(!o||names.has(o.name.toLowerCase()))return;names.add(o.name.toLowerCase());extras.push({...o,id:'more-'+(extras.length+1),base:a.id,job:String(t.job||'').slice(0,48)});});
          if(ids.length>=4) result={ids:ids.slice(0,6),lines,agents,extras,intro:String(body.intro||''),source:body.researched?'research':'ai',researched:!!body.researched};
        }
        if(res.status===400||res.status===429) break;   // a bad request or a spent limit won't improve on a retry
      }catch(e){/* retry then fall back */}
    }
    if(!result){
      // Keyword ranking with the stock lines — the page still works if the proxy is down.
      state.team=null;const ids=rankAgents().slice(0,6).map(r=>r.agent.id);
      result={ids,lines:Object.fromEntries(ids.map(id=>[id,{does:PLAIN[id].does,job:PLAIN[id].job}])),agents:{},extras:[],intro:'',source:'fallback'};
    }
    // Let the research read as research — never flash the answer in under two seconds.
    const wait=Math.max(0,2400-(Date.now()-started));if(wait) await sleep(wait);
    if(run!==teamRun) return;   // a newer run (they changed the business) owns the result
    state.team=result;state.teamBusy=false;
  }

  // The create screen's "Type of company" can differ from the first answer, and by then the
  // company name is known too. Research again when the business really changed (not just the
  // field cutting a long answer short) or when the first run fell back to the stock team.
  const bizKey=t=>String(t||'').toLowerCase().replace(/\s+/g,' ').trim();
  function needsResearch(){
    if(VIEW_ONLY||!state.biz)return false;
    const now=bizKey(state.biz),was=bizKey(state.teamFor);
    const changed=!was||!(was===now||was.startsWith(now));
    return changed||(!state.teamBusy&&state.team&&state.team.source==='fallback');
  }
  function rerunResearch(){
    const ind=industryOf(state.industry);
    const connectors=[...new Set(catalog.flatMap(a=>a.mcps).concat(TOOLS.map(t=>t.n)))];
    researchTeam(state.biz,researchText(),{industry:ind&&ind.label!==OTHER?ind.label:'',connectors}).then(()=>{if(state.teamBusy)return;teamLanded();});
  }
  // A team that lands after the dashboard is up: redraw with its names, and draw portraits for
  // any of its agents (and marketplace extras) that don't have one yet.
  function teamLanded(){
    if(state.step<4||VIEW_ONLY)return;
    render();
    if(state.marketStarted&&!marketWaiting){state.marketStarted=false;generateMarket();}
  }

  const button = (label, action, secondary=false) => `<button class="btn ${secondary?'btn-secondary':'btn-primary'}" data-action="${action}">${label}</button>`;
  const bot = (extra='') => `<div class="bot ${extra}" role="img" aria-label="Agent design"></div>`;
  const micSvg = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8"/></svg>';
  const ci = {
    server:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
    link:'<svg viewBox="0 0 24 24"><path d="M9 17H7A5 5 0 017 7h2M15 7h2a5 5 0 010 10h-2M8 12h8"/></svg>',
    key:'<svg viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.5 12.5 20 3l1.5 1.5M17 6l2 2"/></svg>',
    arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff:'<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.9 4.2A10 10 0 0112 4c6.5 0 10 8 10 8a15 15 0 01-3.3 3.9M6.1 6.1A15 15 0 002 12s3.5 7 10 7a10 10 0 003-.5"/></svg>',
    check:'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-11"/></svg>',
    download:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>'
  };
  const MCP_SPRITE="<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:none\" aria-hidden=\"true\"><symbol id=\"lg-gmail\" viewBox=\"52 42 88 66\">       <path fill=\"#4285f4\" d=\"M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6\"/>       <path fill=\"#34a853\" d=\"M120 108h14c3.32 0 6-2.69 6-6V59l-20 15\"/>       <path fill=\"#fbbc04\" d=\"M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2\"/>       <path fill=\"#ea4335\" d=\"M72 74V48l24 18 24-18v26L96 92\"/>       <path fill=\"#c5221f\" d=\"M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2\"/>     </symbol><symbol id=\"lg-slack\" viewBox=\"0 0 24 24\">       <path fill=\"#36C5F0\" d=\"M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z\"/>       <path fill=\"#2EB67D\" d=\"M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z\"/>       <path fill=\"#ECB22E\" d=\"M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z\"/>       <path fill=\"#E01E5A\" d=\"M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z\"/>     </symbol><symbol id=\"lg-teams\" viewBox=\"0 0 2228.833 2073.333\"><path fill=\"#5059C9\" d=\"M1554.637,777.5h575.713c54.391,0,98.483,44.092,98.483,98.483v524.398c0,199.901-162.051,361.952-361.952,361.952h-1.711c-199.901,0.028-361.975-162-362.004-361.901V828.971C1503.167,800.544,1526.211,777.5,1554.637,777.5z\"/><path fill=\"#5059C9\" d=\"M1943.75,207.333a233.25,233.25 0 1 1 0,466.5a233.25,233.25 0 1 1 0,-466.5z\"/><path fill=\"#7B83EB\" d=\"M1218.083,0a336.917,336.917 0 1 1 0,673.834a336.917,336.917 0 1 1 0,-673.834z\"/><path fill=\"#7B83EB\" d=\"M1667.323,777.5H717.01c-53.743,1.33-96.257,45.931-95.01,99.676v598.105c-7.505,322.519,247.657,590.16,570.167,598.053c322.51-7.893,577.671-275.534,570.167-598.053V877.176C1763.579,823.431,1721.066,778.83,1667.323,777.5z\"/><path fill=\"#000000\" opacity=\"0.2\" d=\"M1192.167,777.5v786.312c-0.395,52.223-42.632,94.46-94.855,94.855h-447.84c-18.144-59.476-27.402-121.307-27.472-183.49V877.02c-1.246-53.659,41.198-98.19,94.855-99.52H1192.167z\"/><path fill=\"#000000\" opacity=\"0.2\" d=\"M1192.167,561.355v111.442c-17.496-1.161-34.848-3.937-51.833-8.293c-104.963-24.857-191.679-98.469-233.25-198.003h190.228C1149.616,466.699,1191.968,509.051,1192.167,561.355z\"/><path fill=\"#4B53BC\" d=\"M95.01,466.5h950.312c52.473,0,95.01,42.538,95.01,95.01v950.312c0,52.473-42.538,95.01-95.01,95.01H95.01c-52.473,0-95.01-42.538-95.01-95.01V561.51C0,509.038,42.538,466.5,95.01,466.5z\"/><path fill=\"#FFFFFF\" d=\"M820.211,828.193H630.241v517.297H509.211V828.193H320.123V727.844h500.088V828.193z\"/></symbol><symbol id=\"lg-hubspot\" viewBox=\"0 0 24 24\">       <path fill=\"#FF7A59\" d=\"M18.164 7.93V5.084a2.198 2.198 0 0 0 1.267-1.978v-.067A2.2 2.2 0 0 0 17.238.845h-.067a2.2 2.2 0 0 0-2.193 2.194v.067a2.196 2.196 0 0 0 1.252 1.973l.013.006v2.852a6.22 6.22 0 0 0-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 1 0 4.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 0 0-1.038 3.446c0 1.343.425 2.588 1.147 3.606l-.013-.02-2.342 2.343a1.968 1.968 0 0 0-.58-.095h-.002a2.033 2.033 0 1 0 2.033 2.033 1.978 1.978 0 0 0-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 1 0 4.782-11.134l-.036-.005zm-1.02 9.378a3.206 3.206 0 1 1 3.207-3.207 3.206 3.206 0 0 1-3.206 3.206z\"/>     </symbol><symbol id=\"lg-xero\" viewBox=\"0 0 24 24\">       <path fill=\"#13B5EA\" d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.585 14.655c-1.485 0-2.69-1.206-2.69-2.689 0-1.485 1.207-2.691 2.69-2.691 1.485 0 2.69 1.207 2.69 2.691s-1.207 2.689-2.69 2.689zM7.53 14.644c-.099 0-.192-.041-.267-.116l-2.043-2.04-2.052 2.047c-.069.068-.16.108-.258.108-.202 0-.368-.166-.368-.368 0-.099.04-.191.111-.263l2.04-2.05-2.038-2.047c-.075-.069-.113-.162-.113-.261 0-.203.166-.366.368-.366.098 0 .188.037.258.105l2.055 2.048 2.048-2.045c.069-.071.162-.108.26-.108.211 0 .375.165.375.366 0 .098-.029.188-.104.258l-2.056 2.055 2.055 2.051c.068.069.104.16.104.258 0 .202-.165.368-.365.368h-.01zm8.017-4.591c-.796.101-.882.476-.882 1.404v2.787c0 .202-.165.366-.366.366-.203 0-.367-.165-.368-.366v-4.53c0-.204.16-.366.362-.366.166 0 .316.125.346.289.27-.209.6-.317.93-.317h.105c.195 0 .359.165.359.368 0 .201-.164.352-.375.359 0 0-.09 0-.164.008l.053-.002zm-3.091 2.205H8.625c0 .019.003.037.006.057.02.105.045.211.083.31.194.531.765 1.275 1.829 1.29.33-.003.631-.086.9-.229.21-.12.391-.271.525-.428.045-.058.09-.112.12-.168.18-.229.405-.186.54-.083.164.135.18.391.045.57l-.016.016c-.21.27-.435.495-.689.66-.255.164-.525.284-.811.345-.33.09-.645.104-.975.06-1.095-.135-2.01-.93-2.28-2.01-.06-.21-.09-.42-.09-.645 0-.855.421-1.695 1.125-2.205.885-.615 2.085-.66 3-.075.63.405 1.035 1.021 1.185 1.771.075.419-.21.794-.734.81l.068-.046zm6.129-2.223c-1.064 0-1.931.865-1.931 1.931 0 1.064.866 1.931 1.931 1.931s1.931-.867 1.931-1.931c0-1.065-.866-1.933-1.931-1.933v.002zm0 2.595c-.367 0-.666-.297-.666-.666 0-.367.3-.665.666-.665.367 0 .667.299.667.665 0 .369-.3.667-.667.666zm-8.04-2.603c-.91 0-1.672.623-1.886 1.466v.03h3.776c-.203-.855-.973-1.494-1.891-1.494v-.002z\"/>     </symbol><symbol id=\"lg-quickbooks\" viewBox=\"0 0 24 24\">       <path fill=\"#2CA01C\" d=\"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm.642 4.1335c.9554 0 1.7296.776 1.7296 1.7332v9.0667h1.6c1.614 0 2.9275-1.3156 2.9275-2.933 0-1.6173-1.3136-2.9333-2.9276-2.9333h-.6654V7.3334h.6654c2.5722 0 4.6577 2.0897 4.6577 4.667 0 2.5774-2.0855 4.6666-4.6577 4.6666H12.642zM7.9837 7.333h3.3291v12.533c-.9555 0-1.73-.7759-1.73-1.7332V9.0662H7.9837c-1.6146 0-2.9277 1.316-2.9277 2.9334 0 1.6175 1.3131 2.9333 2.9277 2.9333h.6654v1.7332h-.6654c-2.5725 0-4.6577-2.0892-4.6577-4.6665 0-2.5771 2.0852-4.6666 4.6577-4.6666Z\"/>     </symbol><symbol id=\"lg-stripe\" viewBox=\"0 0 24 24\">       <rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#635BFF\"/>       <path fill=\"#fff\" transform=\"translate(5.4,5.4) scale(0.55)\" d=\"M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z\"/>     </symbol><symbol id=\"lg-notion\" viewBox=\"0 0 24 24\">       <rect x=\"1.5\" y=\"1.5\" width=\"21\" height=\"21\" rx=\"3.5\" fill=\"#fff\" stroke=\"#16150F\" stroke-width=\"1.6\"/>       <text x=\"12\" y=\"17.2\" text-anchor=\"middle\" font-family=\"Georgia,'Times New Roman',serif\" font-weight=\"700\" font-size=\"14\" fill=\"#16150F\">N</text>     </symbol><symbol id=\"lg-zendesk\" viewBox=\"0 0 24 24\">       <path fill=\"#03363D\" d=\"M11.087 4.685v14.629H0L11.087 4.685zM11.087 0c0 3.062-2.482 5.544-5.544 5.544S0 3.062 0 0h11.087zM12.913 19.314c0-3.062 2.482-5.544 5.544-5.544S24 16.252 24 19.314H12.913zM12.913 14.629V0H24L12.913 14.629z\"/>     </symbol></svg>";
  document.body.insertAdjacentHTML('beforeend', MCP_SPRITE);
  // Real marks where the brand sprite has them; brand-coloured monograms for the rest.
  // Brands with no clean vector mark to hand: their own site icons, served from the repo.
  const MCP_IMGS={'DocuSign':'docusign.png','Pipedrive':'pipedrive.png','Freshdesk':'freshdesk.png','Loop Returns':'loop-returns.ico','ShipStation':'shipstation.png','Cin7':'cin7.jpg','Klaviyo':'klaviyo.png','Deputy':'deputy.png','Cliniko':'cliniko.png','WooCommerce':'woocommerce.png'};
  const MCP_ICONS={'Gmail':'lg-gmail','Slack':'lg-slack','Microsoft Teams':'lg-teams','HubSpot':'lg-hubspot','Xero':'lg-xero','QuickBooks':'lg-quickbooks','Stripe':'lg-stripe','Notion':'lg-notion','Zendesk':'lg-zendesk','Xero Payroll':'lg-xero'};
  const MCP_MONO={'AfterShip':['AS','#FF6B2C'],'Asana':['as','#F06A6A'],'Canva':['C','#00C4CC'],'Cin7':['C7','#0B2E4F'],'Dropbox':['D','#0061FF'],'GitHub':['GH','#181717'],'Google Ads':['GA','#4285F4'],'Google Analytics':['An','#E37400'],'Google Drive':['GD','#1FA463'],'Google Sheets':['GS','#188038'],'Intercom':['IC','#1F8DED'],'Klaviyo':['K','#16120F'],'LinkedIn':['in','#0A66C2'],'Loop Returns':['L','#3D3AF2'],'MYOB':['M','#6100A5'],'Meta Ads':['M','#0081FB'],'Microsoft 365':['MS','#D83B01'],'Monday.com':['mo','#FF3D57'],'Salesforce':['SF','#00A1E0'],'ShipStation':['SS','#2E7FC0'],'Shopify':['S','#96BF48'],'Webflow':['W','#4353FF'],'WordPress':['W','#21759B'],'Pipedrive':['P','#017737'],'Freshdesk':['F','#25C16F'],'Square':['Sq','#3E4348'],'WooCommerce':['Wo','#7F54B3'],'Mailchimp':['MC','#241C15'],'Trello':['T','#0052CC'],'Jira':['J','#0052CC'],'Calendly':['C','#006BFF'],'Google Calendar':['GC','#4285F4'],'DocuSign':['DS','#4C00FF'],'Xero Payroll':['XP','#13B5EA'],'Deputy':['D','#E7412B'],'Airtable':['At','#18BFFF'],'Zoom':['Z','#0B5CFF'],'Cliniko':['Cl','#2E8B57']};
  // Which agents naturally hand work to each other — shown as a suggested team.
  // Plain-English intro (welcome + team screens), written for people who have never used
  // an AI agent: one sentence of what it does for you, a short "job" for the hand-off flow,
  // and a unique stock robot so the pre-hatch list never repeats a picture.
  const PLAIN={
    logistics:{does:'Watches every delivery and tells your customers where their order is.',job:'tracks the delivery',art:'/assets/agents/agent-logistics.webp'},
    marketing:{does:'Runs your ads and social posts, and tells you what actually brings customers in.',job:'brings customers in',art:'/assets/agents/agent-marketing.webp'},
    support:{does:'Answers customer questions and passes the tricky ones to you.',job:'answers their questions',art:'/assets/agents/agent-support.webp'},
    returns:{does:'Sorts out returns and refunds without you lifting a finger.',job:'handles any returns',art:'/assets/agents/agent-success.webp'},
    sales:{does:'Finds new customers and keeps following up so no lead goes cold.',job:'wins the customer',art:'/assets/agents/agent-sales.webp'},
    inventory:{does:'Keeps an eye on stock and reorders before you run out.',job:'keeps stock topped up',art:'/assets/agents/agent-research.webp'},
    invoices:{does:'Reads your invoices, checks them and gets them ready to pay.',job:'sends and checks the bills',art:'/assets/agents/agent-invoice.webp'},
    documents:{does:'Writes your proposals, reports and contracts from your own templates.',job:'writes the paperwork',art:'/assets/agents/agent-copywriting.webp'},
    website:{does:'Keeps your website up to date and asks you before anything goes live.',job:'keeps the website fresh',art:'/assets/agents/agent-coding.webp'},
    operations:{does:'Keeps every job on schedule and chases anything running late.',job:'keeps the job on track',art:'/assets/agents/agent-recruiting.webp'}
  };
  // The order agents hand work to each other across a typical business day.
  // Everyday business words → the agents that matter most for that kind of business. The
  // catalog keywords are tool-ish ("crm", "sku"); a dentist or a café types neither.
  const BIZ_HINTS=[
    [/dent|clinic|doctor|medic|physio|chiro|health|\bvet|pharm|optom|psych|therap|\bgp\b|hospital|nurs|allied/,['operations','support','invoices','documents','marketing']],
    [/caf|coffee|restaurant|\bbar\b|\bpub\b|bakery|food|catering|hospitality|hotel|motel|airbnb|takeaway|pizza|winery|brew/,['inventory','marketing','support','operations','invoices']],
    [/plumb|electric|builder|build|construct|carpent|roof|paint|landscap|trade|tradie|hvac|air.?con|renovat|fencing|concret|handyman|tiler|mechanic|\bauto\b|garage|solar/,['operations','invoices','documents','sales','support']],
    [/real.?estate|property|realtor|rental|mortgage|broker|strata/,['sales','documents','marketing','support','operations']],
    [/account|bookkeep|\btax|\bcpa\b|financ|payroll|advis|wealth/,['invoices','documents','operations','sales','support']],
    [/\blaw|legal|solicitor|lawyer|conveyanc|barrister/,['documents','operations','invoices','sales','support']],
    [/shop|store|retail|ecommerce|e-commerce|online|boutique|clothing|fashion|brand|\bsell|etsy|shopify|amazon|product|florist|flower|gift|jewel|furniture/,['logistics','support','returns','marketing','inventory']],
    [/gym|fitness|yoga|pilates|coach|personal.?train|sport|\bclub|dance|martial/,['marketing','support','operations','invoices','website']],
    [/salon|hair|beauty|barber|\bspa\b|nail|tattoo|massage/,['support','marketing','operations','invoices','website']],
    [/school|tutor|educat|training|course|childcare|daycare|kindy|college|academy/,['support','operations','documents','marketing','invoices']],
    [/agency|consult|market|design|creative|studio|freelanc|media|\bpr\b|advertis|photograph|architect/,['sales','documents','marketing','invoices','operations']],
    [/software|saas|\btech|\bapp\b|startup|\bit\b|developer|\bdev\b|cloud|\bdata/,['support','sales','marketing','documents','operations']],
    [/wholesale|manufactur|factory|supplier|distribut|import|export|warehouse|logistic|freight|transport|courier|truck/,['logistics','inventory','invoices','operations','sales']],
    [/clean|pest|removal|security|maintenance|facility|garden|lawn|pool/,['operations','sales','invoices','support','marketing']],
    [/charity|non.?profit|church|community|council|association/,['documents','support','marketing','operations','invoices']],
    [/recruit|staffing|\bhr\b|labour|labor/,['documents','sales','operations','support','invoices']]
  ];
  function bizBoost(text){const boost={};BIZ_HINTS.forEach(([re,ids])=>{if(re.test(text))ids.forEach((id,i)=>{boost[id]=Math.max(boost[id]||0,(5-i)*2)})});return boost;}
  // "Other profiles" in Chats: workspace flavour, but every portrait is the prospect's OWN
  // hatched character re-dressed for the role (generated right after the marketplace batch),
  // never stock art of a different robot. While they hatch, the row shows a closed egg.
  const EXTRA_PROFILES=[
    {id:'x-bug',name:'Bug Destroyer',portrait:'/assets/agents/agent-security.webp',scene:'It is a bug-destroyer agent wearing a pest-control jumpsuit and goggles, swinging an electric bug-zapper racket at cartoon bugs crawling over a giant wall screen of code in a dim server room.'},
    {id:'x-data',name:'Data Scientist',portrait:'/assets/agents/agent-research.webp',scene:'It is a data-scientist agent wearing a white lab coat and safety glasses, pointing at floating holographic scatter plots and bar charts in a bright research lab full of monitors.'},
    {id:'x-hermes',name:'Hermes Helper',portrait:'/assets/agents/agent-reception.webp',scene:'It is a messenger agent wearing a winged golden helmet and winged sandals, sprinting with a leather satchel full of letters along a sunlit marble colonnade above the clouds.'},
    {id:'x-hype',name:'Hype Beast',portrait:'/assets/agents/agent-marketing.webp',scene:'It is a hype agent wearing a puffer jacket, bucket hat and chunky sneakers, shouting into a megaphone at a neon-lit product launch with confetti falling.'},
    {id:'x-meme',name:'Meme Lord',portrait:'/assets/agents/agent-success.webp',scene:'It is a meme-lord agent wearing a gold crown and sunglasses, lounging on a throne built from laptops with laughing-face emoji balloons floating around a colourful gaming den.'},
    {id:'x-vibe',name:'Vibe Coder',portrait:'/assets/agents/agent-coding.webp',scene:'It is a vibe-coder agent wearing an oversized hoodie and neon headphones, typing on a glowing mechanical keyboard in a dim bedroom studio lit by purple RGB light strips.'}
  ];
  const WORKS_WITH={logistics:['inventory','returns','support'],marketing:['website','sales','support'],support:['returns','logistics','sales'],returns:['logistics','invoices','support'],sales:['marketing','invoices','documents'],inventory:['logistics','invoices','operations'],invoices:['inventory','returns','operations'],documents:['sales','operations','invoices'],website:['marketing','support','sales'],operations:['inventory','documents','invoices']};
  // Hand-drawn brand marks for MCPs the homepage sprite doesn't carry.
  const MCP_SVGS={
    'Microsoft 365':'<svg viewBox="0 0 24 24" class="mcp-lg"><rect x="2" y="2" width="9.3" height="9.3" fill="#F25022"/><rect x="12.7" y="2" width="9.3" height="9.3" fill="#7FBA00"/><rect x="2" y="12.7" width="9.3" height="9.3" fill="#00A4EF"/><rect x="12.7" y="12.7" width="9.3" height="9.3" fill="#FFB900"/></svg>',
    'Google Ads':'<svg viewBox="0 0 24 24" class="mcp-lg"><rect x="9.8" y="2.6" width="4.6" height="16" rx="2.3" transform="rotate(30 12 10.6)" fill="#FBBC04"/><rect x="9.8" y="2.6" width="4.6" height="16" rx="2.3" transform="rotate(-30 12 10.6)" fill="#4285F4"/><circle cx="5.6" cy="18.4" r="3.2" fill="#34A853"/></svg>',
    'Google Analytics':'<svg viewBox="0 0 24 24" class="mcp-lg"><rect x="15.6" y="3" width="5.2" height="18" rx="2.6" fill="#F9AB00"/><rect x="9.4" y="9.5" width="5.2" height="11.5" rx="2.6" fill="#E37400"/><circle cx="5.8" cy="18.4" r="2.6" fill="#E37400"/></svg>',
    'Google Drive':'<svg viewBox="0 0 24 24" class="mcp-lg"><path d="M8.7 3h6.6l7 12.2H15.7Z" fill="#FFBA00"/><path d="M8.7 3 1.7 15.2l3.3 5.8 7-12.2Z" fill="#00AC47"/><path d="M5 21h13.9l3.4-5.8H8.4Z" fill="#2684FC"/></svg>',
    'Google Sheets':'<svg viewBox="0 0 24 24" class="mcp-lg"><rect x="5" y="2.5" width="14" height="19" rx="2" fill="#188038"/><path d="M8.2 10.2h7.6v7.6H8.2Z M8.2 14h7.6 M12 10.2v7.6" fill="none" stroke="#fff" stroke-width="1.4"/></svg>',
    'LinkedIn':'<svg viewBox="0 0 24 24" class="mcp-lg"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#0A66C2"/><circle cx="7.9" cy="8.4" r="1.7" fill="#fff"/><rect x="6.4" y="10.8" width="3" height="7.6" fill="#fff"/><path d="M11.5 10.8h2.9v1.2c.5-.8 1.6-1.5 3-1.5 2.2 0 3.5 1.5 3.5 3.9v4h-3v-3.6c0-1.2-.5-1.9-1.5-1.9s-1.9.7-1.9 2v3.5h-3Z" fill="#fff"/></svg>',
    'Salesforce':'<svg viewBox="0 0 24 24" class="mcp-lg"><path d="M7.4 9.2c.9-1.8 2.8-3 4.9-3 1.7 0 3.2.7 4.2 1.9.6-.3 1.3-.5 2-.5 2.6 0 4.7 2.1 4.7 4.7s-2.1 4.8-4.7 4.8H7.9C5.5 17.1 3.5 15.1 3.5 12.7c0-2.1 1.6-3.9 3.9-3.5Z" fill="#00A1E0"/></svg>',
    'Monday.com':'<svg viewBox="0 0 24 24" class="mcp-lg"><rect x="3.4" y="6" width="4.6" height="12.4" rx="2.3" fill="#FF3D57"/><rect x="9.7" y="6" width="4.6" height="12.4" rx="2.3" fill="#FFCB00"/><rect x="16" y="6" width="4.6" height="12.4" rx="2.3" fill="#00D647"/></svg>',
    'Canva':'<svg viewBox="0 0 24 24" class="mcp-lg"><circle cx="12" cy="12" r="10" fill="#00C4CC"/><text x="12" y="16.4" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="12.5" fill="#fff">C</text></svg>',
    // Single-colour brand marks from Simple Icons (CC0), brand hex as fill.
    'Zoom':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#0B5CFF" aria-hidden="true"><path d="M5.033 14.649H.743a.74.74 0 0 1-.686-.458.74.74 0 0 1 .16-.808L3.19 10.41H1.06A1.06 1.06 0 0 1 0 9.35h3.957c.301 0 .57.18.686.458a.74.74 0 0 1-.161.808L1.51 13.59h2.464c.585 0 1.06.475 1.06 1.06zM24 11.338c0-1.14-.927-2.066-2.066-2.066-.61 0-1.158.265-1.537.686a2.061 2.061 0 0 0-1.536-.686c-1.14 0-2.066.926-2.066 2.066v3.311a1.06 1.06 0 0 0 1.06-1.06v-2.251a1.004 1.004 0 0 1 2.013 0v2.251c0 .586.474 1.06 1.06 1.06v-3.311a1.004 1.004 0 0 1 2.012 0v2.251c0 .586.475 1.06 1.06 1.06zM16.265 12a2.728 2.728 0 1 1-5.457 0 2.728 2.728 0 0 1 5.457 0zm-1.06 0a1.669 1.669 0 1 0-3.338 0 1.669 1.669 0 0 0 3.338 0zm-4.82 0a2.728 2.728 0 1 1-5.458 0 2.728 2.728 0 0 1 5.457 0zm-1.06 0a1.669 1.669 0 1 0-3.338 0 1.669 1.669 0 0 0 3.338 0z"/></svg>',
    'Airtable':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#18BFFF" aria-hidden="true"><path d="M11.992 1.966c-.434 0-.87.086-1.28.257L1.779 5.917c-.503.208-.49.908.012 1.116l8.982 3.558a3.266 3.266 0 0 0 2.454 0l8.982-3.558c.503-.196.503-.908.012-1.116l-8.957-3.694a3.255 3.255 0 0 0-1.272-.257zM23.4 8.056a.589.589 0 0 0-.222.045l-10.012 3.877a.612.612 0 0 0-.38.564v8.896a.6.6 0 0 0 .821.552L23.62 18.1a.583.583 0 0 0 .38-.551V8.653a.6.6 0 0 0-.6-.596zM.676 8.095a.644.644 0 0 0-.48.19C.086 8.396 0 8.53 0 8.69v8.355c0 .442.515.737.908.54l6.27-3.006.307-.147 2.969-1.436c.466-.22.43-.908-.061-1.092L.883 8.138a.57.57 0 0 0-.207-.044z"/></svg>',
    'MYOB':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#7B14EF" aria-hidden="true"><path d="m11.276 9.347-1.254 3.346a366.37 366.37 0 0 1-1.325-3.346H7.275l2.038 5.132-.86 2.063h1.38l2.845-7.195ZM5.083 10.46c.551 0 .818.33.818 1.01v3.112h1.314v-3.259c0-1.241-.853-2.108-2.075-2.108-.588 0-1.127.206-1.516.58l-.016.015-.016-.015c-.39-.374-.926-.58-1.512-.58-1.225 0-2.08.867-2.08 2.108v3.26h1.314V11.47c0-.68.267-1.01.818-1.01.552 0 .819.33.819 1.01v3.112h1.314V11.47c0-.68.267-1.01.819-1.01zm18.2-.398c-.494-.547-1.191-.849-1.962-.849a2.56 2.56 0 0 0-1.521.497V7.458h-1.315v4.51c0 .721.258 1.396.725 1.9.512.553 1.215.846 2.035.846.819 0 1.52-.293 2.03-.845.467-.505.725-1.18.725-1.9a2.83 2.83 0 0 0-.717-1.908Zm-2.039 3.405c-.937 0-1.446-.772-1.446-1.499 0-.726.51-1.509 1.446-1.509.937 0 1.442.778 1.442 1.51 0 .73-.505 1.498-1.442 1.498m-5.965 1.248c1.788 0 2.753-1.418 2.753-2.753 0-1.334-.965-2.752-2.753-2.752-1.789 0-2.753 1.418-2.753 2.753 0 1.335.964 2.753 2.753 2.753zm.001-1.248c-.936 0-1.445-.773-1.445-1.5 0-.728.509-1.511 1.445-1.511s1.441.778 1.441 1.51c0 .733-.505 1.501-1.441 1.501"/></svg>',
    'Square':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#3E4348" aria-hidden="true"><path d="M4.01 0A4.01 4.01 0 000 4.01v15.98c0 2.21 1.8 4 4.01 4.01h15.98C22.2 24 24 22.2 24 19.99V4A4.01 4.01 0 0019.99 0H4zm1.62 4.36h12.74c.7 0 1.26.57 1.26 1.27v12.74c0 .7-.56 1.27-1.26 1.27H5.63c-.7 0-1.26-.57-1.26-1.27V5.63a1.27 1.27 0 011.26-1.27zm3.83 4.35a.73.73 0 00-.73.73v5.09c0 .4.32.72.72.72h5.1a.73.73 0 00.73-.72V9.44a.73.73 0 00-.73-.73h-5.1Z"/></svg>',
    'AfterShip':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#FF6B2B" aria-hidden="true"><path d="M22.549 9.604a10.462 10.462 0 0 0-3.388-6.838A10.632 10.632 0 0 0 12 0a10.64 10.64 0 0 0-7.16 2.764 10.465 10.465 0 0 0-3.428 7.74c0 2.371.81 4.672 2.298 6.529a10.617 10.617 0 0 0 5.895 3.698L12 24l2.395-3.27a10.593 10.593 0 0 0 5.895-3.697 10.442 10.442 0 0 0 2.26-7.43zm-11.306 6.28a.26.26 0 0 1-.034.125.254.254 0 0 1-.347.092l-3.906-2.237a1.005 1.005 0 0 1-.505-.865V8.624a.26.26 0 0 1 .033-.126.254.254 0 0 1 .347-.092l3.907 2.237c.152.089.281.214.368.366.09.151.135.324.135.5v4.372zM12 9.48c-.176 0-.35-.047-.503-.133L7.5 7.057a.241.241 0 0 1-.09-.092.249.249 0 0 1 .09-.342l3.997-2.289a1.025 1.025 0 0 1 1.007 0l3.996 2.29a.24.24 0 0 1 .09.092.247.247 0 0 1 0 .25.271.271 0 0 1-.09.092l-3.997 2.289A1.005 1.005 0 0 1 12 9.48ZM17.546 13a.996.996 0 0 1-.503.866l-3.908 2.237a.254.254 0 0 1-.38-.218V11.51c0-.175.047-.348.135-.501.089-.152.216-.28.368-.366l3.907-2.238a.254.254 0 0 1 .38.219z"/></svg>',
    'Mailchimp':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#FFE01B" aria-hidden="true"><path d="M11.267 0C6.791-.015-1.82 10.246 1.397 12.964l.79.669a3.88 3.88 0 0 0-.22 1.792c.084.84.518 1.644 1.22 2.266.666.59 1.542.964 2.392.964 1.406 3.24 4.62 5.228 8.386 5.34 4.04.12 7.433-1.776 8.854-5.182.093-.24.488-1.316.488-2.267 0-.956-.54-1.352-.885-1.352-.01-.037-.078-.286-.172-.586-.093-.3-.19-.51-.19-.51.375-.563.382-1.065.332-1.35-.053-.353-.2-.653-.496-.964-.296-.311-.902-.63-1.753-.868l-.446-.124c-.002-.019-.024-1.053-.043-1.497-.014-.32-.042-.822-.197-1.315-.186-.668-.508-1.253-.911-1.627 1.112-1.152 1.806-2.422 1.804-3.511-.003-2.095-2.576-2.729-5.746-1.416l-.672.285A678.22 678.22 0 0 0 12.7.504C12.304.159 11.817.002 11.267 0zm.073.873c.166 0 .322.019.465.058.297.084 1.28 1.224 1.28 1.224s-1.826 1.013-3.52 2.426c-2.28 1.757-4.005 4.311-5.037 7.082-.811.158-1.526.618-1.963 1.253-.261-.218-.748-.64-.834-.804-.698-1.326.761-3.902 1.781-5.357C5.834 3.44 9.37.867 11.34.873zm3.286 3.273c.04-.002.06.05.028.074-.143.11-.299.26-.413.414a.04.04 0 0 0 .031.064c.659.004 1.587.235 2.192.574.041.023.012.103-.034.092-.915-.21-2.414-.369-3.97.01-1.39.34-2.45.863-3.224 1.426-.04.028-.086-.023-.055-.06.896-1.035 1.999-1.935 2.987-2.44.034-.018.07.019.052.052-.079.143-.23.447-.278.678-.007.035.032.063.062.042.615-.42 1.684-.868 2.622-.926zm3.023 3.205l.056.001a.896.896 0 0 1 .456.146c.534.355.61 1.216.638 1.845.015.36.059 1.229.074 1.478.034.571.184.651.487.751.17.057.33.098.563.164.706.198 1.125.4 1.39.658.157.162.23.333.253.497.083.608-.472 1.36-1.942 2.041-1.607.746-3.557.935-4.904.785l-.471-.053c-1.078-.145-1.693 1.247-1.046 2.201.417.615 1.552 1.015 2.688 1.015 2.604 0 4.605-1.111 5.35-2.072a.987.987 0 0 0 .06-.085c.036-.055.006-.085-.04-.054-.608.416-3.31 2.069-6.2 1.571 0 0-.351-.057-.672-.182-.255-.1-.788-.344-.853-.891 2.333.72 3.801.039 3.801.039a.072.072 0 0 0 .042-.072.067.067 0 0 0-.074-.06s-1.911.283-3.718-.378c.197-.64.72-.408 1.51-.345a11.045 11.045 0 0 0 3.647-.394c.818-.234 1.892-.697 2.727-1.356.281.618.38 1.299.38 1.299s.219-.04.4.073c.173.106.299.326.213.895-.176 1.063-.628 1.926-1.387 2.72a5.714 5.714 0 0 1-1.666 1.244c-.34.18-.704.334-1.087.46-2.863.935-5.794-.093-6.739-2.3a3.545 3.545 0 0 1-.189-.522c-.403-1.455-.06-3.2 1.008-4.299.065-.07.132-.153.132-.256 0-.087-.055-.179-.102-.243-.374-.543-1.669-1.466-1.409-3.254.187-1.284 1.31-2.189 2.357-2.135.089.004.177.01.266.015.453.027.85.085 1.223.1.625.028 1.187-.063 1.853-.618.225-.187.405-.35.71-.401.028-.005.092-.028.215-.028zm.022 2.18a.42.42 0 0 0-.06.005c-.335.054-.347.468-.228 1.04.068.32.187.595.32.765.175-.02.343-.022.498 0 .089-.205.104-.557.024-.942-.112-.535-.261-.872-.554-.868zm-3.66 1.546a1.724 1.724 0 0 0-1.016.326c-.16.117-.311.28-.29.378.008.032.031.056.088.063.131.015.592-.217 1.122-.25.374-.023.684.094.923.2.239.104.386.173.443.113.037-.038.026-.11-.031-.204-.118-.192-.36-.387-.618-.497a1.601 1.601 0 0 0-.621-.129zm4.082.81c-.171-.003-.313.186-.317.42-.004.236.131.43.303.432.172.003.314-.185.318-.42.004-.236-.132-.429-.304-.432zm-3.58.172c-.05 0-.102.002-.155.008-.311.05-.483.152-.593.247-.094.082-.152.173-.152.237a.075.075 0 0 0 .075.076c.07 0 .228-.063.228-.063a1.98 1.98 0 0 1 1.001-.104c.157.018.23.027.265-.026.01-.016.022-.049-.01-.1-.063-.103-.311-.269-.66-.275zm2.26.4c-.127 0-.235.051-.283.148-.075.154.035.363.246.466.21.104.443.063.52-.09.075-.155-.035-.364-.246-.467a.542.542 0 0 0-.237-.058zm-11.635.024c.048 0 .098 0 .149.003.73.04 1.806.6 2.052 2.19.217 1.41-.128 2.843-1.449 3.069-.123.02-.248.029-.374.026-1.22-.033-2.539-1.132-2.67-2.435-.145-1.44.591-2.548 1.894-2.811.117-.024.252-.04.398-.042zm-.07.927a1.144 1.144 0 0 0-.847.364c-.38.418-.439.988-.366 1.19.027.073.07.094.1.098.064.008.16-.039.22-.2a1.2 1.2 0 0 0 .017-.052 1.58 1.58 0 0 1 .157-.37.689.689 0 0 1 .955-.199c.266.174.369.5.255.81-.058.161-.154.469-.133.721.043.511.357.717.64.738.274.01.466-.143.515-.256.029-.067.005-.107-.011-.125-.043-.053-.113-.037-.18-.021a.638.638 0 0 1-.16.022.347.347 0 0 1-.294-.148c-.078-.12-.073-.3.013-.504.011-.028.025-.058.04-.092.138-.308.368-.825.11-1.317-.195-.37-.513-.602-.894-.65a1.135 1.135 0 0 0-.138-.01z"/></svg>',
    'Trello':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#0052CC" aria-hidden="true"><path d="M21.147 0H2.853A2.86 2.86 0 000 2.853v18.294A2.86 2.86 0 002.853 24h18.294A2.86 2.86 0 0024 21.147V2.853A2.86 2.86 0 0021.147 0zM10.34 17.287a.953.953 0 01-.953.953h-4a.954.954 0 01-.954-.953V5.38a.953.953 0 01.954-.953h4a.954.954 0 01.953.953zm9.233-5.467a.944.944 0 01-.953.947h-4a.947.947 0 01-.953-.947V5.38a.953.953 0 01.953-.953h4a.954.954 0 01.953.953z"/></svg>',
    'Jira':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#0052CC" aria-hidden="true"><path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z"/></svg>',
    'Calendly':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#006BFF" aria-hidden="true"><path d="M19.655 14.262c.281 0 .557.023.828.064 0 .005-.005.01-.005.014-.105.267-.234.534-.381.786l-1.219 2.106c-1.112 1.936-3.177 3.127-5.411 3.127h-2.432c-2.23 0-4.294-1.191-5.412-3.127l-1.218-2.106a6.251 6.251 0 0 1 0-6.252l1.218-2.106C6.736 4.832 8.8 3.641 11.035 3.641h2.432c2.23 0 4.294 1.191 5.411 3.127l1.219 2.106c.147.252.271.519.381.786 0 .004.005.009.005.014-.267.041-.543.064-.828.064-1.816 0-2.501-.607-3.291-1.306-.764-.676-1.711-1.517-3.44-1.517h-1.029c-1.251 0-2.387.455-3.2 1.278-.796.805-1.233 1.904-1.233 3.099v1.411c0 1.196.437 2.295 1.233 3.099.813.823 1.949 1.278 3.2 1.278h1.034c1.729 0 2.676-.841 3.439-1.517.791-.703 1.471-1.306 3.287-1.301Zm.005-3.237c.399 0 .794-.036 1.179-.11-.002-.004-.002-.01-.002-.014-.073-.414-.193-.823-.349-1.218.731-.12 1.407-.396 1.986-.819 0-.004-.005-.013-.005-.018-.331-1.085-.832-2.101-1.489-3.03-.649-.915-1.435-1.719-2.331-2.395-1.867-1.398-4.088-2.138-6.428-2.138-1.448 0-2.855.28-4.175.841-1.273.543-2.423 1.315-3.407 2.299S2.878 6.552 2.341 7.83c-.557 1.324-.842 2.726-.842 4.175 0 1.448.281 2.855.842 4.174.542 1.274 1.314 2.423 2.298 3.407s2.129 1.761 3.407 2.299c1.324.556 2.727.841 4.175.841 2.34 0 4.561-.74 6.428-2.137a10.815 10.815 0 0 0 2.331-2.396c.652-.929 1.158-1.949 1.489-3.03 0-.004.005-.014.005-.018-.579-.423-1.255-.699-1.986-.819.161-.395.276-.804.349-1.218.005-.009.005-.014.005-.023.869.166 1.692.506 2.404 1.035.685.505.552 1.075.446 1.416C22.184 20.437 17.619 24 12.221 24c-6.625 0-12-5.375-12-12s5.37-12 12-12c5.398 0 9.963 3.563 11.471 8.464.106.341.239.915-.446 1.421-.717.529-1.535.873-2.404 1.034.128.716.128 1.45 0 2.166-.387-.074-.782-.11-1.182-.11-4.184 0-3.968 2.823-6.736 2.823h-1.029c-1.899 0-3.15-1.357-3.15-3.095v-1.411c0-1.738 1.251-3.094 3.15-3.094h1.034c2.768 0 2.552 2.823 6.731 2.827Z"/></svg>',
    'Google Calendar':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#4285F4" aria-hidden="true"><path d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"/></svg>',
    'Dropbox':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#0061FF" aria-hidden="true"><path d="M6 1.807L0 5.629l6 3.822 6.001-3.822L6 1.807zM18 1.807l-6 3.822 6 3.822 6-3.822-6-3.822zM0 13.274l6 3.822 6.001-3.822L6 9.452l-6 3.822zM18 9.452l-6 3.822 6 3.822 6-3.822-6-3.822zM6 18.371l6.001 3.822 6-3.822-6-3.822L6 18.371z"/></svg>',
    'GitHub':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#181717" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    'Webflow':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#146EF5" aria-hidden="true"><path d="m24 4.515-7.658 14.97H9.149l3.205-6.204h-.144C9.566 16.713 5.621 18.973 0 19.485v-6.118s3.596-.213 5.71-2.435H0V4.515h6.417v5.278l.144-.001 2.622-5.277h4.854v5.244h.144l2.72-5.244H24Z"/></svg>',
    'WordPress':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#21759B" aria-hidden="true"><path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0"/></svg>',
    'Asana':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#F06A6A" aria-hidden="true"><path d="M18.78 12.653c-2.882 0-5.22 2.336-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.34 5.22-5.22-2.336-5.22-5.22-5.22zm-13.56 0c-2.88 0-5.22 2.337-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.338 5.22-5.22-2.336-5.22-5.22-5.22zm12-6.525c0 2.883-2.337 5.22-5.22 5.22-2.882 0-5.22-2.337-5.22-5.22 0-2.88 2.338-5.22 5.22-5.22 2.883 0 5.22 2.34 5.22 5.22z"/></svg>',
    'Shopify':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#7AB55C" aria-hidden="true"><path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"/></svg>',
    'Intercom':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#6AFDEF" aria-hidden="true"><path d="M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z"/></svg>',
    'Meta Ads':'<svg viewBox="0 0 24 24" class="mcp-lg" fill="#0467DF" aria-hidden="true"><path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/></svg>'
  };
  function mcpIcon(name){
    const sym=MCP_ICONS[name];
    if(sym)return `<svg class="mcp-lg" aria-hidden="true"><use href="#${sym}"/></svg>`;
    if(MCP_SVGS[name])return MCP_SVGS[name];
    if(MCP_IMGS[name])return `<img class="mcp-lg mcp-img" src="/prototype/assets/tools/${MCP_IMGS[name]}?v=${BUILD}" alt="" aria-hidden="true">`;
    // Anything typed in by the prospect gets a neutral two-letter mark.
    const mono=MCP_MONO[name]||[name.replace(/[^A-Za-z0-9]/g,'').slice(0,2)||'?','#5b6b7a'];
    return `<span class="mcp-mono" style="background:${mono[1]}">${escapeHtml(mono[0])}</span>`;
  }
  function mcpChip(name,mine){return `<span class="mcp${mine?' is-mine':''}">${mcpIcon(name)}${escapeHtml(name)}${mine?'<i class="mcp-tick" aria-hidden="true">✓</i>':''}</span>`;}

  // ---------- "Which tools do you use?" (wizard question 4) ----------
  // Asked as tap tiles in the onboarding wizard. Every tool has a category and every
  // catalog agent lists the categories it can genuinely use, so an agent's profile leads with
  // the prospect's OWN tools that fit the job ("Your tools") and only then lists its usual
  // connectors ("Other connections available"). Email, chat, docs and sheets fit every agent.
  // Tools the prospect types in themselves are shown to every agent — we can't categorise them.
  const TOOLS=[
    {n:'Gmail',c:'email'},{n:'Microsoft 365',c:'email'},{n:'Slack',c:'chat'},{n:'Microsoft Teams',c:'chat'},{n:'Zoom',c:'chat'},
    {n:'Google Drive',c:'docs'},{n:'Dropbox',c:'docs'},{n:'Notion',c:'docs'},{n:'DocuSign',c:'docs'},{n:'Google Sheets',c:'sheets'},{n:'Airtable',c:'sheets'},
    {n:'HubSpot',c:'crm'},{n:'Salesforce',c:'crm'},{n:'Pipedrive',c:'crm'},{n:'Zendesk',c:'support'},{n:'Intercom',c:'support'},{n:'Freshdesk',c:'support'},
    {n:'Xero',c:'accounting'},{n:'MYOB',c:'accounting'},{n:'QuickBooks',c:'accounting'},{n:'Stripe',c:'payments'},{n:'Square',c:'payments'},
    {n:'Shopify',c:'ecommerce'},{n:'WooCommerce',c:'ecommerce'},{n:'Loop Returns',c:'ecommerce'},{n:'ShipStation',c:'shipping'},{n:'AfterShip',c:'shipping'},{n:'Cin7',c:'inventory'},
    {n:'Google Ads',c:'ads'},{n:'Meta Ads',c:'ads'},{n:'Google Analytics',c:'analytics'},{n:'Klaviyo',c:'marketing'},{n:'Mailchimp',c:'marketing'},{n:'Canva',c:'design'},{n:'LinkedIn',c:'social'},
    {n:'GitHub',c:'dev'},{n:'Webflow',c:'cms'},{n:'WordPress',c:'cms'},{n:'Monday.com',c:'projects'},{n:'Asana',c:'projects'},{n:'Trello',c:'projects'},{n:'Jira',c:'projects'},
    {n:'Calendly',c:'calendar'},{n:'Google Calendar',c:'calendar'},{n:'Deputy',c:'people'},{n:'Xero Payroll',c:'people'},{n:'Cliniko',c:'bookings'}
  ];
  const TOOL_CAT=Object.fromEntries(TOOLS.map(t=>[t.n,t.c]));
  // Shown before "More tools" is pressed — the ones a small business most often has.
  const POPULAR_TOOLS=new Set(['Gmail','Microsoft 365','Slack','Microsoft Teams','Google Drive','Notion','Google Sheets','HubSpot','Xero','MYOB','Shopify','Zendesk','Stripe','Canva']);
  const UNIVERSAL_CATS=new Set(['email','chat','docs','sheets']);
  const AGENT_CATS={
    logistics:['ecommerce','shipping','inventory','bookings'],
    marketing:['ads','analytics','marketing','design','social','cms'],
    support:['support','crm','ecommerce','bookings','calendar'],
    returns:['ecommerce','payments','shipping','support'],
    sales:['crm','calendar','social','marketing'],
    inventory:['ecommerce','inventory','accounting','shipping'],
    invoices:['accounting','payments','ecommerce'],
    documents:['docs','projects','crm'],
    website:['cms','dev','analytics','design'],
    operations:['projects','calendar','people','bookings']
  };
  const toolCat=n=>TOOL_CAT[n]||'custom';
  const hasTool=n=>(state.tools||[]).some(x=>x.toLowerCase()===String(n).toLowerCase());
  function yourTools(cats){const c=new Set(cats||[]);return (state.tools||[]).filter(n=>{const k=toolCat(n);return k==='custom'||UNIVERSAL_CATS.has(k)||c.has(k);});}
  const andList=a=>a.length<2?a.join(''):`${a.slice(0,-1).join(', ')} and ${a[a.length-1]}`;
  function toolsBlurb(){const t=state.tools||[];if(!t.length)return 'the tools you already use';if(t.length<=3)return escapeHtml(andList(t));return `${escapeHtml(t.slice(0,3).join(', '))} and ${t.length-3} more`;}
  function mcpSection(who,mcps,cats){
    const yours=yourTools(cats);
    const low=new Set(yours.map(n=>n.toLowerCase()));
    const others=mcps.filter(m=>!low.has(m.toLowerCase()));
    if(!yours.length)return `<h3>Available MCP connections</h3><p>These secure connectors let ${who} work with your existing systems while respecting approvals and permissions.</p><div class="mcp-list">${mcps.map(m=>mcpChip(m)).join('')}</div>`;
    return `<h3>Available MCP connections</h3><p class="tailored-note"><span class="tailored-pill">Your tools</span>${who} plugs straight into what ${escapeHtml(co())} already uses, with approvals and permissions respected.</p><div class="mcp-list">${yours.map(n=>mcpChip(n,true)).join('')}</div>${others.length?`<h4 class="mcp-sub">Other connections available</h4><div class="mcp-list">${others.map(m=>mcpChip(m)).join('')}</div>`:''}`;
  }
  function escapeHtml(value){return String(value).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
  function chip(){if(state.variant===null)return `<span class="private-pill">Private preview</span>`;const inner=state.selectedImage?`<img class="chip-img" src="${escapeHtml(state.selectedImage)}" alt="">`:bot('v'+state.variant+' chip');return `<span class="agent-chip">${inner}<span>${escapeHtml(state.name)}</span></span>`;}
  // Both intro screens (ask + team) count as step 1; create is 2, hatch is 3.
  const stepNo = () => Math.max(1,state.step);
  // The hatching flow wears the dashboard's v4 onboarding frame (Hermes-Dashboard
  // Onboarding/SelfServe/SelfServeChrome.tsx): black page, the mark top-left, and each screen
  // a big centred heading, one thing in the middle and full-width pills at the bottom.
  const layout = content => `<div class="ob"><header class="ob-top"><div class="ob-brand"><img src="/agent-hatchers-mark.png" alt="" width="30" height="30"><span>Agent Hatchers</span></div><div class="ob-top-r">${chip()}</div></header>${content}</div>`;
  const screen = ({title,sub='',body='',actions='',cls='',eyebrow=''}) => `<section class="ob-screen ${cls}">${eyebrow?`<p class="ob-eyebrow">${eyebrow}</p>`:''}<h1 class="ob-h">${title}</h1>${sub?`<p class="ob-sub">${sub}</p>`:''}<div class="ob-body">${body}</div>${actions?`<div class="ob-actions">${actions}</div>`:''}</section>`;
  // NextPill / BackPill: white full-width pill, and the raised one under it.
  const pill = (label, action, back=false) => `<button type="button" class="ob-pill${back?' is-back':''}" data-action="${action}">${label}</button>`;

  // ---------- Session capture: a small copy of each hatch goes to our store ----------
  // So the team can see what prospects actually did: business, team, chosen look, marketplace
  // portraits, created profiles and chat turns — images as JPEG copies sharp enough to show in
  // review and share links (the chosen look 768px, the rest 512px; 240px read as pixelated on
  // the dashboard's cards), and never the person's reference photo. Throttled to one upload per
  // 12s; failures are silent.
  const sessionEndpoint = config.sessionEndpoint || portraitEndpoint.replace('prototype-portrait','prototype-session');
  // Review mode: the team opens a saved session from sessions.html as /prototype/?session=<sid>.
  // The stored snapshot (thumbnails and all) is poured into the dashboard read-only — nothing
  // is written back to the store or IndexedDB, and no image or chat call is made.
  const REVIEW_SID=(()=>{try{const v=new URLSearchParams(location.search).get('session')||'';return /^[a-z0-9-]{8,64}$/i.test(v)?v:'';}catch(e){return '';}})();
  // Share mode: the team mints a share link on sessions.html and sends /prototype/?share=<token>
  // to the prospect. No key, no prompt — the token alone opens that one saved dashboard,
  // read-only like review mode, dressed as "a preview hatched for you" rather than "reviewing".
  const SHARE_TOKEN=(()=>{try{const v=new URLSearchParams(location.search).get('share')||'';return /^[A-Za-z0-9_-]{16,64}$/.test(v)?v:'';}catch(e){return '';}})();
  const VIEW_ONLY=!!(REVIEW_SID||SHARE_TOKEN);
  const captureOn = !VIEW_ONLY && config.saveSessions!==false && /^https?:/.test(sessionEndpoint);
  const cleanTools=t=>Array.isArray(t)?[...new Set(t.map(x=>String(x).replace(/\s+/g,' ').trim().slice(0,30)).filter(Boolean))].slice(0,40):[];
  const uid=()=>(crypto.randomUUID?crypto.randomUUID():'s-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10));
  const thumbCache=new Map();
  async function thumb(src,max=512,alpha=false){if(!src||!/^data:/.test(src))return '';const k=alpha+':'+max+':'+src.slice(0,80)+src.length;if(thumbCache.has(k))return thumbCache.get(k);const t=await downscale(src,max,alpha?'image/webp':true,.9);thumbCache.set(k,t);return t;}
  // The chosen look also becomes the sessions page's card picture, which the store keeps only
  // up to 120,000 characters — so take the sharpest copy that fits whole.
  async function heroThumb(src){for(const max of [768,640,512,384]){const t=await thumb(src,max);if(t.length<=118000)return t;}return thumb(src,320);}
  let syncTimer=null,lastSync=0,syncing=false,syncDirty=false;
  function syncSession(){
    if(!captureOn||state.step<1||!state.sid)return;
    syncDirty=true;clearTimeout(syncTimer);
    syncTimer=setTimeout(pushSession,Math.max(0,12000-(Date.now()-lastSync)));
  }
  async function pushSession(){
    if(syncing){syncDirty=true;return;}
    syncing=true;syncDirty=false;lastSync=Date.now();
    try{let payload=await buildCapture();
      // The store refuses bodies over 4 MB: a big team falls back to smaller marketplace copies.
      if(JSON.stringify(payload).length>3600000)payload=await buildCapture(320);
      await fetch(sessionEndpoint,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(payload)});}catch(e){}
    syncing=false;if(syncDirty)syncSession();
  }
  async function buildCapture(cardMax=512){
    const slots=await Promise.all(state.slots.map(s=>s&&s.image?thumb(s.image):Promise.resolve('')));
    const market={};for(const [k,v] of Object.entries(state.marketImages||{})){const t=await thumb(v,cardMax,true);if(t)market[k]=t;}
    const profiles=await Promise.all(state.profiles.filter(p=>p.status==='complete'||p.status==='deleted').map(async p=>({name:p.name,desc:p.desc,status:p.status,img:await thumb(p.img,cardMax,true),profile:p.profile||null})));
    let chatNames=[];try{chatNames=chatProfiles().all.map(x=>x.name);}catch(e){}
    return {sid:state.sid,v:1,build:BUILD,page:location.pathname,startedAt:state.startedAt,savedAt:Date.now(),ua:navigator.userAgent.slice(0,160),
      company:co(),you:state.you||'',email:state.contactSaved?state.email:'',emailVerified:state.contactSaved?state.emailVerified===true:null,emailProof:state.contactSaved&&state.emailVerified===true?state.emailProof||'':'',marketing:state.contactSaved?{given:!!state.optIn,at:state.optIn?state.optInAt||'':'',text:OPTIN_TEXT}:null,name:state.name,biz:state.biz,size:state.size||'',pains:state.pains||[],industry:state.industry,website:state.website||'',tools:state.tools||[],look:state.look,step:state.step,tab:state.tab,done:state.done,editUses:state.editUses,
      brand:state.brand?{name:state.brand.name,url:state.brand.url,colors:state.brand.colors}:null,hadPhoto:!!state.refPhoto,
      team:state.team?{ids:state.team.ids,intro:state.team.intro,source:state.team.source,researched:!!state.team.researched,lines:state.team.lines,agents:state.team.agents||{},extras:state.team.extras||[]}:null,
      variant:state.variant,selectedImage:await heroThumb(state.selectedImage),slots,market,profiles,chats:state.chatExtra||{},chatNames};
  }

  // ---------- Session persistence: come back to the hatch you left ----------
  // Everything a prospect has hatched (designs, marketplace portraits, new profiles) is kept
  // in IndexedDB per page, so a refresh or a Back from another page resumes where they were.
  // Only in the same tab, though: sessionStorage marks the tab that owns the session, so a new
  // tab, a reopened browser or a later visit starts fresh instead of showing old answers.
  // "Start over" wipes it. Images are data URIs, which is why this is IndexedDB and not localStorage.
  const SESSION_KEY=location.pathname;
  const LIVE_KEY='ah-proto-live:'+SESSION_KEY;
  const liveSid=()=>{try{return sessionStorage.getItem(LIVE_KEY)||'';}catch(e){return '';}};
  const markLive=sid=>{try{sessionStorage.setItem(LIVE_KEY,sid);}catch(e){}};
  function idb(){return new Promise((ok,bad)=>{if(!window.indexedDB)return bad(new Error('no idb'));const r=indexedDB.open('ah-prototype',1);r.onupgradeneeded=()=>r.result.createObjectStore('session');r.onsuccess=()=>ok(r.result);r.onerror=()=>bad(r.error);});}
  async function loadSession(){try{const db=await idb();return await new Promise((ok,bad)=>{const q=db.transaction('session','readonly').objectStore('session').get(SESSION_KEY);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>bad(q.error);});}catch(e){return null;}}
  async function writeSession(v){if(VIEW_ONLY)return;try{const db=await idb();await new Promise((ok,bad)=>{const t=db.transaction('session','readwrite');if(v===null)t.objectStore('session').delete(SESSION_KEY);else t.objectStore('session').put(v,SESSION_KEY);t.oncomplete=ok;t.onerror=()=>bad(t.error);});}catch(e){}}
  let saveTimer=null;
  function saveSession(){
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      if(state.step<1){return;}
      if(!state.sid){state.sid=uid();state.startedAt=Date.now();}
      markLive(state.sid);
      const snap={v:1,build:BUILD,sid:state.sid,startedAt:state.startedAt,savedAt:Date.now(),step:state.step,q:state.q|0,you:state.you,email:state.email,optIn:!!state.optIn,optInAt:state.optInAt||'',contactSaved:!!state.contactSaved,emailVerified:state.emailVerified,emailProof:state.emailProof||'',codeSent:state.codeSent||'',verifyTicket:state.verifyTicket||'',lastCodeFor:state.lastCodeFor||'',name:state.name,company:state.company,biz:state.biz,bizType:state.bizType||'',size:state.size||'',pains:state.pains||[],industry:state.industry,website:state.website||'',tools:state.tools||[],look:state.look,team:state.team,axes:state.axes||null,refPhoto:state.refPhoto,brand:state.brand,
        slots:state.slots.map(s=>s&&s.status==='ready'?{status:'ready',image:s.image||''}:null),variant:state.variant,selectedImage:state.selectedImage,done:state.done,
        marketImages:state.marketImages,marketRefKey:state.marketRefKey,added:state.added||[],tab:state.tab,chatActive:state.chatActive,chatExtra:state.chatExtra,editUses:state.editUses,downloadOffered:!!state.downloadOffered,
        profiles:state.profiles.filter(p=>p.status==='complete'||p.status==='deleted').map(p=>({id:p.id,name:p.name,desc:p.desc,img:p.img,step:p.step,status:p.status,profile:p.profile||null,dismissed:!!p.dismissed}))};
      writeSession(snap);
      syncSession();
    },400);
  }
  function clearSession(){clearTimeout(saveTimer);writeSession(null);}
  async function restoreSession(){
    const snap=await loadSession();
    if(!snap||snap.v!==1||!(snap.step>=1))return false;
    if(liveSid()!==snap.sid)return false;   // not this tab's session: a fresh visit starts over (left in place for the tab that owns it)
    const fields=['sid','startedAt','q','you','email','optIn','optInAt','contactSaved','emailVerified','emailProof','codeSent','verifyTicket','lastCodeFor','name','company','biz','bizType','size','pains','industry','website','tools','look','team','axes','refPhoto','brand','variant','selectedImage','done','marketImages','marketRefKey','added','tab','chatActive','chatExtra','editUses','downloadOffered'];
    fields.forEach(k=>{if(snap[k]!==undefined)state[k]=snap[k];});
    state.tools=cleanTools(state.tools);
    state.slots=(snap.slots||[]).map(s=>s&&s.status==='ready'?{status:'ready',image:s.image||''}:null);
    state.profiles=(snap.profiles||[]).map(p=>({...p,cancelled:false}));
    cpSeq=state.profiles.reduce((m,p)=>Math.max(m,parseInt(String(p.id).replace('np',''),10)||0),0);
    const ready=state.slots.some(Boolean);
    // A hatch that was still running can't be resumed — back to the create screen with everything typed.
    state.step=snap.step===3&&!ready?2:(snap.step>=3&&!ready?2:snap.step);
    if(state.step===1)state.step=0;
    state.teamBusy=false;state.refBusy=false;state.refError='';
    state.marketStarted=false;
    // Images hatched before the one-robot fix (or anything that isn't square) would be copied
    // into every new portrait as the reference — drop them and let the prospect re-hatch.
    if(state.step>=3&&await staleImages(snap)){
      state.slots=[];state.variant=null;state.selectedImage='';state.marketImages={};state.done=false;state.tab='profiles';
      state.profiles=state.profiles.filter(p=>p.status!=='complete');state.step=2;state.rehatch=true;
    }
    return true;
  }
  async function staleImages(snap){
    if((snap.build||0)<44)return true;
    const src=state.selectedImage||((state.slots.find(x=>x&&x.image)||{}).image)||'';
    if(!src)return false;
    try{const im=await loadImg(src);const r=im.naturalWidth/im.naturalHeight;return !(r>0.85&&r<1.18);}catch(e){return false;}
  }
  async function reviewSession(){
    const share=!!SHARE_TOKEN;
    let key='',by='';
    if(!share){
      try{key=localStorage.getItem('ah-sessions-key')||'';by=localStorage.getItem('ah-sessions-by')||'';}catch(e){}
      if(!key){key=(prompt('Sessions key (the one you use on the sessions page)')||'').trim();try{if(key)localStorage.setItem('ah-sessions-key',key);}catch(e){}}
    }
    const bar=document.createElement('div');bar.className=share?'review-bar share-bar':'review-bar';bar.innerHTML=share?'<span>Opening your preview…</span>':'<span>Loading the saved session…</span>';document.body.prepend(bar);
    const fail=msg=>{bar.classList.add('bad');bar.innerHTML=share?`<span>${escapeHtml(msg)}</span><a href="${escapeHtml(location.pathname)}">Hatch your own instead →</a>`:`<span>${escapeHtml(msg)}</span><a href="/prototype/sessions.html">Back to sessions</a>`;render();};
    if(!share&&!key)return fail('No sessions key — open the sessions page, enter the key, then come back.');
    let d;
    try{
      const url=share?`${sessionEndpoint}?share=${encodeURIComponent(SHARE_TOKEN)}`:`${sessionEndpoint}?sid=${encodeURIComponent(REVIEW_SID)}&view=1&by=${encodeURIComponent(by)}`;
      const r=await fetch(url,share?{cache:'no-store'}:{cache:'no-store',headers:{'x-sessions-key':key}});
      if(!r.ok){if(share)throw new Error(r.status===404||r.status===400?'This preview link isn’t active any more — ask Agent Hatchers for a fresh one.':'We couldn’t open this preview right now (HTTP '+r.status+'). Try again in a moment.');throw new Error(r.status===401?'wrong sessions key':r.status===404?'it has been deleted':'HTTP '+r.status);}
      d=await r.json();
    }
    catch(e){return fail(share?(e.message||'We couldn’t open this preview.'):'Could not load this session: '+e.message);}
    ['name','company','biz','bizType','size','pains','industry','website','tools','look','team','brand','variant','selectedImage','editUses'].forEach(k=>{if(d[k]!==undefined&&d[k]!==null)state[k]=d[k];});
    state.tools=cleanTools(state.tools);
    state.sid=d.sid||REVIEW_SID;state.startedAt=Number(d.startedAt)||0;
    state.slots=(d.slots||[]).map(im=>im?{status:'ready',image:im}:null);
    // A session saved before a design was picked (tab closed mid-hatch, or the QA sweep stops
    // there) still holds its hatched designs. The dashboard used to pour it in with an empty
    // hero — blob avatar, stock robots on every team card — so stand the chosen design up
    // (or the first hatched one) and let the bar say nobody picked it.
    state.unpicked=false;
    if(!state.selectedImage){const i=state.variant!==null&&state.slots[state.variant]&&state.slots[state.variant].image?state.variant:state.slots.findIndex(x=>x&&x.image);if(i>=0){state.variant=i;state.selectedImage=state.slots[i].image;state.unpicked=true;}}
    state.marketImages=Object.assign({},d.market||{});state.marketStarted=true;   // never regenerate on the team's behalf
    state.profiles=(d.profiles||[]).map((q,i)=>({id:'np'+(i+1),name:q.name||'',desc:q.desc||'',img:q.img||'',step:CP_STEPS.length-1,status:q.status||'complete',profile:q.profile||null,cancelled:false,dismissed:true}));
    cpSeq=state.profiles.length;
    state.chatExtra=d.chats&&typeof d.chats==='object'?d.chats:{};state.chatActive=0;state.chatTyping={};
    state.tab=['profiles','chats','market'].includes(d.tab)?d.tab:'profiles';   // analytics is locked
    state.done=false;   // the dashboard is what the team wants to see, even if they went on to connect
    state.step=(d.step>=4||state.slots.some(Boolean))?4:Math.min(Number(d.step)||0,2);
    if(state.step===1)state.step=0;
    render();
    bar.innerHTML=share
      ?`<span>A preview hatched for <b>${escapeHtml(d.company||'you')}</b> by Agent Hatchers${d.name?` — meet ${escapeHtml(d.name)}`:''}</span><a href="${escapeHtml(location.pathname)}">Hatch your own →</a>`
      :`<span>Reviewing <b>${escapeHtml(d.company||'an unnamed company')}</b>${d.name?` · ${escapeHtml(d.name)}`:''} — read-only: nothing here is saved, generated or counted${state.unpicked?` · they hatched designs but never picked one, so this shows design ${state.variant+1}`:''}</span><a href="/prototype/sessions.html">Back to sessions</a>`;
    if(!share){
      const dismiss=document.createElement('button');
      dismiss.type='button';dismiss.className='review-dismiss';
      dismiss.setAttribute('aria-label','Dismiss review banner');
      dismiss.title='Dismiss banner (review stays read-only)';dismiss.textContent='×';
      dismiss.addEventListener('click',()=>bar.remove());
      bar.appendChild(dismiss);
    }
  }
  function welcomeBack(){
    const pop=document.createElement('div');pop.className='create-pop wb-pop';pop.innerHTML=state.rehatch?`${ci.check}<span>Welcome back${state.name?`, ${escapeHtml(state.name)} is still here`:''}. Your earlier designs were made before a fix, so hatch them again — one press.</span>`:`${ci.check}<span>Picked up where you left off${state.name?` with ${escapeHtml(state.name)}`:''}. <b>Start over</b> is in the footer if you want a fresh hatch.</span>`;
    document.body.appendChild(pop);setTimeout(()=>pop.classList.add('show'),10);
    setTimeout(()=>{pop.classList.remove('show');setTimeout(()=>pop.remove(),300)},6000);
  }

  function render(){
    // Index 1 was the "team we'd hatch" screen — removed (Sep 2026, Noah). The research still
    // runs behind the create step so the dashboard team fits the business; step 1 is never shown.
    const screens = [welcome,welcome,nameScreen,hatchScreen,marketScreen,connectScreen];
    const inner = screens[state.step]();
    root.innerHTML = state.step>=4 ? inner : layout(inner);
    document.body.classList.add('dx-on');document.body.classList.toggle('dx-dash',state.step>=4);document.body.classList.toggle('wz-on',state.step===2);document.body.classList.remove('ah-brand');   // build 100: onboarding back to the dashboard's own dark (the build-99 brand theme is off)   // the whole flow is v4-dark, dialogs included
    bind();
    if(typeof drawNotifs==='function')drawNotifs();
    if(state.step===3)applyCutouts(root);
    saveSession();
  }
  // ---------- Research pop: a little terminal that thinks out loud while the team is researched ----------
  // The research takes ~20s and runs behind the create screen. Rather than a silent wait, a small
  // console-style card cycles through status lines the way a coding agent does — mostly nonsense
  // ("Caramelising onions"), sprinkled with what is genuinely happening ("Reading tanssu.com").
  // Lives on document.body, so it survives every render() until the team lands.
  const RESEARCH_LINES=['Caramelising onions','Jogging','Slowly completing','Reticulating splines','Sharpening pencils','Brewing a flat white','Warming the incubator','Polishing the eggs','Reading the fine print','Pondering','Untangling the headphones','Rehearsing the handshake','Ironing the lab coat','Counting the paperclips','Calling a mate in the trade','Doing the maths','Doing the maths again','Timing the kettle','Asking around at the pub','Watering the office plant','Herding the eggs','Finding the good stapler','Waiting for the printer','Refilling the biscuit tin','Squinting at the spreadsheet','Learning the jargon','Practising the phone voice','Stretching','Feeding the mascot','Alphabetising the invoices','Checking the group chat','Adjusting the beret','Reading it twice','Taking notes','Overthinking this','Nearly there','Choosing a font','Sitting in traffic','Rebooting the toaster'];
  const SPIN_FRAMES=['⠋','⠙','⠹','⠸','⠼','⠴','⠦','⠧','⠇','⠏'];
  let rsPop=null,rsToken=0,rsTimers=[];
  function researchPopStart(){
    researchPopStop();
    const token=++rsToken;
    const pop=document.createElement('div');pop.className='rs-pop';pop.setAttribute('role','status');pop.setAttribute('aria-live','polite');
    pop.innerHTML=`<span class="rs-spin">${SPIN_FRAMES[0]}</span><span class="rs-line">Researching your business…</span><span class="rs-time">0s</span>`;
    document.body.appendChild(pop);rsPop=pop;
    requestAnimationFrame(()=>pop.classList.add('show'));
    const spin=pop.querySelector('.rs-spin'),line=pop.querySelector('.rs-line'),time=pop.querySelector('.rs-time');
    const started=Date.now();let frame=0;
    // The true lines, dealt in among the silly ones so the card is honest as well as fun.
    const biz=(state.biz||'business').replace(/\s*\([^)]*\)\s*$/,'');
    const real=[`Working out what a ${biz} does all week`,`Listing who a ${biz} hires`,`Finding the software a ${biz} runs on`,`Spotting where a ${biz} loses hours`,'Designing six agents','Naming them properly'];
    if(state.website)real.splice(1,0,`Reading ${state.website}`);
    const silly=[...RESEARCH_LINES].sort(()=>Math.random()-.5);
    let n=0;
    const next=()=>{if(token!==rsToken)return;const pick=(n%3===2||!silly.length)?(real.shift()||silly.shift()):(silly.shift()||real.shift());n++;if(!pick)return;line.classList.add('swap');setTimeout(()=>{if(token!==rsToken)return;line.textContent=pick+'…';line.classList.remove('swap');},160);};
    rsTimers.push(setInterval(()=>{if(token!==rsToken)return;spin.textContent=SPIN_FRAMES[frame=(frame+1)%SPIN_FRAMES.length];time.textContent=Math.round((Date.now()-started)/1000)+'s';},90));
    rsTimers.push(setTimeout(()=>{next();rsTimers.push(setInterval(next,2100));},1500));
  }
  // Called when the research resolves. `result` is state.team (or null if abandoned).
  function researchPopDone(result){
    if(!rsPop)return;const pop=rsPop;const token=rsToken;
    rsTimers.forEach(clearTimeout);rsTimers=[];
    const n=result&&result.ids?result.ids.length:0;
    const biz=(state.biz||'your business').replace(/\s*\([^)]*\)\s*$/,'');
    const msg=!result?'':result.source==='fallback'?`Couldn’t reach the researcher — went with our best ${n} picks.`:`Done — ${n} agents, written for a ${biz}.`;
    if(!msg){researchPopStop();return;}
    pop.classList.add('done');pop.querySelector('.rs-spin').textContent='✓';pop.querySelector('.rs-line').textContent=msg;
    rsTimers.push(setTimeout(()=>{if(token===rsToken)researchPopStop();},4200));
  }
  function researchPopStop(){rsToken++;rsTimers.forEach(clearTimeout);rsTimers=[];if(rsPop){const p=rsPop;rsPop=null;p.classList.remove('show');setTimeout(()=>p.remove(),300);}}
  // Tabs the prospect can see but not open yet — the padlock is the point.
  const LOCKED_TABS={analytics:'Analytics unlocks once your agent is live'};
  let lockNoteTimer=0;
  // Welcome hatch: ONE continuous 5s animation, no layer swaps. The egg is two
  // clip-path halves of the same egg-closed.webp split along the crack seam, so the
  // lid that tumbles off IS the egg's top; Hatchy rises from behind the bottom shell
  // on the same clock and the last keyframe simply holds (fill-mode: both).
  const HX5_SEAM='81.61% 51.61%,76.45% 48.39%,72.26% 53.55%,67.74% 48.06%,63.87% 53.71%,60.48% 48.71%,54.52% 53.55%,49.68% 46.77%,43.87% 54.19%,39.52% 48.55%,36.45% 53.39%,32.26% 47.74%,27.74% 53.23%,23.55% 48.71%,18.39% 51.29%';
  const HX5_SEAM_UP='18.39% 50.69%,23.55% 48.11%,27.74% 52.63%,32.26% 47.14%,36.45% 52.79%,39.52% 47.95%,43.87% 53.59%,49.68% 46.17%,54.52% 52.95%,60.48% 48.11%,63.87% 53.11%,67.74% 47.46%,72.26% 52.95%,76.45% 47.79%,81.61% 51.01%';
  function hatch5(){return `<div class="hx5 run" data-hatch5 aria-hidden="true">
    <img class="hx5-robot" src="${fallbackAv()}" alt="">
    <div class="hx5-egg">
      <img class="hx5-bottom" src="/egg-closed.webp" alt="" style="clip-path:polygon(0 50.69%,${HX5_SEAM_UP},100% 51.01%,100% 100%,0 100%)">
      <img class="hx5-lid" src="/egg-closed.webp" alt="" style="clip-path:polygon(0 0,100% 0,100% 51.61%,${HX5_SEAM},0 51.29%)">
      <svg class="hx5-cracks" viewBox="0 0 620 620"><path class="hx5-c1" d="M114,318 L146,302 L172,330 L200,296 L226,331 L245,301" fill="none" stroke="#1b1a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:198;stroke-dashoffset:198"/><path class="hx5-c2" d="M245,301 L272,336 L308,290 L338,332 L375,302" fill="none" stroke="#1b1a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:202;stroke-dashoffset:202"/><path class="hx5-c3" d="M375,302 L396,333 L420,298 L448,332 L474,300 L506,320" fill="none" stroke="#1b1a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:204;stroke-dashoffset:204"/></svg>
    </div>
  </div>`;}
  // Screen 1 — for people who have never used an AI agent: one question, one box.
  // Step 1 asks for an industry first (so it reads as "we cater to everyone"), then for the
  // specifics in the prospect's own words. `noun` is how the copy refers to the business when
  // they pick an industry but skip the write-in; `eg` steers the write-in placeholder.
  const OTHER='Something else';
  const INDUSTRIES=[
    {label:'Retail & e-commerce',noun:'retail business',eg:'e.g. online clothing shop, florist, gift store'},
    {label:'Hospitality',noun:'hospitality business',eg:'e.g. café, restaurant, boutique hotel'},
    {label:'Trades & construction',noun:'trades business',eg:'e.g. plumber, electrician, builder'},
    {label:'Health & wellness',noun:'health practice',eg:'e.g. dental clinic, physio, gym'},
    {label:'Financial services',noun:'financial services firm',eg:'e.g. mortgage broker, accountant, financial adviser'},
    {label:'Legal & professional services',noun:'professional services firm',eg:'e.g. law firm, consultancy, recruitment agency'},
    {label:'Real estate',noun:'real estate agency',eg:'e.g. sales agency, property management, strata'},
    {label:'Education & training',noun:'education provider',eg:'e.g. tutoring centre, RTO, childcare'},
    {label:'Technology & software',noun:'tech company',eg:'e.g. SaaS startup, IT support, app studio'},
    {label:'Manufacturing & logistics',noun:'manufacturing business',eg:'e.g. wholesaler, freight company, factory'},
    {label:'Marketing & creative',noun:'creative agency',eg:'e.g. design studio, ad agency, photographer'},
    {label:OTHER,noun:'',eg:'Tell us what your business does'}
  ];
  const industryOf=label=>INDUSTRIES.find(i=>i.label===label)||null;
  // ===== Onboarding, Dec 2026 (modelled on tutero.ai's first-run flow) =====
  // Screen 1 is ONE question and ONE box ("What does your business do?") with tappable
  // examples. Sending it starts the team research at once, then a short wizard asks the rest one
  // question per screen — Hatchy asks in a speech bubble, answers are big tiles that move on
  // when tapped, a progress bar and back arrow sit on top, and their answer stays pinned top
  // right. The research runs the whole time, so the team is ready when the dashboard opens.
  // Line icons (Lucide) rather than emoji: they render the same on every phone and sit in the
  // dark UI's Hatch Blue.
  const WZI={
    'Retail & e-commerce':'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    'Hospitality':'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/>',
    'Trades & construction':'<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
    'Health & wellness':'<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    'Financial services':'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    'Legal & professional services':'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    'Real estate':'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'Education & training':'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    'Technology & software':'<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
    'Manufacturing & logistics':'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    'Marketing & creative':'<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/><circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/>',
    other:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>'
  };
  Object.assign(WZI,{
    dental:'<path d="M7 3c-2.2 0-4 1.8-4 4.5 0 2 .8 3.5 1.5 5 .7 1.6 1 3.5 1.5 6 .3 1.5 1 2.5 2 2.5s1.6-1 2-2.5l.5-2.5c.2-1 .8-1.5 1.5-1.5s1.3.5 1.5 1.5l.5 2.5c.4 1.5 1 2.5 2 2.5s1.7-1 2-2.5c.5-2.5.8-4.4 1.5-6 .7-1.5 1.5-3 1.5-5C21 4.8 19.2 3 17 3c-1.8 0-3 1-5 1S8.8 3 7 3z"/>',
    physio:'<circle cx="12" cy="4.5" r="1.5"/><path d="m9 21 3-7 3 7"/><path d="m5 9 7 2 7-2"/><path d="M12 11v3"/>',
    heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    paw:'<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
    calc:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    piggy:'<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"/><path d="M16 10h.01"/><path d="M2 8v1a2 2 0 0 0 2 2h1"/>',
    trend:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>'
  });
  // The businesses we build for (Dec 2026: professional services first — five tiles, and anything
  // else is typed under "Something else"). One tap
  // picks the business AND its industry, so nothing has to be typed to get started.
  const BIZ_TYPES=[
    {g:'Professional services',id:'accounting',emo:'🧮',sub:'Tax, bookkeeping and advisory',label:'Accounting firm',biz:'accounting and bookkeeping firm',ind:'Financial services',ic:'calc'},
    {g:'Professional services',id:'law',emo:'⚖️',sub:'Conveyancing, family, commercial',label:'Law firm',biz:'law firm',ind:'Legal & professional services',ic:'Legal & professional services'},
    {g:'Professional services',id:'mortgage',emo:'🏠',sub:'Home loans and refinancing',label:'Mortgage broker',biz:'mortgage broking business',ind:'Financial services',ic:'piggy'},
    {g:'Professional services',id:'realestate',emo:'🔑',sub:'Sales and property management',label:'Real estate',biz:'real estate agency',ind:'Real estate',ic:'Real estate'}
  ];
  const bizType=()=>BIZ_TYPES.find(t=>t.id===state.bizType)||null;
  const bizGroup=()=>{const t=bizType();return t?t.g:(guessIndustry(state.biz)==='Health & wellness'?'Health clinics':'');};
  const SIZES=['Just me','2–10','11–50','50+'];   // four answers at most on every question (Dec 2026, Noah)
  const PAINS={
    'Health clinics':['Answering calls & bookings','No-shows & cancellations','Patient intake forms','Admin & paperwork'],
    'Professional services':['Answering enquiries','Chasing clients for documents','Billing & unpaid invoices','Admin & paperwork'],
    '':['Answering calls & enquiries','Bookings & scheduling','Chasing unpaid invoices','Admin & paperwork']
  };
  const TOOL_SETS={
    'Health clinics':['Gmail','Cliniko','Xero','Google Calendar'],
    'Professional services':['Gmail','Microsoft 365','Xero','HubSpot'],
    '':['Gmail','Microsoft 365','Xero','Google Drive']
  };
  // What the researcher reads: the business plus the two tap answers.
  const researchText=()=>{const p=(state.pains||[]).join(', ').toLowerCase();return [state.biz+(state.size?` with ${state.size==='Just me'?'one person':state.size+' staff'}`:''),p?`most of their time goes on ${p}`:''].filter(Boolean).join('. ').slice(0,230);};
  // Plain emoji beside every answer (Dec 2026, Noah: emoji, not our own drawn icons).
  const wzEmo=e=>`<span class="wz-emo" aria-hidden="true">${e}</span>`;
  const SIZE_EMO={'Just me':'🙋','2–10':'👥','11–50':'🏢','50+':'🏙️'};
  const PAIN_EMO={'Answering calls & bookings':'📞','Reminders & recalls':'⏰','No-shows & cancellations':'🚫','Patient intake forms':'📋','Health fund & Medicare claims':'🏥','Chasing unpaid invoices':'💸','Reviews & marketing':'⭐','Admin & paperwork':'🗂️','Answering enquiries':'💬','Client onboarding':'🤝','Chasing clients for documents':'📄','Billing & unpaid invoices':'💸','Following up leads':'🎯','Booking meetings':'📅','Reports & compliance':'📊','Answering calls & enquiries':'📞','Bookings & scheduling':'📅','Customer support':'🛟','Reports':'📊','Marketing & social':'📣'};
  const wzChips=(list,attr)=>list.length?`<span class="wz-chips">${list.map(v=>`<button type="button" class="wz-chip is-on" ${attr}="${escapeHtml(v)}" aria-pressed="true" title="Remove">${escapeHtml(v)}<i aria-hidden="true">×</i></button>`).join('')}</span>`:'';
  const wzIcon=k=>`<span class="wz-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${WZI[k]||WZI.other}</svg></span>`;
  // A best guess from their words, so the industry tile is usually one tap away.
  const IND_GUESS=[[/marketing|creative|design studio|ad agency|advertis|photograph|branding|media|video/,'Marketing & creative'],[/real estate|property|strata|realty|conveyanc/,'Real estate'],[/dental|dentist|physio|clinic|medical|health|gym|fitness|chiro|wellness|pharmac|salon|beauty|spa|vet\b|veterin|massage|psycholog|gp\b/,'Health & wellness'],[/plumb|electric|builder|construct|carpent|roof|landscap|trade|hvac|paint|tiler|concret|renovat/,'Trades & construction'],[/caf[eé]|restaurant|\bbar\b|hotel|\bpub\b|cater|bakery|coffee|brewer|winery|motel|hospitality/,'Hospitality'],[/account|bookkeep|mortgage|broker|financ|insur|\btax\b|adviser|advisor|wealth/,'Financial services'],[/\blaw\b|legal|solicitor|lawyer|barrister|consult|recruit|architect|engineer/,'Legal & professional services'],[/tutor|school|educat|training|childcare|\brto\b|course|academy|kinder/,'Education & training'],[/saas|software|\bapp\b|it support|\btech|startup|developer|cyber|managed service/,'Technology & software'],[/manufactur|factory|wholesal|freight|logistic|warehouse|transport|distribut|courier/,'Manufacturing & logistics'],[/shop|store|retail|boutique|e-?commerce|clothing|florist|gift|fashion|jewel/,'Retail & e-commerce']];
  const guessIndustry=t=>{t=String(t||'').toLowerCase();const hit=IND_GUESS.find(([re])=>re.test(t));return hit?hit[1]:'';};
  const NAME_IDEAS=['Atlas','Harper','Sterling','Ada'];
  // Each style shows a real hatched robot from our library, so the choice is a picture, not a word.
  // Stand-in picture before the agent has its own: a plain robot, or Hatchy only if they picked the Hatchy style.
  function fallbackAv(){return /mascot robot/.test(state.look||'')?'/hatchy-pop.webp':'/assets/agents/agent-reception.webp';}
  const LOOKS=[['/assets/agents/agent-sales.webp','Professional','Suit and tie',null],['/assets/agents/agent-reception.webp','Refined','Sleek and shiny','a refined modern humanoid robot with clean lines and a polished metallic finish'],['/assets/agents/agent-research.webp','Approachable','Round and friendly','a friendly rounded robot in blue and white'],['/hatchy-pop.webp','Hatchy','Our mascot','a cute chunky mascot robot with big round eyes, like a vinyl toy']];
  const lookFor=l=>l[3]||`a polished robot in smart professional attire, suited to a ${(state.biz||'professional services firm').toLowerCase()}`;
  const WQ=['size','pains','company','tools','name','look','email'];
  // Every question, the first included, sits in one fixed frame: back button, bar, Hatchy, the
  // bubble and the footer line stay put; only the bar's fill, the question and the answers change
  // (Dec 2026, Noah). Step n of WQ.length+1 — the firm question is step 1.
  const WZ_TOTAL=WQ.length+1;
  function wzFrame({key,n,ask,body,foot,first}){
    const pct=Math.round(n/WZ_TOTAL*100);
    return `<section class="ob-screen wz${first?' wz-first':''}" data-q="${key}"><div class="wz-card"><div class="wz-top"><button type="button" class="wz-back" data-action="back" aria-label="Back"${first?' disabled':''}>${L('back')}</button><div class="wz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div><span class="wz-count">${n} / ${WZ_TOTAL}</span></div><div class="wz-ask"><img class="wz-av" src="/hatchy-pop.webp" alt=""><div class="wz-bubble"><h1 class="wz-q is-${wzDir}">${ask}</h1></div></div><div class="wz-body is-${wzDir}">${body}</div><div class="wz-team${foot==null&&!state.teamBusy&&state.team?' is-done':''}" role="status" aria-live="polite">${foot==null?wzTeamHtml():foot}</div></div></section>`;
  }
  // A "Something else…" row under the four answers; extras typed in show as chips inside it.
  const wzWrite=(id,label,chips='',send='')=>`<label class="wz-row is-write">${wzEmo('✏️')}${chips}<input id="${id}" maxlength="60" autocomplete="off" enterkeyhint="${send?'send':'done'}" placeholder="Something else…" aria-label="${label}">${send}</label>`;
  let wzDir='fwd';
  const shortBiz=()=>String(state.biz||'your business').replace(/\s*\([^)]*\)\s*$/,'');
  // The research runs while they answer; this line in the card shows it working, then what it found.
  function wzTeamHtml(){
    const t=state.team;
    if(!warmKey)return `<span class="wz-pulse is-idle" aria-hidden="true"></span><span>Research begins after the next two answers</span>`;
    if(state.teamBusy||!t)return `<span class="wz-pulse" aria-hidden="true"></span><span>Researching ${escapeHtml(state.company||shortBiz())} while you answer</span>`;
    const names=(t.ids||[]).map(id=>t.agents&&t.agents[id]&&t.agents[id].name).filter(Boolean);
    if(t.source==='fallback'||!names.length)return `<span class="wz-tick" aria-hidden="true">✓</span><span>Your team is prepared</span>`;
    return `<span class="wz-tick" aria-hidden="true">✓</span><span><b>${names.length} agents</b> prepared for your firm</span><span class="wz-names">${names.slice(0,2).map(n=>`<i>${escapeHtml(n)}</i>`).join('')}${names.length>2?`<i>+${names.length-2}</i>`:''}</span>`;
  }
  function refreshWzTeam(){const el=root.querySelector('.wz-team');if(el){el.innerHTML=wzTeamHtml();el.classList.toggle('is-done',!state.teamBusy&&!!state.team);}}
  // Laid out like a question in a chat app: a vertical, numbered list of answers (1–5 work as
  // keys), and a row to write your own underneath.
  function welcome(){
    const typed=state.bizType==='other'||(!!state.biz&&!state.bizType);
    const rows=BIZ_TYPES.map((t,k)=>`<button type="button" class="wz-row${state.bizType===t.id?' is-on':''}" style="--i:${k}" data-biz-type="${t.id}" aria-pressed="${state.bizType===t.id}">${wzEmo(t.emo||'💼')}<span class="wz-rt"><span>${escapeHtml(t.label)}</span></span><span class="wz-arrow" aria-hidden="true">${L('right')}</span></button>`).join('');
    const write=`<form class="wz-row is-write" id="wz-prompt" style="--i:${BIZ_TYPES.length}" novalidate>${wzEmo('✏️')}<input id="biz-intro" maxlength="120" autocomplete="off" enterkeyhint="send" placeholder="Something else…" value="${typed?escapeHtml(state.biz):''}" aria-label="Or describe your business"><button type="button" class="wz-mic mic-btn" data-mic="biz-intro" aria-label="Dictate what your business does">${micSvg}</button><button type="submit" class="wz-send" data-action="team" aria-label="Next">${L('send')}</button></form>`;
    return wzFrame({key:'firm',n:1,first:true,ask:'What kind of firm?',body:`<div class="wz-list is-types" role="group" aria-label="Type of business">${rows}${write}</div>`,foot:`<span class="wz-trust"><span>Free</span><span>About a minute</span><span>No card needed</span></span>`});
  }
  function wizardBody(q){
    let k=0;
    const tile=(attrs,on,inner,cls='')=>`<button type="button" class="wz-tile${cls}${on?' is-on':''}" style="--i:${k++}" ${attrs} aria-pressed="${!!on}">${inner}</button>`;
    const cont=(label='Continue',extra='')=>`<div class="wz-foot">${extra}<button type="submit" class="wz-go" data-action="wz-next">${label}</button></div>`;
    if(q==='size')return {ask:'How big is your team?',hint:'',body:`<div class="wz-list">${SIZES.map((z,i)=>tile(`data-size="${z}"`,state.size===z,`${wzEmo(SIZE_EMO[z]||'👥')}<span class="wz-rt"><span>${z==='Just me'?'Just me':z+' people'}</span></span><span class="wz-arrow" aria-hidden="true">${L('right')}</span>`,' wz-row')).join('')}${wzWrite('wz-size-other','Or type your team size','',`<button type="button" class="wz-send" data-action="size-other" aria-label="Next">${L('send')}</button>`)}</div>`};
    if(q==='pains'){
      const list=PAINS[bizGroup()]||PAINS[''];const n=(state.pains||[]).length;
      const extra=(state.pains||[]).filter(p=>!list.includes(p));
      return {ask:'What eats up your time?',hint:'',body:`<form class="wz-form" novalidate><div class="wz-list is-multi">${list.map((p,i)=>tile(`data-pain="${escapeHtml(p)}"`,(state.pains||[]).includes(p),`${wzEmo(PAIN_EMO[p]||'⏳')}<span class="wz-rt"><span>${escapeHtml(p)}</span></span><span class="wz-box" aria-hidden="true"></span>`,' wz-row')).join('')}${wzWrite('wz-pain-other','Add something else',wzChips(extra,'data-pain'))}</div>${cont(n?'Continue':'Skip')}</form>`};
    }
    if(q==='company')return {ask:'What’s your firm called?',hint:'',body:`<form class="wz-form" novalidate><label class="wz-label" for="biz-co">Firm name</label><input class="wz-input" id="biz-co" maxlength="40" autocomplete="organization" placeholder="e.g. Harbour Accounting" value="${escapeHtml(state.company||config.company||'')}"><label class="wz-label" for="biz-site">Website <span>optional</span></label><input class="wz-input" id="biz-site" maxlength="120" autocomplete="url" inputmode="url" placeholder="e.g. harbouraccounting.com.au" value="${escapeHtml(state.website)}">${cont()}</form>`};
    if(q==='tools'){
      const pop=(TOOL_SETS[bizGroup()]||TOOL_SETS['']).slice(0,4);
      const extra=(state.tools||[]).filter(n=>!pop.includes(n));
      const n=(state.tools||[]).length;
      return {ask:'What do you use?',hint:'',body:`<form class="wz-form" novalidate><div class="wz-list is-multi is-tools">${pop.map(t=>tile(`data-tool-tile="${escapeHtml(t)}"`,hasTool(t),`${mcpIcon(t)}<span class="wz-rt"><span>${escapeHtml(t)}</span></span><span class="wz-box" aria-hidden="true"></span>`,' wz-row')).join('')}${wzWrite('wz-tool-other','Add another system',wzChips(extra,'data-tool-tile'))}</div>${cont(n?`Continue with ${n} system${n===1?'':'s'}`:'Skip')}</form>`};
    }
    if(q==='name')return {ask:'Name your agent',hint:'',body:`<form class="wz-form" novalidate><input class="wz-input" id="agent-name" maxlength="28" autocomplete="off" placeholder="e.g. Atlas" value="${escapeHtml(state.name)}" aria-label="Agent name"><div class="wz-ideas is-left">${NAME_IDEAS.map((n,i)=>`<button type="button" class="wz-idea" style="--i:${i}" data-name-idea="${n}">${n}</button>`).join('')}</div>${cont()}</form>`};
    if(q==='email')return emailQuestion();
    // look
    const picked=LOOKS.findIndex(l=>lookFor(l)===state.look);
    return {ask:`Pick a style for ${escapeHtml(state.name||'your agent')}`,hint:'',body:`<form class="wz-form" novalidate><div class="wz-list is-looks">${LOOKS.map((l,i)=>tile(`data-look="${i}"`,i===picked,`<span class="wz-thumb"><img src="${l[0]}" alt="" loading="lazy"></span><span class="wz-rt"><span>${l[1]}</span><small>${l[2]}</small></span><span class="wz-radio" aria-hidden="true"></span>`,' wz-row')).join('')}<label class="wz-row is-write">${wzEmo('✏️')}<input id="agent-look" maxlength="600" autocomplete="off" placeholder="Something else…" aria-label="Describe how it should look" value="${picked>=0?'':escapeHtml(state.look)}"></label></div><details class="wz-more-ref"${hasReference()?' open':''}><summary>Use a photo or your website</summary>${referenceBlock()}</details><div class="wz-foot"><button type="button" class="wz-go is-hatch" data-action="generate">${gated()?'Continue':'Hatch three designs'}</button></div></form>`};
  }
  function nameScreen(){
    const qi=Math.max(0,Math.min(WQ.length-1,state.q|0));const q=WQ[qi];const w=wizardBody(q);
    return wzFrame({key:q,n:qi+2,ask:w.ask,body:w.body});
  }
  function designScreen(){return screen({title:`Describe how ${escapeHtml(state.name)} should look`,sub:'Write a short, practical description and we’ll hatch three designs for you to choose from.',body:`<div class="ob-form"><div class="mic-field"><textarea class="look-field" id="agent-look" maxlength="600" placeholder="e.g. a friendly rounded robot medic in blue and white, holding a checklist" aria-label="Describe the avatar">${escapeHtml(state.look)}</textarea><button type="button" class="mic-btn" data-mic="agent-look" aria-label="Dictate image description">${micSvg}</button></div>${referenceBlock()}</div>`,actions:pill('Hatch 3 designs','generate')+pill('Back','back',true)});}
  // The same continuous split-egg hatch as the welcome screen, one per design.
  // Rendered stateful: a slot that already hatched shows its design (.done skips the
  // animation on re-renders instead of resetting to a closed egg), and each hatched
  // design is clickable to select right away — no separate "pick" step.
  // The crack is ONE continuous path (the three legs of the homepage hero seam joined up)
  // and, unlike the hero, it is not on a fixed clock: while a design is generating, JS
  // creeps it along like a loading bar (crackStart/crackTick), and the moment the image is
  // ready it rushes to the end (crackFinish) and the shell pops. `p` is 0..1 drawn so far.
  const CRACK_D='M114,318 L146,302 L172,330 L200,296 L226,331 L245,301 L272,336 L308,290 L338,332 L375,302 L396,333 L420,298 L448,332 L474,300 L506,320';
  const CRACK_LEN=604;   // path length (≈602) rounded up so p=0 hides every pixel of it
  const hx6Cracks=p=>`<svg class="hx6-cracks" viewBox="0 0 620 620"><path class="hx6-glow" d="${CRACK_D}" fill="none" stroke="#3f8fd6" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:16 2000;stroke-dashoffset:${(16-CRACK_LEN*p).toFixed(1)};opacity:${p>0.01?1:0}"/><path class="hx6-crack" d="${CRACK_D}" fill="none" stroke="#1b1a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:${CRACK_LEN};stroke-dashoffset:${(CRACK_LEN*(1-p)).toFixed(1)}"/></svg>`;
  // Crack progress per egg. Progress is an estimate — we don't know how long the model will
  // take — so it eases towards ~90% (never "done" on its own) in small uneven steps, the way a
  // real crack creeps, and only reaches the end when the image has actually arrived.
  const cracks=new Map();
  let crackRaf=0;
  function crackDraw(el,p){if(!el)return;const c=el.querySelector('.hx6-crack'),g=el.querySelector('.hx6-glow');if(c)c.style.strokeDashoffset=(CRACK_LEN*(1-p)).toFixed(1);if(g){g.style.strokeDashoffset=(16-CRACK_LEN*p).toFixed(1);g.style.opacity=p>0.01?1:0;}}
  function crackStart(key,getEl,reset){
    if(reset||!cracks.has(key))cracks.set(key,{t0:performance.now(),T:9000+Math.random()*5000,shown:0,next:0,missing:0,getEl});
    else cracks.get(key).getEl=getEl;
    crackTick();
  }
  const crackShown=key=>{const c=cracks.get(key);return c?c.shown:0;};
  function crackStop(key){cracks.delete(key);}
  function crackTick(){
    if(crackRaf)return;
    crackRaf=requestAnimationFrame(()=>{
      crackRaf=0;const now=performance.now();
      cracks.forEach((c,key)=>{
        const el=c.getEl();
        if(!el){c.missing=c.missing||now;if(now-c.missing>4000)cracks.delete(key);return;}   // screen left — tidy up
        c.missing=0;
        const target=0.9*(1-Math.exp(-(now-c.t0)/c.T));
        if(now>=c.next){c.shown=Math.min(target,c.shown+0.015+Math.random()*0.045);c.next=now+140+Math.random()*420;crackDraw(el,c.shown);}
      });
      if(cracks.size)crackTick();
    });
  }
  // Image is here: run the crack to the end (.rush slows the stroke transition so it reads as
  // one final split) and tell the caller how long to wait before popping the lid.
  const RUSH_MS=650, HATCH_MS=2800;   // .go plays the last 2.8s of the 5s hx6 timeline (see styles.css)
  function crackFinish(key,el){cracks.delete(key);if(el){el.classList.add('rush');crackDraw(el,1);}return RUSH_MS;}
  // ---------- Background remover: the hatched design pops out as a cut-out, not a white card ----------
  // Portraits are asked for on a plain studio backdrop, so a flood fill from the picture's edges
  // through background-coloured pixels (and, on a light backdrop, the neutral grey floor
  // shadow) finds the character. Edge pixels get a soft alpha and their backdrop tint removed
  // so there's no halo. Anything that isn't a plain backdrop — a busy scene, a picture the
  // fill would swallow whole — comes back untouched, so the original is always the fallback.
  const cutDone=new Map(),cutPending=new Map();
  function cutout(src){
    if(!src||!/^data:image\//.test(src))return Promise.resolve(src);
    if(cutDone.has(src))return Promise.resolve(cutDone.get(src));
    if(cutPending.has(src))return cutPending.get(src);
    const p=removeBackground(src).catch(()=>src).then(r=>{cutDone.set(src,r||src);cutPending.delete(src);return r||src;});
    cutPending.set(src,p);return p;
  }
  async function removeBackground(src){
    const im=await loadImg(src);const MAX=768;const k=Math.min(1,MAX/Math.max(im.naturalWidth,im.naturalHeight));
    const w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k));
    const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0,w,h);
    const id=ctx.getImageData(0,0,w,h),d=id.data,N=w*h;
    // backdrop colour = median of a two-pixel ring around the edge; a ring that isn't mostly
    // one colour means a real scene, which we leave alone
    const ring=[];const grab=(x,y)=>{const i=(y*w+x)*4;ring.push([d[i],d[i+1],d[i+2]]);};
    for(let x=0;x<w;x+=2){grab(x,0);grab(x,1);grab(x,h-1);grab(x,h-2);}for(let y=2;y<h-2;y+=2){grab(0,y);grab(1,y);grab(w-1,y);grab(w-2,y);}
    const med=ch=>{const a=ring.map(p=>p[ch]).sort((a,b)=>a-b);return a[a.length>>1];};
    const B=[med(0),med(1),med(2)];const dist=(r,g,b)=>Math.sqrt((r-B[0])**2+(g-B[1])**2+(b-B[2])**2);
    if(ring.filter(p=>dist(p[0],p[1],p[2])<40).length/ring.length<0.8)return src;
    const lightBg=(B[0]*.299+B[1]*.587+B[2]*.114)>200;
    // per-pixel "is backdrop" threshold: tight for anything with colour in it, loose for
    // neutral light greys on a light backdrop (that's the character's soft floor shadow)
    const limit=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2];const chroma=Math.max(r,g,b)-Math.min(r,g,b);return lightBg&&chroma<26?96:46;};
    const dd=new Float32Array(N);for(let i=0;i<N;i++)dd[i]=dist(d[i*4],d[i*4+1],d[i*4+2]);
    const gone=new Uint8Array(N);const stack=[];
    const seed=i=>{if(!gone[i]&&dd[i]<limit(i)){gone[i]=1;stack.push(i);}};
    for(let x=0;x<w;x++){seed(x);seed((h-1)*w+x);}for(let y=0;y<h;y++){seed(y*w);seed(y*w+w-1);}
    let removed=0;
    while(stack.length){const i=stack.pop();removed++;const x=i%w;if(x>0)seed(i-1);if(x<w-1)seed(i+1);if(i>=w)seed(i-w);if(i+w<N)seed(i+w);}
    if(removed/N>0.97||removed/N<0.05)return src;   // ate everything, or there was nothing to take
    // kept bounding box must still be a sensible character, not a sliver
    let minX=w,maxX=0,minY=h,maxY=0;for(let i=0;i<N;i++){if(gone[i])continue;const x=i%w,y=(i-x)/w;if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;}
    if(maxX-minX<w*0.15||maxY-minY<h*0.15)return src;
    for(let i=0;i<N;i++){
      if(gone[i]){d[i*4+3]=0;continue;}
      const x=i%w;const edge=(x>0&&gone[i-1])||(x<w-1&&gone[i+1])||(i>=w&&gone[i-w])||(i+w<N&&gone[i+w]);
      if(!edge)continue;
      // anti-aliased rim: how far from the backdrop it is says how much character is in it;
      // un-blend the backdrop tint so a dark robot doesn't wear a pale fringe
      const a=Math.min(1,Math.max(0.12,dd[i]/150));
      for(let ch=0;ch<3;ch++){const v=(d[i*4+ch]-B[ch]*(1-a))/a;d[i*4+ch]=Math.max(0,Math.min(255,Math.round(v)));}
      d[i*4+3]=Math.round(a*255);
    }
    ctx.putImageData(id,0,0);
    return c.toDataURL('image/png');
  }
  // Shared hatch arming: cut the backdrop off the image, load it into the egg, finish the crack,
  // pop the lid. `getScene` is re-queried so a re-render in between can't strand a closed egg.
  function armHatch(getScene,key,image,fallback,onHatched){
    cutout(image).then(cut=>{
      const scene=getScene();const pop=scene&&scene.querySelector('.hx6-pop');if(!pop)return;
      let armed=false;
      const go=()=>{if(armed)return;armed=true;const s=getScene();const wait=crackFinish(key,s);
        setTimeout(()=>{const sc=getScene();if(!sc)return;sc.classList.add('go');if(onHatched)setTimeout(onHatched,HATCH_MS+150);},wait);};
      const isCut=!!cut&&cut!==image;pop.classList.toggle('is-cut',isCut);
      pop.onload=go;
      pop.onerror=()=>{pop.onerror=null;pop.classList.remove('is-cut');pop.src=fallback;};   // never leave an egg stuck closed
      pop.src=cut||image||fallback;
      if(pop.complete&&pop.naturalWidth)go();
    });
  }
  // Eggs that are already hatched (re-render, restored or reviewed session) show the cut-out
  // too, swapped in once it's ready.
  function applyCutouts(scope){
    scope.querySelectorAll('.hx6.done .hx6-pop[data-orig]').forEach(pop=>{const orig=pop.dataset.orig;cutout(orig).then(cut=>{if(!pop.isConnected||cut===orig)return;pop.classList.add('is-cut');pop.src=cut;});});
  }
  const hx6Shell=(extra,p)=>`<div class="hx6 ${extra||''}"><img class="hx6-pop" alt=""><div class="hx6-wrap" aria-hidden="true"><img class="hx6-bottom" src="/egg-closed.webp" alt="" style="clip-path:polygon(0 50.69%,${HX5_SEAM_UP},100% 51.01%,100% 100%,0 100%)"><img class="hx6-lid" src="/egg-closed.webp" alt="" style="clip-path:polygon(0 0,100% 0,100% 51.61%,${HX5_SEAM},0 51.29%)">${hx6Cracks(p||0)}</div></div>`;
  function eggScene(i){
    const slot=state.slots[i];
    if(slot&&slot.status==='failed')return `<div class="egg-cell is-failed" data-egg="${i}"><div class="hx6" data-i="${i}"><div class="hx6-wrap" aria-hidden="true"><img class="hx6-bottom" src="/egg-closed.webp" alt=""></div></div><span class="hatch-number">Design ${i+1}</span><span class="egg-fail">Couldn’t draw this one</span><button type="button" class="egg-retry" data-egg-retry="${i}">Try again</button></div>`;
    const ready=!!(slot&&slot.status==='ready');const img=ready?(slot.image||fallbackAv()):'';const sel=state.variant===i;
    const cut=img&&cutDone.get(img);const shown=cut&&cut!==img?cut:img;
    return `<div class="egg-cell ${ready?'is-ready':''} ${sel?'selected':''}" data-egg="${i}" role="button" tabindex="0" aria-pressed="${sel}"><div class="hx6 ${ready?'done':''}" data-i="${i}">
    <img class="hx6-pop ${shown!==img?'is-cut':''}" ${img?`src="${escapeHtml(shown)}" data-orig="${escapeHtml(img)}"`:''} alt="">
    <div class="hx6-wrap" aria-hidden="true">
      <img class="hx6-bottom" src="/egg-closed.webp" alt="" style="clip-path:polygon(0 50.69%,${HX5_SEAM_UP},100% 51.01%,100% 100%,0 100%)">
      <img class="hx6-lid" src="/egg-closed.webp" alt="" style="clip-path:polygon(0 0,100% 0,100% 51.61%,${HX5_SEAM},0 51.29%)">
      ${hx6Cracks(ready?1:crackShown('d'+i))}
    </div>
  </div><span class="hatch-number">Design ${i+1}</span><span class="egg-tick" aria-hidden="true">${ci.check}</span></div>`;}
  function hatchActionsBar(){
    const settled=state.slots.length&&state.slots.every(Boolean);
    const anyReady=state.slots.some(s=>s&&s.status==='ready');
    const failed=state.slots.map((s,i)=>s&&s.status==='failed'?i:-1).filter(i=>i>=0);
    if(!anyReady&&settled&&failed.length) return `<p class="hatch-status is-failed">We couldn’t draw ${escapeHtml(state.name||'your agent')} just now. Try again in a moment.</p>${pill('Try again','retry-designs')}`;
    if(!anyReady) return `<p class="hatch-status"><i></i>Hatching your designs…${gated()?'':' click your favourite as soon as it pops out.'}</p>`;
    if(gated()) return `<p class="hatch-status is-gate">${state.codeSent?'Enter the code from your email':'Verify your email above'} to meet ${escapeHtml(state.name||'your agent')}.</p>`;
    // A picked design can be tweaked right here ("nearly there, but…") before it becomes the avatar.
    const picked=state.variant!==null&&state.slots[state.variant]&&state.slots[state.variant].status==='ready';
    return `${pill('Use this avatar','market')}${picked||settled?`<div class="ob-pair">${picked?pill('Tweak this design','edit-look',true):''}${settled?pill('Redesign','redesign',true):''}</div>`:''}`;
  }
  // ---------- Who is this? ----------
  // Prospects filled in the whole flow but we never knew who they were. The hatch is the one
  // moment they're waiting with nothing to do and already invested, so a card under the eggs
  // asks for a name and email. Since build 84 (Noah, 18 Nov 2026) it is the gate: the designs
  // hatch behind frosted glass and can't be picked until the details are in. Review/share
  // links and the team's ?unlimited=1 browsers skip the gate. The notice under the fields is
  // the Privacy Act collection notice (APP 5) — keep it in step with privacy-policy.html §2.1.
  const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // Marketing consent (Spam Act 2003, Noah, Dec 2026): an UNTICKED box under the email. The agent
  // link is sent either way; only a tick puts them in Resend's "Prototype leads" segment. The
  // session sends the exact wording and when it was ticked, and the proxy keeps that as the record.
  // Changing the wording? It is stored with each consent, so old records keep what people saw.
  const OPTIN_TEXT='Send me occasional tips and updates from Agent Hatchers. Unsubscribe anytime.';
  const optInBox=()=>`<label class="who-optin"><input type="checkbox" id="who-optin"${state.optIn?' checked':''}><span>${escapeHtml(OPTIN_TEXT)}</span></label>`;
  const firstName=()=>String(state.you||'').trim().split(/\s+/)[0]||'';
  const gated=()=>!VIEW_ONLY&&!state.contactSaved&&!unlimited();
  // Since Dec 2026 (Noah) the email is VERIFIED: "Email me a code" sends a 6-digit code through
  // the proxy (api/prototype-verify) and the designs unveil once it is typed back. The eggs keep
  // hatching underneath, so checking the inbox costs no extra waiting. If the code service itself
  // is down (not configured / Resend failing / unreachable) the prospect is let through
  // unverified rather than stranded — state.emailVerified records which it was.
  const verifyEndpoint=config.verifyEndpoint||portraitEndpoint.replace('prototype-portrait','prototype-verify');
  async function verifyCall(body){
    try{const r=await fetch(verifyEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const j=await r.json().catch(()=>({}));return {status:r.status,...j};}
    catch(e){return {status:0,ok:false,error:'network'};}
  }
  const whoErr=msg=>{const el=document.querySelector('#who-card .who-err');if(el){el.textContent=msg||'';el.hidden=!msg;}};
  function whoCard(){
    if(VIEW_ONLY)return '';
    const agent=escapeHtml(state.name||'your agent');
    if(state.contactSaved)return `<p class="who-done">${ci.check}<span>${state.emailVerified===true?'Email verified':'Thanks'}${firstName()?`, ${escapeHtml(firstName())}`:''} — we’ll send ${agent} to <b>${escapeHtml(state.email)}</b>.</span></p>`;
    const note=`<p class="who-err" role="alert" hidden></p><p class="who-note">We use your email to send you your agent. <a href="/privacy-policy.html#demo" target="_blank" rel="noopener">Privacy Policy</a></p>`;
    if(state.codeSent)return `<form class="who-card is-code" id="who-card" novalidate><p class="who-h">Enter your verification code</p><p class="who-sub">A 6-digit code has been sent to <b>${escapeHtml(state.codeSent)}</b>. Enter it below to view ${agent}.</p><div class="who-row"><input class="name-field who-code" id="who-code" maxlength="7" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9 ]*" placeholder="123456" aria-label="6-digit code"><button type="submit" class="who-btn">Verify</button></div><p class="who-links"><button type="button" class="who-link" data-who="resend">Resend code</button><span aria-hidden="true">·</span><button type="button" class="who-link" data-who="change">Use a different email</button></p>${note}</form>`;
    return `<form class="who-card" id="who-card" novalidate><p class="who-h">Verify your email address</p><p class="who-sub">We will send a verification code, and a link back to ${agent}.</p><div class="who-row"><input class="name-field" id="who-name" maxlength="60" autocomplete="name" placeholder="Your name" value="${escapeHtml(state.you)}" aria-label="Your name"><input class="name-field" id="who-email" type="email" maxlength="120" autocomplete="email" inputmode="email" placeholder="you@yourfirm.com" value="${escapeHtml(state.email)}" aria-label="Your email"><button type="submit" class="who-btn">Send code</button></div>${optInBox()}${note}</form>`;
  }
  // Since build 107 the email is its own question, straight after the style (Noah, Dec 2026):
  // the designs start drawing the moment the style is picked, and the agent is revealed once the
  // emailed code checks out. Same ids as the old card, so bindWho/sendCode work unchanged.
  function emailQuestion(){
    const agent=escapeHtml(state.name||'your agent');
    const note=`<p class="who-err" role="alert" hidden></p><p class="who-note">We use your email to send you your agent. <a href="/privacy-policy.html#demo" target="_blank" rel="noopener">Privacy Policy</a></p>`;
    if(state.contactSaved)return {ask:`${agent} is ready`,hint:'',body:`<div class="wz-form"><p class="who-done">${ci.check}<span>We’ll send ${agent} to <b>${escapeHtml(state.email)}</b>.</span></p><div class="wz-foot"><button type="button" class="wz-go" data-action="reveal">Meet ${agent}</button></div></div>`};
    if(state.codeSent)return {ask:'Enter the code we emailed you',hint:'',body:`<form class="wz-form who-q is-code" id="who-card" novalidate><input class="wz-input who-code" id="who-code" maxlength="7" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9 ]*" placeholder="123456" aria-label="6-digit code"><p class="who-links">Sent to <b>${escapeHtml(state.codeSent)}</b><span aria-hidden="true">·</span><button type="button" class="who-link" data-who="resend">Resend</button><span aria-hidden="true">·</span><button type="button" class="who-link" data-who="change">Change email</button></p>${note}<div class="wz-foot"><button type="submit" class="wz-go who-btn">Verify</button></div></form>`};
    return {ask:'What’s your email?',hint:'',body:`<form class="wz-form who-q" id="who-card" novalidate><input class="wz-input" id="who-email" type="email" maxlength="120" autocomplete="email" inputmode="email" placeholder="you@yourfirm.com" value="${escapeHtml(state.email)}" aria-label="Your email">${optInBox()}${note}<div class="wz-foot"><button type="submit" class="wz-go who-btn">Send code</button></div></form>`};
  }
  const onEmailQ=()=>state.step===2&&WQ[state.q|0]==='email';
  // Reveal: the hatch screen, with whatever has finished drawing already out of its egg.
  const hatching=new Set();
  function reveal(){
    state.step=3;if(!state.slots.length)state.slots=[null,null,null];render();
    state.slots.forEach((sl,i)=>{if(sl)return;if(hatching.has(i))crackStart('d'+i,sceneOf(i));else hatchOne(i);});
    if(state.slots.some(sl=>sl&&sl.status==='ready'))celebrate();
  }
  function nudgeWho(){const f=document.getElementById('who-card');if(!f)return;
    f.classList.remove('nudge');void f.offsetWidth;f.classList.add('nudge');
    const c=f.querySelector('#who-code');if(c){c.focus();return;}
    const n=f.querySelector('#who-name'),e=f.querySelector('#who-email');(n.value.trim()?e:n).focus();}
  function redrawWho(focus){if(onEmailQ()){render();if(focus)document.getElementById(focus)?.focus();return;}const f=document.getElementById('who-card');if(!f)return;f.outerHTML=whoCard();bindWho();if(focus)document.getElementById(focus)?.focus();}
  function contactDone(verified){
    state.contactSaved=true;state.emailVerified=verified;state.codeSent='';state.verifyTicket='';state.lastCodeFor='';
    try{if(window.ahTrack)window.ahTrack('Lead',{source:'prototype-hatch'});}catch(x){}
    if(onEmailQ()){saveSession();if(captureOn&&state.sid){clearTimeout(syncTimer);pushSession();}reveal();return;}
    const f=document.getElementById('who-card');if(f)f.outerHTML=whoCard();saveSession();
    // lift the frosted glass and hand over the pick/Use buttons
    const row=root.querySelector('.hatch-row');if(row)row.classList.remove('is-veiled');
    const sub=root.querySelector('.hatch-zone .ob-sub');if(sub)sub.textContent=`Three designs in your chosen style. Select your preferred design for ${state.name||'your agent'}.`;
    const bar=root.querySelector('.hatch-actions');if(bar){bar.innerHTML=hatchActionsBar();bind();}
    // send it now rather than on the 12s throttle — this is the one field we can't lose
    if(captureOn&&state.sid){clearTimeout(syncTimer);pushSession();}
  }
  async function sendCode(btn){
    if(btn){btn.disabled=true;btn.dataset.label=btn.textContent;btn.textContent='Sending…';}
    const r=await verifyCall({op:'send',email:state.email,you:state.you,agent:state.name});
    if(btn){btn.disabled=false;btn.textContent=btn.dataset.label;}
    if(r.ok&&r.ticket){state.codeSent=state.email;state.verifyTicket=r.ticket;state.lastCodeFor=state.email;saveSession();redrawWho('who-code');return;}
    if(r.error==='too-soon'){if(!state.codeSent&&state.verifyTicket&&state.lastCodeFor===state.email){state.codeSent=state.email;redrawWho('who-code');}whoErr(`We just sent one — check your inbox, or resend in ${r.retryIn||30}s.`);return;}
    if(r.error==='too-many'){whoErr('That’s a lot of codes for one address — try again in an hour, or use another email.');return;}
    if(r.error==='bad-email'){whoErr('We can’t send to that address — check it and try again.');const e=document.getElementById('who-email');if(e){e.setAttribute('aria-invalid','true');e.focus();}return;}
    if(r.status===429){whoErr(r.error&&typeof r.error==='string'&&r.error.length>20?r.error:'Too many tries from here today — try again later.');return;}
    // Only when the code service itself is missing or down (not deployed, not configured, our
    // mail provider failing, unreachable) is the prospect let through — unverified, and the
    // session store only marks an address verified with the server's signed proof.
    if(r.status===0||r.status===404||r.status===405||r.status>=500){contactDone(false);return;}
    whoErr('We couldn’t send a code just now — try again.');
  }
  function bindWho(){
    const f=document.getElementById('who-card');if(!f)return;
    const code=f.querySelector('#who-code');
    if(code){
      let checking=false;
      const check=async()=>{if(checking)return;const v=code.value.replace(/\D/g,'');if(v.length!==6){code.setAttribute('aria-invalid','true');whoErr('The code is 6 digits.');code.focus();return;}
        const btn=f.querySelector('.who-btn');btn.disabled=true;btn.textContent='Checking…';checking=true;
        const r=await verifyCall({op:'check',email:state.codeSent,code:v,ticket:state.verifyTicket});
        checking=false;btn.disabled=false;btn.textContent='Verify';
        if(r.ok){state.emailProof=r.proof||'';contactDone(true);return;}
        code.setAttribute('aria-invalid','true');code.select();
        whoErr(r.error==='expired'?'That code has expired — resend a new one.':r.error==='too-many-tries'?'Too many tries — resend a new code.':r.status===0||r.status>=500?'We couldn’t check that just now — try again.':`That code doesn’t match${r.triesLeft!=null?` — ${r.triesLeft} ${r.triesLeft===1?'try':'tries'} left`:''}.`);};
      code.oninput=()=>{code.removeAttribute('aria-invalid');whoErr('');if(code.value.replace(/\D/g,'').length===6)check();};
      f.onsubmit=ev=>{ev.preventDefault();check();};
      f.querySelector('[data-who="resend"]').onclick=ev=>sendCode(ev.currentTarget);
      f.querySelector('[data-who="change"]').onclick=()=>{state.codeSent='';redrawWho('who-email');};
      return;
    }
    const n=f.querySelector('#who-name'),e=f.querySelector('#who-email'),o=f.querySelector('#who-optin');
    if(o)o.onchange=()=>{state.optIn=o.checked;state.optInAt=o.checked?new Date().toISOString():'';saveSession();};
    if(n)n.oninput=()=>{state.you=n.value;};e.oninput=()=>{state.email=e.value;e.removeAttribute('aria-invalid');whoErr('');};
    if(n)n.addEventListener('input',()=>n.removeAttribute('aria-invalid'));
    f.onsubmit=ev=>{ev.preventDefault();const email=e.value.trim();
      if(n&&!n.value.trim()){n.setAttribute('aria-invalid','true');n.focus();return;}
      if(!EMAIL_RE.test(email)){e.setAttribute('aria-invalid','true');e.focus();return;}
      if(n)state.you=n.value.trim();state.email=email;
      // same address already has a live code from a moment ago → straight to the code box
      if(state.verifyTicket&&state.lastCodeFor===email){state.codeSent=email;redrawWho('who-code');return;}
      sendCode(f.querySelector('.who-btn'));};
  }
  // Since build 101 the hatch screen sits in the same card as the questions: back button, a full
  // progress bar, and Hatchy's speech bubble carrying the title and the line under it.
  function hatchScreen(){return `<section class="ob-screen wz hatch-zone"><div class="wz-card hatch-card"><div class="wz-top"><button type="button" class="wz-back" data-action="back" aria-label="Back">${L('back')}</button><div class="wz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><i style="width:100%"></i></div><span class="wz-count">Last step</span></div><div class="wz-ask"><img class="wz-av" src="/hatchy-pop.webp" alt=""><div class="wz-bubble"><h1 class="wz-q">Hatching ${escapeHtml(state.name||'your agent')}…</h1><p class="wz-hint ob-sub">Three designs in your chosen style. ${gated()?`Verify your email address below to view them.`:`Select your preferred design for ${escapeHtml(state.name||'your agent')}.`}</p></div></div><div class="ob-body"><div class="hatch-row${gated()?' is-veiled':''}" aria-live="polite">${[0,1,2].map(eggScene).join('')}</div>${whoCard()}</div><div class="ob-actions hatch-actions">${hatchActionsBar()}</div></div></section>`;}
  function initials(str){return String(str||'AH').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();}
  const marketLoader='<div class="hatch-loader"><img class="loader-egg" src="/egg-closed.webp" alt=""><span class="loader-txt">Hatching…</span></div>';
  // Review/share of a session that never reached the dashboard: its team portraits were never
  // generated. A still egg says so honestly — the stock Hatchy art looked like a different robot.
  const marketUnhatched='<div class="hatch-loader is-still"><img class="loader-egg" src="/egg-closed.webp" alt=""><span class="loader-txt">Not hatched</span></div>';
  // Agents whose portrait couldn't be drawn this hatch: their card settles on the agent's own
  // stock picture. Without this a re-render brought the "Hatching…" egg back for good, because
  // the drawing had already finished (22 Nov).
  const marketFailed=new Set();
  function willGenerate(agent){if(VIEW_ONLY||marketFailed.has(agent.id))return false;   // review mode shows what was stored, no egg loaders
    return (usePortraits&&config.marketPortraits!==false&&state.variant!==null)||!!(config.bakedMarket&&config.bakedMarket[agent.id]);}
  // ===== Dashboard (step 4) — a mimic of the live dashboard (Hermes-Dashboard, v4 look) =====
  // Black Grok-style frame: a top bar with the workspace switcher and Create, a left sidebar
  // with the sections (client/src/components/Nav/sectionNav.ts — same names, order and icons),
  // and pills instead of bordered boxes. Each view names the page it copies. The icons are
  // lucide's, the set the dashboard draws with.
  const LU={
    home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    chatPlus:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v6"/><path d="M9 10h6"/>',
    chats:'<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    news:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    chart:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    sliders:'<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
    store:'<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    fold:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
    unfold:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',
    search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
    plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    upDown:'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    up:'<path d="m18 15-6-6-6 6"/>',
    right:'<path d="m9 18 6-6-6-6"/>',
    grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    kanban:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 7v7"/><path d="M12 7v4"/><path d="M16 7v9"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    filter:'<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
    star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    calClock:'<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
    brain:'<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
    cog:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    pen:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
    clip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
    send:'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    checkCircle:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    cpu:'<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 11.995 2z"/>',
    key:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    server:'<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
    ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    hash:'<path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="m16 3-2 18"/>',
    coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    cal:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    redo:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
  };
  Object.assign(LU,{
    squarePen:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
    team:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    tick:'<path d="M20 6 9 17l-5-5"/>'
  });
  const L=(name,cls)=>`<svg class="lu${cls?' '+cls:''}" viewBox="0 0 24 24" aria-hidden="true">${LU[name]}</svg>`;
  // Sidebar sections, in the dashboard's order (Nav/sectionNav.ts): the everyday pages first
  // (Home, Team), then the roster and how it is doing, with Feed last because nothing feeds it
  // yet ("Soon"). Chats has no row of its own on desktop: New chat at the top of the rail goes
  // to the same page. Config moved into Settings, reached from Apps and the account row at the
  // rail's foot. The dashboard labels the second group "Admin"; a prospect is not one, so here
  // it is only set apart by the rail's short rule.
  const DX_SECTIONS=[
    {k:'home',label:'Home',icon:'home',everyday:true},
    {k:'team',label:'Team',icon:'team',everyday:true,desktopOnly:true},
    {k:'profiles',label:'Agents',icon:'bot'},
    {k:'analytics',label:'Analytics',icon:'chart'},
    {k:'market',label:'Marketplace',icon:'store'},
    {k:'merch',label:'Merch',icon:'shirt'},
    {k:'feed',label:'Feed',icon:'news',soon:true}
  ];
  const DX_CHATS={k:'chats',label:'Chats',icon:'chat'};
  const DX_PAGE_LABEL={chats:'Chats',config:'Settings'};
  // The rail starts folded to its 72px labelled frame on every page, as V4Sidebar does; a
  // toggle is remembered per kind (beside the chat list, and everywhere else).
  const foldKind=()=>(state.tab==='chats'||state.tab==='home')?'chats':'other';
  function sideFolded(){const f=state.sideFold||{};const k=foldKind();return k in f?!!f[k]:true;}
  const yourAvatar=()=>state.selectedImage||fallbackAv();
  const firstInitial=()=>(co().trim()[0]||'A').toUpperCase();
  function dxSidebar(){
    const folded=sideFolded();
    const item=s=>{const locked=LOCKED_TABS[s.k];const on=state.tab===s.k;
      return `<button type="button" class="dx-nav-item${on?' on':''}${locked?' is-locked':''}" data-tab="${s.k}"${on?' aria-current="page"':''}${s.soon?` aria-label="${s.label} (coming soon)"`:''}>${L(locked?'lock':s.icon)}<span class="dx-nav-label">${s.label}</span>${s.soon?'<span class="dx-soon">Soon</span>':''}${locked&&state.lockNote===s.k?`<i class="dx-lock-note">${escapeHtml(locked)}</i>`:''}</button>`;};
    const onChat=state.tab==='chats';
    const fold=`<button type="button" class="dx-fold" data-dx-fold aria-label="${folded?'Expand sidebar':'Collapse sidebar'}" title="${folded?'Expand sidebar':'Collapse sidebar'}" aria-expanded="${!folded}">${L(folded?'unfold':'fold')}</button>`;
    // New chat is the rail's one filled control; Search is secondary (a small icon on the rail).
    const newChat=`<button type="button" class="dx-nav-item dx-newchat${onChat?' on':''}" data-dx-newchat${onChat?' aria-current="page"':''}>${L('squarePen')}<span class="dx-nav-label">New chat</span></button>`;
    const search=folded
      ?`<button type="button" class="dx-fold" aria-label="Search" title="Search (⌘K)" data-noop="1">${L('search')}</button>`
      :`<button type="button" class="dx-nav-item dx-search-row" data-noop="1">${L('search')}<span class="dx-nav-label">Search</span><kbd>⌘K</kbd></button>`;
    const everyday=DX_SECTIONS.filter(s=>s.everyday),rest=DX_SECTIONS.filter(s=>!s.everyday);
    const onSet=state.tab==='config';
    return `<aside class="dx-side${folded?' is-folded':''}">
      <div class="dx-side-top">
        <div class="dx-rail-tools">${fold}${newChat}${search}${folded?'<span class="dx-rail-sep"></span>':''}</div>
        <nav class="dx-nav" aria-label="Sections">${everyday.map(item).join('')}<span class="dx-rail-sep"></span>${rest.map(item).join('')}</nav>
      </div>
      <div class="dx-side-foot">
        ${folded?'<span class="dx-rail-sep"></span>':''}
        <button type="button" class="dx-connect${folded?' dx-nav-item':''}${onSet?' on':''}" data-tab="config"${folded?' title="Connect apps"':''}>${folded?`${L('plug')}<span class="dx-nav-label">Apps</span>`:`<span>Connect apps</span><span class="dx-appdots">${mcpIcon('Gmail')}${mcpIcon('Google Calendar')}${mcpIcon('Google Drive')}</span>`}</button>
        <button type="button" class="dx-acct" data-tab="config" aria-label="Account: ${escapeHtml(co())}"${folded?` title="${escapeHtml(co())}"`:''}><span class="dx-me">${escapeHtml(firstInitial())}</span><span class="dx-acct-txt"><b>${escapeHtml(co())}</b><i><u></u>${escapeHtml(state.name||'Your agent')} · Running</i></span></button>
      </div>
    </aside>`;
  }
  // The phone bar keeps Chats (there is no rail to hold New chat) and leaves Team to the desktop.
  function dxTabbar(){
    const tabs=[DX_SECTIONS[0],DX_CHATS,...DX_SECTIONS.slice(1).filter(s=>!s.desktopOnly)];
    return `<nav class="dx-tabbar" aria-label="Sections">${tabs.map(s=>{const locked=LOCKED_TABS[s.k];return `<button type="button" class="dx-tab${state.tab===s.k?' on':''}${locked?' is-locked':''}" data-tab="${s.k}"${state.tab===s.k?' aria-current="page"':''}>${L(locked?'lock':s.icon)}<span>${s.label}</span>${locked&&state.lockNote===s.k?`<i class="dx-lock-note is-up">${escapeHtml(locked)}</i>`:''}</button>`;}).join('')}</nav>`;
  }
  // ---- Agents (/agents, components/Agents/Marketplace.tsx gallery) ----
  // Picture-forward cards: a square portrait with the status riding its bottom edge, the name
  // with the gateway dot (and a star on the default agent), then tag chips. Grouped by status:
  // the hatched agent and the two already switched on are Active; the rest of the researched
  // team waits under Upcoming.
  const RUNNING=['documents','sales'];
  const runningAgents=()=>RUNNING.map(agentById).filter(Boolean);
  const STATUS_LOOK={active:{label:'Active',icon:'zap'},upcoming:{label:'Upcoming',icon:'calClock'}};
  const sessionsOf=id=>8+[...String(id)].reduce((n,c)=>n+c.charCodeAt(0),0)%17;
  function cardPicture(id,inner,status,cls){
    const s=STATUS_LOOK[status];
    return `<div class="dx-pic"><div class="dx-thumb ${cls||''}" data-thumb="${id}">${inner}</div>${s?`<div class="dx-status is-${status}">${L(s.icon)}<span>${s.label}</span></div>`:''}</div>`;
  }
  const teamChip=team=>`<span class="dx-chip is-team">${L('users')}${escapeHtml(team)}</span>`;
  function agentCard(agent,status){const gen=state.marketImages[agent.id];const loading=!gen&&willGenerate(agent);const unhatched=!gen&&VIEW_ONLY;const inner=gen?`<img src="${escapeHtml(gen)}" alt="${escapeHtml(agent.name)}">`:(loading?marketLoader:unhatched?marketUnhatched:`<img src="${agent.portrait}" alt="${escapeHtml(agent.name)}" loading="lazy">`);const live=status==='active';return `<article class="dx-card" data-agent="${agent.id}" data-search="${escapeHtml((agent.name+' '+agent.team).toLowerCase())}" tabindex="0" role="button" aria-label="Open ${escapeHtml(agent.name)}">${cardPicture(agent.id,inner,status,`${gen?'is-generated':''} ${loading||unhatched?'is-loading':''}`)}<div class="dx-card-meta"><div class="dx-card-name"><h3>${agent.name}</h3><i class="dx-gw${live?' on':''}"></i></div><div class="dx-chips">${teamChip(agent.team)}${live?`<span class="dx-chip">${sessionsOf(agent.id)} sessions</span>`:''}</div></div></article>`;}
  function hatchedCard(){const img=state.marketImages._hero||state.selectedImage;const vis=img?`<img src="${escapeHtml(img)}" alt="${escapeHtml(state.name)}">`:`<div class="thumb-bot">${bot('v'+(state.variant||0))}</div>`;return `<article class="dx-card is-yours is-new" tabindex="0" role="button" aria-label="Change ${escapeHtml(state.name||'your agent')}’s look"><span class="dx-new">New</span>${cardPicture('__you',vis,'active',state.selectedImage?'is-generated':'')}<div class="dx-card-meta"><div class="dx-card-name"><h3>${escapeHtml(state.name||'Your agent')}</h3><i class="dx-gw on"></i>${L('star','dx-star')}</div></div></article>`;}
  function profilesBoard(){
    const running=runningAgents();
    const rec=topAgents().filter(a=>!RUNNING.includes(a.id));
    const group=(status,cards,n)=>`<section class="dx-group is-${status}"><div class="dx-group-h"><h2>${STATUS_LOOK[status].label}</h2><span class="dx-count">${n}</span></div><div class="dx-grid">${cards}</div></section>`;
    return `<div class="dx-page">
      <div class="dx-toolbar">
        <div class="dx-tools">
          <div class="dx-seg" role="tablist" aria-label="View"><button type="button" class="on" role="tab" aria-selected="true">${L('grid')}<span>Gallery</span></button><button type="button" class="is-kanban" role="tab" aria-selected="false" data-noop="1">${L('kanban')}<span>Kanban</span></button><button type="button" role="tab" aria-selected="false" data-noop="1">${L('users')}<span>Office</span></button></div>
          <button type="button" class="dx-drop" data-noop="1">${L('filter')}<span>Status: All</span>${L('down')}</button>
          <button type="button" class="dx-drop" data-noop="1"><span>Team: All</span>${L('down')}</button>
          <button type="button" class="dx-drop" data-noop="1"><span>Manager: All</span>${L('down')}</button>
          <button type="button" class="dx-drop" data-noop="1"><span>Group by: Status</span>${L('down')}</button>
        </div>
        <label class="dx-search">${L('search')}<input id="market-search" placeholder="Search agents..." autocomplete="off" aria-label="Search agents"></label>
      </div>
      <div class="dx-board" id="board">
        ${group('active',hatchedCard()+liveProfiles().map(profileCard).join('')+running.map(a=>agentCard(a,'active')).join(''),1+running.length+liveProfiles().length)}
        ${rec.length?group('upcoming',rec.map(a=>agentCard(a,'upcoming')).join(''),rec.length):''}
        <div class="dx-empty" id="board-empty" hidden>No agents match your search.</div>
      </div>
    </div>`;
  }
  // ---- Chats (/c/…, Nav.tsx chat column + AgentPicker + TeammateChatHeader) ----
  // The chat sidebar mirrors the Agents board: the hatched agent first, then the team (same
  // names, same generated avatars). "Other agents" is workspace flavour in the hatched look.
  function chatProfiles(){
    const you={name:state.name||'Your agent',img:yourAvatar(),title:'Your agent',does:'Runs your team and answers you.'};
    const team=[...runningAgents(),...topAgents().filter(a=>!RUNNING.includes(a.id))].map(a=>({name:a.name,img:state.marketImages[a.id]||a.portrait,title:a.team,does:a.summary}));
    const live=!VIEW_ONLY&&usePortraits&&config.marketPortraits!==false&&state.variant!==null;
    const other=EXTRA_PROFILES.map(p=>{const gen=state.marketImages[p.id];return {id:p.id,name:p.name,img:gen||(live?'/egg-closed.webp':(state.selectedImage||p.portrait)),egg:!gen&&live,title:'Agent',does:''};});
    const mine=state.profiles.filter(p=>p.status==='complete').map(p=>({name:p.name,img:p.img,title:p.profile?.team||'Agent',does:p.desc||''}));
    const your=[you,...mine,...team];
    return {your,other,all:[...your,...other]};
  }
  // The prospect's FIRST message in a chat gets a real answer (their sales free taste);
  // every later message meets the paywall.
  async function fetchChatReply(question,agentName,history,turn){
    if(SHARE_TOKEN)return `This is a preview of ${agentName||'your agent'} — chat comes alive once we hatch it for real. Ask Agent Hatchers and we'll set it up.`;
    if(REVIEW_SID)return 'This is a saved session in review — chat is switched off here.';
    const roster=liveCatalog().map(a=>({name:a.name,summary:a.summary,mcps:a.mcps}));
    for(let attempt=0;attempt<2;attempt++){
      if(attempt) await sleep(700);
      try{
        const res=await fetch(chatEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,agent:agentName,company:co(),business:state.biz,roster,history:history||[],turn:turn||1})});
        const body=await res.json().catch(()=>({}));
        if(res.ok&&body&&body.reply)return String(body.reply);
        if(res.status===400)break;
      }catch(e){/* retry then fall back */}
    }
    return fallbackReply(question,agentName);
  }
  // Only used when the chat server can't be reached. Small talk and "how do you work" get a
  // plain assistant answer; anything else gets a short, honest reply using THIS business's
  // researched team (never the stock catalogue's tools, which may not fit the business).
  function fallbackReply(question,agentName){
    const text=question.toLowerCase();
    if(/^(hi|hey|hello|yo|g'?day|sup|thanks|thank you|cheers|ok|okay)\b|\b(how (do|does|did) (you|u|this|it) work|who are (you|u)|what are (you|u)|what (can|do) (you|u) do|what is this|how does this work)\b/.test(text))
      return `Hi! I'm ${agentName||state.name||'your agent'}, ${co()}'s AI agent. You message me like you would a colleague — here, in Slack or by email — and I get the work done through the tools you connect, like your inbox, calendar and business apps. I check with you before anything important goes out, and hand jobs to the rest of the team when they're in their lane. What would you like a hand with?`;
    const team=liveCatalog().filter(Boolean);
    const scored=team.map(a=>({a,s:(a.keywords||[]).reduce((n,k)=>n+(text.includes(k)?1:0),0)})).sort((x,y)=>y.s-x.s);
    const pick=(scored.find(x=>x.s>0)||{}).a;
    return `Happy to help with that. Once I'm connected to ${co()}'s inbox and apps I'd pull up the details, sort it out and check the result with you before anything goes out${pick?` — and I'd bring in ${pick.name}, since that's right in their lane`:''}. Tell me a bit more about what you need and I'll walk you through how I'd handle it.`;
  }
  // The ideas under an empty chat (the dashboard's chat-ideas cards; Settings → Chat ideas is gone).
  const CHAT_IDEAS=['Summarise my inbox','Draft replies to customer emails','Chase unpaid invoices','Send me a morning briefing','Plan my day'];
  function chatsView(){
    const {your,other,all}=chatProfiles();
    const active=Math.min(state.chatActive??0,all.length-1);const cur=all[active];const activeName=cur.name;
    const avOf=(p,cls)=>`<img class="${cls||''}${p.egg?' egg':''}" src="${escapeHtml(p.img)}" alt="" ${p.id?`data-xav="${p.id}"`:''}>`;
    const extra=(state.chatExtra[active]||[]).concat(state.chatTyping[active]?[['typing','']]:[]);
    const firstAsk=(state.chatExtra[active]||[]).find(m=>m[0]==='me');
    const row=(p,i)=>`<div class="dx-pick-row${i===active?' on':''}" role="option" aria-selected="${i===active}" tabindex="0" data-chat="${i}"><span class="dx-pick-av">${avOf(p)}</span><span class="dx-pick-name">${escapeHtml(p.name)}</span><i class="dx-gw${i<your.length?' on':''}"></i></div>`;
    const picker=state.pickerOpen?`<div class="dx-pick-menu" role="listbox" aria-label="Agents"><label class="dx-search dx-pick-search">${L('search')}<input id="dx-pick-q" placeholder="Search agents…" autocomplete="off" aria-label="Search agents"><span class="dx-pick-n">${all.length}/${all.length}</span></label><div class="dx-pick-list"><div class="dx-pick-sec">Your team</div>${your.map((p,i)=>row(p,i)).join('')}<div class="dx-pick-sec">Other agents</div>${other.map((p,i)=>row(p,your.length+i)).join('')}</div></div>`:'';
    const renderMsg=([who,t])=>{
      if(who==='pay')return `<div class="dx-msg them"><div class="dx-ai-h">${avOf(cur,'dx-ai-av')}<span>${escapeHtml(activeName)}</span></div><div class="dx-paywall"><span class="dx-paywall-ic">${ci.key}</span><span>${escapeHtml(t)}</span><button class="dx-pill is-white" data-noop="1">Unlock ${escapeHtml(activeName)}</button></div></div>`;
      if(who==='typing')return `<div class="dx-msg them"><div class="dx-ai-h">${avOf(cur,'dx-ai-av')}<span>${escapeHtml(activeName)}</span></div><div class="dx-typing"><i></i><i></i><i></i></div></div>`;
      if(who==='them'){
        const mentioned=liveCatalog().filter(a=>t.includes(a.name));
        const chips=mentioned.length?`<div class="dx-recs">${mentioned.map(a=>`<button class="dx-rec" data-agent="${a.id}"><img src="${escapeHtml(state.marketImages[a.id]||a.portrait)}" alt="">${a.name}</button>`).join('')}</div>`:'';
        return `<div class="dx-msg them"><div class="dx-ai-h">${avOf(cur,'dx-ai-av')}<span>${escapeHtml(activeName)}</span></div><div class="dx-ai-text">${escapeHtml(t).replace(/\n/g,'<br>')}</div>${chips}</div>`;
      }
      return `<div class="dx-msg me"><div class="dx-bubble">${escapeHtml(t)}</div></div>`;
    };
    const composer=`<div class="dx-composer"><button type="button" class="dx-comp-ic" data-noop="1" aria-label="Attach files">${L('clip')}</button><input id="chat-box" placeholder="Message ${escapeHtml(activeName)}" autocomplete="off" aria-label="Message ${escapeHtml(activeName)}"><button type="button" class="dx-comp-ic" data-mic="chat-box" aria-label="Dictate">${L('mic')}</button><button type="button" class="dx-send" data-action="chat-send" aria-label="Send">${L('send')}</button></div>`;
    return `<div class="dx-chats">
      <aside class="dx-chatcol">
        <div class="dx-chatcol-h">
          <div class="dx-pick"><button type="button" class="dx-pick-btn" data-dx-picker aria-haspopup="listbox" aria-expanded="${!!state.pickerOpen}"><span class="dx-pick-av">${avOf(cur)}</span><span class="dx-pick-name">${escapeHtml(activeName)}</span>${L(state.pickerOpen?'up':'down')}</button>${picker}</div>
          <button type="button" class="dx-circle" data-noop="1" aria-label="Agent settings">${L('cog')}</button><button type="button" class="dx-circle" data-noop="1" aria-label="Filter chats">${L('sliders')}</button><button type="button" class="dx-circle" data-dx-newchat aria-label="New chat">${L('pen')}</button>
        </div>
        <label class="dx-search">${L('search')}<input placeholder="Search messages" aria-label="Search messages"></label>
        ${firstAsk?`<div class="dx-hist"><div class="dx-hist-h"><span>Today</span><span>1</span></div><div class="dx-hist-item on">${L('checkCircle')}<span>${escapeHtml(firstAsk[1])}</span></div></div>`:''}
      </aside>
      <section class="dx-chat">
        <header class="dx-chat-h"><span class="dx-chat-h-av">${avOf(cur)}</span><div class="dx-chat-h-txt"><b>${escapeHtml(activeName)}${cur.title?` · ${escapeHtml(cur.title)}`:''}</b>${cur.does?`<span>${escapeHtml(cur.does)}</span>`:''}</div><span class="dx-atdesk"><i></i>At desk</span></header>
        ${extra.length?`<div class="dx-thread" id="chat-thread"><div class="dx-thread-in">${extra.map(renderMsg).join('')}</div></div><div class="dx-chat-foot">${composer}</div>`
          :`<div class="dx-chat-empty"><span class="dx-chat-face">${avOf(cur)}</span><div class="dx-chat-name">${escapeHtml(activeName)}</div>${composer}<div class="dx-ideas"><div class="dx-ideas-h">${L('bulb')}Ideas</div><div class="dx-ideas-row">${CHAT_IDEAS.map(t=>`<button type="button" class="dx-idea" data-idea="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}</div></div></div>`}
      </section>
    </div>`;
  }
  // ---- Home (/, HomePage.tsx + home.css) — the v5 Home ----
  // One centred column of thin cards: the greeting and what happened overnight, the ask box
  // with three starter chips, "Get <agent> working for you", four counts, Needs you beside the
  // week's conversations, the briefing (Overnight / Today), then recent chats and recurring jobs.
  // On phones the agent's chip sits in the header; on desktop the account row holds its status.
  const BRIEF={
    documents:['drafted 2 proposals from your templates','tidies today’s paperwork',['Approve the new client proposal?']],
    sales:['followed up 4 leads, booked 1 call','follows up the new enquiries',['Send the quote to your newest lead?']],
    marketing:['drafted 3 social posts','posts once you approve',['Approve 3 Instagram posts']],
    support:['answered 6 customer questions','watches the inbox and chat',['Send the refund reply?']],
    invoices:['chased 3 overdue invoices','matches this week’s payments',['Approve 4 bills to pay']],
    operations:['confirmed tomorrow’s 3 jobs','keeps today’s jobs on schedule',['Confirm Friday’s roster?']],
    website:['refreshed your opening hours','checks the site for broken links',['Publish the updated services page?']],
    inventory:['flagged 2 items running low','drafts this week’s reorder',['Approve the reorder?']],
    logistics:['tracked 5 deliveries, 1 delayed','chases the delayed delivery',['Book tomorrow’s courier?']],
    returns:['processed 2 returns','restocks returned items',['Approve 1 refund?']]
  };
  const JOBS=[['Check email','Daily, 7:00 am'],['Catch up on overnight Slack','Daily, 7:05 am'],['Check today’s calendar','Daily, 7:10 am'],['Plan today’s to-dos','Daily, 7:15 am'],['Suggest the top project and tasks','Daily, 7:20 am']];
  const clockAgo=h=>new Date(Date.now()-h*3600e3).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
  const HOME_CHIPS=[['Summarise my inbox','Summarise my inbox and tell me what needs a reply today'],['Follow up quotes','Follow up the quotes that have not had an answer'],['Plan my week','Plan my week from my calendar and open jobs']];
  const HOME_WEEK=[4,6,5,7,8,5,7];   // sample conversations per day, today last
  function homeView(){
    const name=state.name||'Your agent';const nm=escapeHtml(name);
    const team=[...runningAgents(),...topAgents().filter(a=>!RUNNING.includes(a.id))];
    const lineFor=a=>BRIEF[a.base||a.id]||BRIEF.operations;
    const face=a=>`<img class="dx-h5-av" src="${escapeHtml(state.marketImages[a.id]||a.portrait)}" alt="">`;
    const chatIndex=a=>1+state.profiles.filter(p=>p.status==='complete').length+team.indexOf(a);
    const done=team.slice(0,4),doing=team.slice(1,4),needs=team.slice(2,4);
    const hour=new Date().getHours();const hello=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
    const convos=HOME_WEEK.reduce((n,v)=>n+v,0);
    const stat=(label,value,detail)=>`<div class="dx-h5-cell"><span class="dx-h5-lab">${label}</span><b>${value}</b><span class="dx-h5-det">${detail}</span></div>`;
    const step=(n,title,line,btn,attr,isDone)=>`<li class="${isDone?'done':''}"><span class="dx-h5-tick">${isDone?L('tick'):n}</span><div><b>${title}</b><span>${line}</span></div>${btn?`<button type="button" class="dx-btn is-sm" ${attr}>${btn}</button>`:''}</li>`;
    const days=HOME_WEEK.map((_,i)=>new Date(Date.now()-(HOME_WEEK.length-1-i)*864e5).toLocaleDateString(undefined,{weekday:'short'}));
    const top=Math.max(...HOME_WEEK);
    const chart=`<svg viewBox="0 0 420 190" role="img" aria-label="Conversations per day, last 7 days">${HOME_WEEK.map((v,i)=>{const h=Math.round(v/top*130);const x=24+i*56;return `<rect class="${i===HOME_WEEK.length-1?'now':''}" x="${x}" y="${150-h}" width="32" height="${h}" rx="4"/><text x="${x+16}" y="174" text-anchor="middle">${days[i]}</text>`;}).join('')}</svg>`;
    const briefDone=done.map((a,i)=>`<li><span class="dx-h5-dot ok">${L('tick')}</span><p><b>${escapeHtml(a.name)}</b> ${lineFor(a)[0]}</p><time>${clockAgo([1,5,7,10][i])}</time></li>`).join('');
    const briefNow=doing.map((a,i)=>`<li><span class="dx-h5-dot${i===0?' run':''}">${L('clock')}</span><p><b>${escapeHtml(a.name)}</b> ${lineFor(a)[1]}</p><span class="dx-badge${i===0?' is-accent':''}">${L('clock')}${i===0?'Running':'Ready'}</span></li>`).join('');
    const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
    return `<div class="dx-home5"><div class="dx-h5">
      <header class="dx-h5-top"><div><h1>${hello}</h1><p>${nm} finished ${done.length} ${done.length===1?'job':'jobs'} overnight. ${needs.length} ${needs.length===1?'thing is':'things are'} waiting for you.</p></div>
        <div class="dx-h5-chip"><img src="${escapeHtml(yourAvatar())}" alt=""><span><b>${nm}</b><i><u></u>Running</i></span></div></header>
      <div class="dx-ask"><input id="home-ask" placeholder="Ask ${nm} to do something…" autocomplete="off" aria-label="Message ${nm}">
        <div class="dx-ask-foot"><div class="dx-h5-chips">${HOME_CHIPS.map(([t,full])=>`<button type="button" class="dx-h5-chipbtn" title="${escapeHtml(full)}" data-idea="${escapeHtml(full)}" data-idea-agent="0">${t}</button>`).join('')}</div><button type="button" class="dx-send is-on" data-dx-home-send aria-label="Send">${L('send')}</button></div></div>
      <section class="dx-card5 dx-gs" aria-label="Getting started"><div class="dx-gs-h"><h2>Get ${nm} working for you</h2><span class="dx-gs-bar"><i></i></span><span>2 of 4 done</span></div>
        <ol>${step(1,'About you',`Tell ${nm} about your business`,'','',true)}${step(2,'Apps','Apps connected','','',true)}${step(3,'First job',`Give ${nm} a job`,'Try one','data-dx-ask',false)}${step(4,'Team',`Invite the people who work with ${nm}`,'Invite','data-tab="team"',false)}</ol></section>
      <section class="dx-card5 dx-h5-strip" aria-label="Activity summary">${stat('Conversations',convos,'7 days')}${stat('Messages',convos*7+24,'7 days')}${stat('Done overnight',done.length,'last 24 h')}${stat('Recurring jobs',JOBS.length,'on')}</section>
      <div class="dx-h5-two">
        <section class="dx-card5" aria-label="Needs you"><div class="dx-card5-h"><h2>Needs you</h2><span>${needs.length} waiting</span></div>
          ${needs.length?`<ul class="dx-h5-lst">${needs.map((a,i)=>`<li>${face(a)}<div class="t"><p><b>${escapeHtml(a.name)}</b> ${escapeHtml(lineFor(a)[2][0])}</p><span>Waiting for your review</span></div><button type="button" class="dx-btn is-sm${i===0?' is-primary':''}" data-chat="${chatIndex(a)}" data-tab="chats" aria-label="Review ${escapeHtml(a.name)}">Review</button></li>`).join('')}</ul>`:'<div class="dx-h5-empty">Nothing waiting on you.</div>'}</section>
        <section class="dx-card5 dx-h5-chart" aria-label="Conversations"><div class="dx-card5-h"><h2>Conversations</h2><span class="dx-h5-seg"><button type="button" class="on" data-noop="1">7 days</button><button type="button" data-noop="1">30 days</button></span></div>${chart}</section>
      </div>
      <section class="dx-card5" aria-label="Briefing"><div class="dx-card5-h"><h2>Briefing</h2><span>Updated ${new Date().toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})}</span></div>
        <div class="dx-h5-brief"><section aria-label="Overnight"><h3>Overnight</h3><ul class="dx-h5-lst">${briefDone||'<li><p>Nothing finished overnight.</p></li>'}</ul></section><section aria-label="Today"><h3>Today</h3><ul class="dx-h5-lst">${briefNow||'<li><p>Nothing in progress right now.</p></li>'}</ul></section></div></section>
      <div class="dx-h5-two is-even">
        <section class="dx-card5" aria-label="Recent chats"><div class="dx-card5-h"><h2>Recent chats</h2><button type="button" class="dx-btn is-sm is-ghost" data-dx-newchat>All chats</button></div>
          <ul class="dx-h5-lst">${team.slice(0,3).map((a,i)=>`<li class="is-link" role="button" tabindex="0" data-chat="${chatIndex(a)}" data-tab="chats">${face(a)}<p>${escapeHtml(cap(lineFor(a)[0]))}</p><time>${i===0?clockAgo(1):i===1?'Yesterday':new Date(Date.now()-3*864e5).toLocaleDateString(undefined,{weekday:'short'})}</time></li>`).join('')}</ul></section>
        <section class="dx-card5" aria-label="Recurring jobs"><div class="dx-card5-h"><h2>Recurring jobs</h2><button type="button" class="dx-btn is-sm is-ghost" data-noop="1">${L('plus')}Add job</button></div>
          <ul class="dx-h5-lst">${JOBS.slice(0,3).map(([j,w])=>`<li><span class="dx-h5-dot">${L('clock')}</span><div class="t"><p>${j}</p><span>${w} · Home</span></div></li>`).join('')}</ul></section>
      </div>
    </div></div>`;
  }
  // ---- Team (/team, TeamPage) — who is on this agent, and the owner's invite ----
  function teamView(){
    const nm=escapeHtml(state.name||'your agent');
    return `<div class="dx-team"><header class="dx-team-h"><div><h1>Team</h1><p>Everyone here chats with the same agent and sees the same work.</p></div>
        <div class="dx-team-r"><span class="dx-gs-bar is-seats"><i></i></span><span>1 of 10 people</span><button type="button" class="dx-btn is-primary" data-noop="1">${L('plus')}Invite</button></div></header>
      <ul class="dx-card5 dx-team-lst"><li><span class="dx-team-av">${escapeHtml(firstInitial())}</span><div class="t"><b>${escapeHtml(co())}</b><span>You · chats with ${nm}</span></div><span class="dx-role">Owner</span></li></ul>
      <p class="dx-team-note">Invite the people you work with. Each gets their own chats with ${nm}, and you choose what they can change.</p>
    </div>`;
  }
  // ---- Feed (/feed) — customers see "Coming soon" until real items flow ----
  function feedView(){
    return `<div class="dx-soonpage"><span class="dx-soon-ic">${L('news')}</span><h1>Feed</h1><span class="dx-soon-pill">Coming soon</span><p>Everything ${escapeHtml(state.name||'your agent')} did and anything waiting on your OK, in one place.</p></div>`;
  }
  // ---- Analytics (/analytics, AnalyticsPage.tsx) ----
  function areaChart(pts,ymax){const w=300,h=170,l=30,b=18,t=8;const max=ymax||Math.max(...pts)*1.15;const n=pts.length;const X=i=>l+(i/(n-1))*(w-l-6);const Y=v=>t+(h-b-t)*(1-v/(max||1));const line=pts.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');const area=`${line} L${X(n-1).toFixed(1)} ${h-b} L${X(0).toFixed(1)} ${h-b} Z`;const ticks=[0,.25,.5,.75,1].map(f=>({y:Y(max*f),v:max*f}));const fmt=v=>v>=100?Math.round(v):v>=10?v.toFixed(0):v.toFixed(1);return `<svg class="dx-area" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="dxg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b82f6" stop-opacity=".35"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/></linearGradient></defs>${ticks.map(k=>`<line class="dx-gridline" x1="${l}" x2="${w-6}" y1="${k.y.toFixed(1)}" y2="${k.y.toFixed(1)}"/><text class="dx-ylab" x="${l-6}" y="${(k.y+3).toFixed(1)}">${fmt(k.v)}</text>`).join('')}<path d="${area}" fill="url(#dxg)"/><path class="dx-line" d="${line}"/><text class="dx-xlab" x="${X(1)}" y="${h-3}">1 Aug</text><text class="dx-xlab" x="${X(Math.floor(n/2))}" y="${h-3}">16 Aug</text><text class="dx-xlab" x="${X(n-1)}" y="${h-3}" text-anchor="end">27 Aug</text></svg>`;}
  function analyticsView(){
    const nav=[['Usage','chart',['Overview','Over time','Providers & sources','Models','Teams & agents']],['Agents','bot',[]],['Skills','wrench',[]],['Crons','clock',[]]];
    const tiles=[['coins','Total spend','$334','Billed cost, all sources'],['hash','Total tokens','47M','All accounts, incl. auth / BYOK'],['inbox','Sessions','961','18 agents'],['chat','Messages','17k','Across the fleet'],['folder','Agents','18','Tracked agents']];
    const charts=[['Spend over time',[11.6,11.5,11.4,11.6,12.2,11.7,11.3,12.1,11.6,11.3,11.5,11.2]],['Tokens over time',[1.9,1.1,0.4,1.0,2.6,7.6,5.2,3.4,2.8,5.1,3.9,6.0]],['Messages over time',[1.1,0.7,0.4,0.9,1.9,3.2,2.6,1.7,1.9,2.6,1.6,2.4]],['Sessions over time',[40,22,18,28,52,120,70,44,52,90,60,110]],['Agents over time',[10,11,12,12,13,14,15,16,16,17,17,18]],['Cost per session over time',[11.5,3,2.5,3,4,5,6,4.5,5,6.5,5.5,7]]];
    return `<div class="dx-split">
      <aside class="dx-an-side"><div class="dx-eyebrow">On this page</div>${nav.map(([sec,icon,items],si)=>`<div class="dx-an-sec${si===0?' on':''}">${L(icon)}<span>${sec}</span>${L(si===0?'down':'right')}</div>${items.map((it,i)=>`<div class="dx-an-sub${i===0?' on':''}">${it}</div>`).join('')}`).join('')}</aside>
      <div class="dx-an-main">
        <div class="dx-tools"><button type="button" class="dx-drop" data-noop="1">${L('filter')}<span>Status: All</span>${L('down')}</button><button type="button" class="dx-drop" data-noop="1"><span>Team: All</span>${L('down')}</button><button type="button" class="dx-drop" data-noop="1"><span>Manager: All</span>${L('down')}</button><button type="button" class="dx-drop" data-noop="1"><span>By day</span>${L('down')}</button><button type="button" class="dx-drop" data-noop="1">${L('cal')}<span>Last 30 days</span>${L('down')}</button></div>
        <h2 class="dx-an-h">${L('chart')}Usage</h2>
        <div class="dx-eyebrow">Overview</div>
        <div class="dx-tiles">${tiles.map(([icon,l,v,s])=>`<div class="dx-tile"><div class="dx-tile-l">${L(icon)}<span>${l}</span>${L('info','dx-i')}</div><div class="dx-tile-v">${v}</div><div class="dx-tile-s">${s}</div></div>`).join('')}</div>
        <div class="dx-eyebrow">Over time</div>
        <div class="dx-charts">${charts.map(([t,data])=>`<div class="dx-chart"><div class="dx-chart-h">${t}${L('info','dx-i')}</div>${areaChart(data)}</div>`).join('')}</div>
      </div></div>`;
  }
  // ---- Settings (/settings, ConfigurationPage.tsx → Communications): Config's sections live here now ----
  // The rail is the dashboard's TABS as our team sees it (every section), in its order, without the
  // Admin/Owner tags. Usage sits under Apps (Hermes-Dashboard #574, 2026-12-15). Models and Users left
  // Settings for the Admin site on 2026-11-24; Chat ideas left it the same day and was removed on
  // 2026-11-27. None of the three is here.
  const CFG_GROUPS=[['Personal',[['Account','user'],['Notifications','bell']]],['Workspace',[['Apps','plug'],['Usage','chart'],['Communications','chats'],['Permissions','shield'],['Media','image'],['Branding','palette'],['Connection','link']]]];
  Object.assign(LU,{user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>'});
  function configView(){
    const slackLogo='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#lg-slack"/></svg>';   // the real marks from the homepage sprite
    const teamsLogo='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#lg-teams"/></svg>';
    const wsAv=`<img src="${escapeHtml(yourAvatar())}" alt="">`;
    return `<div class="dx-split">
      <aside class="dx-cfg-side"><h2 class="dx-cfg-title">Settings</h2>${CFG_GROUPS.map(([g,items])=>`<div class="dx-cfg-group">${g}</div>${items.map(([n,icon])=>`<div class="dx-cfg-item${n==='Communications'?' on':''}" data-noop="1">${L(icon)}<span>${n}</span></div>`).join('')}`).join('')}</aside>
      <div class="dx-cfg-main">
        <div class="dx-ph"><span class="dx-ph-ic">${L('chats')}</span><h1>Communications</h1></div>
        <div class="dx-cfg-label">Chat platform</div>
        <div class="dx-platforms"><button type="button" class="dx-platform on" data-noop="1">${slackLogo}<span>Slack</span>${L('check')}</button><button type="button" class="dx-platform" data-noop="1">${teamsLogo}<span>Microsoft Teams</span></button></div>
        <div class="dx-cfg-sub"><h2>Workspaces <span class="dx-faint">1</span></h2><div class="dx-cfg-acts"><button type="button" class="dx-circle is-raised" data-noop="1" aria-label="Refresh">${L('refresh')}</button><button type="button" class="dx-pill is-white" data-noop="1">${L('plus')}Connect Workspace</button></div></div>
        <div class="dx-ws-row"><span class="dx-ws-av">${wsAv}</span><div class="dx-ws-txt"><b>${escapeHtml(co())}</b><code>T0BJX6REVC2</code></div><button type="button" class="dx-circle is-raised" data-noop="1" aria-label="Rename">${L('pencil')}</button><button type="button" class="dx-circle is-raised" data-noop="1" aria-label="Disconnect">${L('trash')}</button></div>
        <div class="dx-cfg-sub"><h2>Channels <span class="dx-faint">16</span></h2></div>
        <div class="dx-tools is-chan"><button type="button" class="dx-drop" data-noop="1"><span>All channels</span>${L('down')}</button><button type="button" class="dx-drop" data-noop="1"><span>All assignments</span>${L('down')}</button><span class="dx-grow"></span><button type="button" class="dx-icon-btn" data-noop="1" aria-label="Refresh channels">${L('refresh')}</button><label class="dx-search">${L('search')}<input placeholder="Search channels or agents..." aria-label="Search channels or agents"></label></div>
        <div class="dx-chan-row"><span class="dx-ws-av">${wsAv}</span><b>${escapeHtml(co())}</b><span class="dx-chan-n">13 / 16 Channels Assigned</span>${L('down')}</div>
      </div></div>`;
  }
  // ---- Marketplace (/marketplace, MarketplacePage.tsx + AgentCard.tsx) ----
  // A card is a portrait, a name and the tagline; installing happens in the agent's peek.
  function isInstalled(id){return topAgents().some(t=>t.id===id)||RUNNING.includes(id);}
  // The peek's foot: Install for an agent not on the team yet, a quiet note for one that is.
  function peekFooter(agent){
    if(isInstalled(agent.id))return `<p class="dx-peek-on">${L('check')}On your team</p>`;
    return `<button type="button" class="dx-pill is-white is-block" data-add="${agent.id}">${L('sparkles')}Install ${escapeHtml(agent.name)}</button>`;
  }
  function marketplaceView(){
    const ranked=rankAgents().map(r=>r.agent);
    return `<div class="dx-page">
      <div class="dx-mkt-h"><div class="dx-ph"><span class="dx-ph-ic">${L('store')}</span><h1>Marketplace</h1></div><div class="dx-tools"><div class="dx-seg is-light" role="tablist" aria-label="Group"><button type="button" class="on" role="tab" aria-selected="true">All</button><button type="button" role="tab" aria-selected="false" data-noop="1">By category</button></div><button type="button" class="dx-drop" data-noop="1"><span>All categories</span>${L('down')}</button><label class="dx-search">${L('search')}<input placeholder="Search agents..." aria-label="Search agents"></label></div></div>
      <div class="dx-grid is-mkt">${ranked.map(a=>{const img=state.marketImages[a.id];const installed=isInstalled(a.id);const loading=!img&&willGenerate(a);const inner=img?`<img src="${escapeHtml(img)}" alt="${escapeHtml(a.name)}">`:(loading?marketLoader:`<img src="${a.portrait}" alt="${escapeHtml(a.name)}" loading="lazy">`);return `<article class="mkt-card dx-mcard${installed?' is-installed':''}" data-agent="${a.id}" data-search="${escapeHtml((a.name+' '+a.team).toLowerCase())}" tabindex="0" role="button" aria-label="${escapeHtml(a.name)} details"><div class="dx-pic"><div class="dx-thumb${loading?' is-loading':''}" data-thumb="${a.id}">${inner}</div>${installed?`<span class="dx-installed">${L('check')}Installed</span>`:''}</div><h3>${a.name}</h3><p>${escapeHtml(a.summary)}</p></article>`;}).join('')}</div>
    </div>`;
  }
  // ---- Merch (/merch, MerchPage.tsx) — mirrors the dashboard's Printful page ----
  const MERCH_PRODUCTS=[
    {id:'tee',name:'T-shirt',price:11.92,code:'Unisex Staple T-Shirt',desc:'Classic unisex tee with the robot printed front and centre.'},
    {id:'jumper',name:'Jumper',price:19.17,code:'Unisex Crewneck Sweatshirt',desc:'Heavyweight crewneck sweatshirt, robot on the chest.'},
    {id:'socks',name:'Socks',price:null,code:'Sublimated Crew Socks',desc:'All-over print crew socks covered in your robot.'},
    {id:'hat',name:'Hat',price:14.94,code:'Embroidered Dad Hat',desc:'Low-profile cap with the robot embroidered on the front.'}
  ];
  const MERCH_COLORS=[['Aqua','#1D9FBF'],['Army','#5F5E44'],['Ash','#F2F1EC'],['Asphalt','#54514E'],['Athletic Heather','#CBCBCB'],['Autumn','#C85313'],['Baby Blue','#CDE0F2'],['Berry','#C4265E'],['Black','#101010'],['Black Heather','#1E1C1C'],['Brown','#4E3629'],['Burnt Orange','#D9773B'],['Cardinal','#9A1B2F'],['Charity Pink','#F67599'],['Charcoal','#3C3B3D'],['Dark Grey','#575959'],['Forest','#1C4230'],['Gold','#F2A93B'],['Ocean Blue','#1D9FBF'],['Toast','#B4653A'],['Clay','#9A5B44'],['Lavender Blue','#C4CFF0'],['Terracotta','#A85341'],['True Royal','#3E5EBF'],['Steel Blue','#4C6E8B'],['Cream','#EDE4D3'],['Evergreen','#1E4E36'],['Kelly','#2E8B57'],['Leaf','#5C9346'],['Mint','#DFF5EC'],['Teal','#12A29B'],['Mauve','#C77E8F'],['Navy','#1F2A44'],['Sage','#C9E5C5'],['Ivory','#F5EEDF'],['Deep Heather','#3F4149'],['Olive','#5B5B33'],['Coral','#F26D5B'],['Dusty Pink','#E1A9B8'],['Seafoam','#BFE3D5'],['Ice Blue','#D4EEF2'],['Pink','#F3B8CF'],['Spring Green','#A9D9A2'],['Red','#C8102E'],['Scarlet','#E23A3A'],['Slate','#5E7079'],['Lilac','#B78BD1'],['Indigo','#5A6BB0'],['Yellow','#F3C13A'],['Kelly Green','#28A05C'],['Soft Pink','#F2C6D8'],['Maroon','#6E1F32'],['Rose','#D4707E'],['Moss','#7C8449'],['Light Green','#C4EDB2'],['Butter','#F6E27F'],['Midnight','#232A5C'],['Sky','#BEE3F2'],['Olive Drab','#6B7031'],['Tangerine','#EE7B3C'],['Cocoa','#7A5643'],['Blush','#F6D7DC'],['True Red','#D31F2C'],['Sea Green','#7FBFA0'],['Stone','#D6D2C4'],['Turquoise','#37C2C8'],['Plum','#3B2A50'],['Amber','#E0932F'],['Royal','#2450B5'],['Aqua Blue','#59CBE8'],['Onyx','#232323'],['Snow','#FBFBFB'],['White','#FFFFFF'],['Lemon','#F5E15C']];
  const MERCH_SIZES=['S','M','L','XL','2XL','3XL','4XL'];
  function merchRobots(){
    const you={id:'__you',name:state.name||'Your agent',img:state.selectedImage||fallbackAv()};
    return [you,...liveCatalog().map(a=>({id:a.id,name:a.name.replace(' Agent','').toLowerCase()+'-agent',img:state.marketImages[a.id]||a.portrait}))];
  }
  function merchRobotImg(){const r=merchRobots().find(r=>r.id===state.merch.robot)||merchRobots()[0];return r.img;}
  function garmentSvg(kind,color){
    const g=escapeHtml(color);
    if(kind==='tee')return `<svg viewBox="0 0 100 100" class="g-svg"><path d="M20 18 L38 9 C42 16 58 16 62 9 L80 18 L93 33 L79 41 L79 90 L21 90 L21 41 L7 33 Z" style="fill:${g}" stroke="rgba(16,16,40,.18)" stroke-width="1.5"/></svg>`;
    if(kind==='jumper')return `<svg viewBox="0 0 100 100" class="g-svg"><path d="M22 16 L39 8 C43 14 57 14 61 8 L78 16 L92 58 L79 62 L79 90 L21 90 L21 62 L8 58 Z" style="fill:${g}" stroke="rgba(16,16,40,.18)" stroke-width="1.5"/><path d="M39 8 C43 14 57 14 61 8 L58 16 C54 20 46 20 42 16 Z" style="fill:rgba(16,16,40,.12)"/></svg>`;
    if(kind==='socks')return `<svg viewBox="0 0 100 100" class="g-svg"><path d="M36 8 h26 v42 c0 6 4 11 10 15 l7 5 c7 5 3 18 -8 18 h-15 c-11 0 -20 -9 -20 -20 Z" style="fill:${g}" stroke="rgba(16,16,40,.18)" stroke-width="1.5"/><path d="M36 8 h26 v8 h-26 Z" style="fill:rgba(16,16,40,.12)"/></svg>`;
    return `<svg viewBox="0 0 100 100" class="g-svg"><path d="M22 56 a28 28 0 0 1 56 0 v4 h-56 Z" style="fill:${g}" stroke="rgba(16,16,40,.18)" stroke-width="1.5"/><path d="M20 60 h72 a7 7 0 0 1 -5 11 h-67 Z" style="fill:${g}" stroke="rgba(16,16,40,.18)" stroke-width="1.5"/></svg>`;
  }
  function merchMock(kind,color,img,cls){
    const print=kind==='socks'
      ? `<img class="g-print sock1" src="${escapeHtml(img)}" alt=""><img class="g-print sock2" src="${escapeHtml(img)}" alt="">`
      : `<img class="g-print ${kind}" src="${escapeHtml(img)}" alt="">`;
    return `<div class="mock ${cls||''}">${garmentSvg(kind,color)}${print}</div>`;
  }
  function merchView(){
    const m=state.merch;const robots=merchRobots();const img=merchRobotImg();
    const prod=MERCH_PRODUCTS.find(p=>p.id===m.product)||MERCH_PRODUCTS[0];
    const colorHex=m.product==='hat'?'#16150F':MERCH_COLORS[m.color][1];
    const basket=m.basket;
    return `<div class="dx-merch">
      <div class="dx-merch-h"><span class="dx-merch-ic">${L('shirt')}</span><h1>Merch</h1><span class="dx-faint">Your robots, printed and shipped by Printful</span></div>
      <div class="dx-merch-body">
      <h3 class="dx-step">1 · Pick a robot</h3>
      <div class="dx-robots">${robots.map(r=>`<button type="button" class="dx-robot${m.robot===r.id?' on':''}" data-merch-robot="${r.id}"><span class="dx-robot-av"><img src="${escapeHtml(r.img)}" alt=""></span><span class="dx-robot-name">${escapeHtml(r.id==='__you'?'default':r.name)}</span></button>`).join('')}</div>
      <h3 class="dx-step">2 · Pick the merch</h3>
      <div class="dx-prods">${MERCH_PRODUCTS.map(p=>`<button type="button" class="dx-prod${m.product===p.id?' on':''}${p.price===null?' is-off':''}" data-merch-prod="${p.id}" ${p.price===null?'disabled':''}>${merchMock(p.id,p.id==='hat'?'#16150F':(p.id==='tee'?MERCH_COLORS[m.color][1]:'#F4F2EC'),img)}<b>${p.name}</b><span>${p.price===null?'unavailable':'from $'+p.price.toFixed(2)}</span></button>`).join('')}</div>
      <div class="dx-detail">
        ${merchMock(prod.id,colorHex,img,'big')}
        <div class="dx-conf">
          <b class="dx-conf-name">${prod.code}</b>
          <p>${prod.desc}</p>
          ${prod.id!=='hat'?`<div class="dx-conf-label">Colour · ${MERCH_COLORS[m.color][0]}</div>
          <div class="dx-swatches">${MERCH_COLORS.map((c,i)=>`<button type="button" class="dx-sw${i===m.color?' on':''}" style="background:${c[1]}" data-merch-color="${i}" title="${c[0]}" aria-label="${c[0]}"></button>`).join('')}</div>`:''}
          <div class="dx-conf-label">Size</div>
          <div class="dx-sizes">${(prod.id==='hat'?['One size']:MERCH_SIZES).map(s=>`<button type="button" class="dx-size${m.size===s?' on':''}" data-merch-size="${s}">${s}</button>`).join('')}</div>
          <div class="dx-buy"><b>$${(prod.price||0).toFixed(2)}</b><span class="dx-qty"><button type="button" data-merch-qty="-1" aria-label="One fewer">−</button><i>${m.qty}</i><button type="button" data-merch-qty="1" aria-label="One more">+</button></span><button type="button" class="dx-add" data-merch-add="1">${L('bag')}Add to basket</button></div>
        </div>
      </div>
      <h3 class="dx-step">3 · Basket</h3>
      ${basket.length?`<div class="dx-basket">${basket.map(b=>`<div class="dx-basket-row">${merchMock(b.prod,b.color,b.img,'mini')}<span class="dx-basket-desc"><b>${b.name}</b> · ${escapeHtml(b.colorName)} · ${b.size} ×${b.qty}</span><b>$${(b.price*b.qty).toFixed(2)}</b></div>`).join('')}<div class="dx-basket-row is-total"><span>Total</span><b>$${basket.reduce((t,b)=>t+b.price*b.qty,0).toFixed(2)}</b></div>${m.note?`<div class="dx-paynote">${ci.key} Please pay for your agent in order to order merch.</div>`:`<button type="button" class="dx-pill is-white" data-merch-checkout="1">Checkout →</button>`}</div>`:`<p class="dx-muted">Nothing yet — add something above.</p>`}
      </div>
    </div>`;
  }
  function marketScreen(){
    const t=state.tab;
    const body=t==='home'?homeView():t==='chats'?chatsView():t==='feed'?feedView():t==='analytics'?analyticsView():t==='config'?configView():t==='team'?teamView():t==='market'?marketplaceView():t==='merch'?merchView():profilesBoard();
    const sec={label:DX_PAGE_LABEL[t]||(DX_SECTIONS.find(s=>s.k===t)||{label:'Agents'}).label};
    const foot=SHARE_TOKEN
      ?`<div class="dx-foot is-share"><span class="dx-foot-txt">Like what you see? This is what your team could look like.</span><div class="dx-foot-btns">${state.selectedImage?`<button type="button" class="dx-pill" data-action="download">${L('download')}<span>Download your image</span></button>`:''}<a class="dx-pill" href="${escapeHtml(location.pathname)}">Hatch your own agent →</a><button type="button" class="dx-pill is-white" data-action="book" data-source="share">Book a call →</button></div></div>`
      :`<div class="dx-foot"><div class="dx-foot-btns"><button type="button" class="dx-pill" data-action="back">${L('back')}<span>Back</span></button><button type="button" class="dx-pill" data-action="reset">${L('redo')}<span>Start over</span></button><button type="button" class="dx-pill" data-action="next"><span>Connect<span class="dx-long"> your agent</span></span>${L('arrowRight')}</button>${state.selectedImage?`<button type="button" class="dx-pill" data-action="download">${L('download')}<span>Download your image</span></button>`:''}<button type="button" class="dx-pill" data-action="book" data-source="dashboard"><span>Book a call</span></button></div><button type="button" class="dx-pill is-white" data-action="get-started" data-source="dashboard">Get started →</button></div>`;
    return `<div class="dx" data-tab-on="${t}">
      <header class="dx-top">
        <button type="button" class="dx-ws" data-noop="1" aria-label="Switch workspace"><span class="dx-ws-av"><img src="${escapeHtml(yourAvatar())}" alt=""><i></i></span><span class="dx-ws-name">${escapeHtml(co())}</span>${L('upDown')}</button>
        <div class="dx-top-r"><button type="button" class="dx-create" data-create="1">${L('plus')}<span>Create</span></button><span class="dx-me" aria-label="Account">${escapeHtml(firstInitial())}</span></div>
      </header>
      <div class="dx-body">
        ${dxSidebar()}
        <main class="dx-main">${t==='merch'||t==='feed'||t==='home'||t==='team'?'':`<div class="dx-mhead">${sec.label}</div>`}${body}</main>
      </div>
      ${foot}
      ${dxTabbar()}
    </div>`;
  }
  // The dashboard's first run with no box yet (OnboardingPage.tsx + NoBoxYet.tsx): the mark and
  // "It's time to hatch…", then one raised panel — Book a call, or "I have my own box", which
  // opens the inline Connect Your Agent form (ConnectStep.tsx).
  const CONNECT_FIELDS=[['ci-base','link','Base URL','https://your-host.ts.net:8642'],['ci-key','key','API key','hc_…',true],['ci-dash','server','Dashboard URL','https://your-host.ts.net:9119'],['ci-token','ticket','Session token','dashboard session token',true]];
  function connectScreen(){
    const name=escapeHtml(state.name||'your agent');
    let panel;
    if(state.done)panel=`<div class="ob-nobox"><span class="ob-ok">${L('check')}Connected</span><h2>${name} is connected</h2><p>Thanks, ${escapeHtml(co())}. Get started and we’ll bring ${name} online.</p><button type="button" class="ob-pill" data-action="get-started" data-source="connected">Get started</button><button type="button" class="ob-link" data-action="book" data-source="connected">Book a call</button><button type="button" class="ob-link" data-action="reset">Start over</button></div>`;
    else if(state.ownBox)panel=`<div class="ob-connect"><h2>Connect Your Agent</h2>${CONNECT_FIELDS.map(([id,icon,label,ph,secret])=>`<label class="ob-cf" for="${id}"><span class="ob-cf-l">${L(icon)}${label}</span><input id="${id}" type="${secret?'password':'text'}" placeholder="${escapeHtml(ph)}" autocomplete="off" spellcheck="false" autocapitalize="none"></label>`).join('')}<button type="button" class="ob-save" data-action="connect-save">Save and test connection</button></div>`;
    else panel=`<div class="ob-nobox"><h2>${name}’s computer isn’t set up yet</h2><p>Get started and ${name} moves into its own computer, ready to work. Questions first? Book a call.</p><button type="button" class="ob-pill" data-action="get-started" data-source="connect">Get started</button><button type="button" class="ob-link" data-action="book" data-source="connect">Book a call</button><button type="button" class="ob-link" data-action="own-box">I have my own box</button></div>`;
    return `<div class="ob ob-connect-page"><header class="ob-top"><div class="ob-brand"><img src="/agent-hatchers-mark.png" alt="" width="30" height="30"><span>Agent Hatchers</span></div><button type="button" class="ob-link" data-action="back">${L('back')}Back to the dashboard</button></header><main class="ob-cmain"><div class="ob-chead"><img src="${escapeHtml(state.selectedImage||fallbackAv())}" alt=""><h1>It’s time to hatch ${name}</h1></div><div class="ob-panel">${panel}</div></main></div>`;
  }
  // ---------- Book a call (Calendly) ----------
  // The one real next step once a prospect has met their agent. Every "Book a call" in the
  // prototype opens the same Calendly event the homepage uses, inline in a modal, so nobody is
  // bounced back to the marketing site. UTM fields tell Calendly which demo the booking came from.
  const CALENDLY_URL='https://calendly.com/noah-agenthatchers/30min';
  function bookingUrl(){
    const p=new URLSearchParams({hide_event_type_details:'1',hide_gdpr_banner:'1',background_color:'f4f1ea',text_color:'16150f',primary_color:'216bac',embed_domain:location.hostname,embed_type:'Inline',utm_source:'agenthatchers',utm_medium:'prototype',utm_campaign:'demo'});
    const who=[state.company,state.name].filter(Boolean).join(' / ');if(who)p.set('utm_content',who.slice(0,80));
    if(state.contactSaved){if(state.you)p.set('name',state.you);p.set('email',state.email);}
    // A visitor who came from a Hatchery ad (utm_content=ah-xxxxx, remembered by /assets/utm.js) keeps
    // that ad's tags, so the booking is credited to the ad rather than labelled as a demo.
    const ad=window.ahUtm?window.ahUtm(new URLSearchParams()):null;
    if(ad&&/^ah-/i.test(ad.get('utm_content')||''))ad.forEach((v,k)=>p.set(k,v));
    return CALENDLY_URL+'?'+p.toString();
  }
  function openBooking(source){
    if(window.ahTrack)ahTrack('BookCallClick',{source:source||'prototype'});   // Meta: the click only, not a booking
    const url=bookingUrl();
    const backdrop=document.createElement('div');backdrop.className='modal-backdrop';
    backdrop.innerHTML=`<section class="modal book-modal" role="dialog" aria-modal="true" aria-labelledby="book-title"><button class="close cp-close" aria-label="Close">×</button><div class="book-head"><span class="eyebrow">Book a call</span><h2 id="book-title">Bring ${escapeHtml(state.name||'your agent')} online</h2><p>30 minutes with the team. Same week.</p></div><div class="book-frame-wrap"><div class="book-loader" aria-hidden="true"><i class="book-spinner"></i></div><iframe class="book-frame" title="Pick a time" src="${escapeHtml(url)}"></iframe></div><p class="book-alt">Calendar not loading? <a href="${escapeHtml(url)}" target="_blank" rel="noopener">Open it in a new tab →</a></p></section>`;
    document.body.appendChild(backdrop);
    const onKey=e=>{if(e.key==='Escape')close();};
    const close=()=>{backdrop.remove();document.removeEventListener('keydown',onKey);};
    document.addEventListener('keydown',onKey);
    backdrop.querySelector('.cp-close').onclick=close;backdrop.onclick=e=>{if(e.target===backdrop)close();};
    const frame=backdrop.querySelector('.book-frame'),loader=backdrop.querySelector('.book-loader');
    frame.addEventListener('load',()=>loader.classList.add('is-hidden'),{once:true});
    backdrop.querySelector('.cp-close').focus();
  }
  // Only Calendly's own event_scheduled message counts as a booking (same rule as index.html).
  addEventListener('message',e=>{if(e.origin!=='https://calendly.com'||!e.data||typeof e.data.event!=='string')return;if(!window.ahTrack)return;if(e.data.event==='calendly.event_type_viewed')ahTrack('Contact',{source:'prototype'});/* calendar opened */if(e.data.event==='calendly.event_scheduled')ahTrack('Schedule',{source:'prototype'});});

  // ---------- Get started: hand the hatched agent to sign-up on agenthatchers.ai ----------
  // The page saves the session one last time, asks the proxy for a one-time link
  // (portrait-proxy/api/playground-handoff.js) and goes there. Only the link's token travels:
  // the dashboard server reads the setup from the proxy itself. If no link can be made, the
  // visitor can try again or sign up without their setup; nothing is lost from this page.
  const handoffEndpoint=config.handoffEndpoint||portraitEndpoint.replace('prototype-portrait','playground-handoff');
  const SIGNUP_URL=config.signupUrl||'https://agenthatchers.ai/register?v=4';
  let getStartedBusy=false;
  async function startGetStarted(el,source){
    if(getStartedBusy)return;getStartedBusy=true;
    if(window.ahTrack)ahTrack('GetStartedClick',{source:source||'prototype'});
    const label=el.innerHTML;el.setAttribute('aria-busy','true');el.textContent='Getting '+(state.name||'your agent')+' ready…';
    try{
      if(!captureOn||!state.sid)throw new Error('no session');
      clearTimeout(syncTimer);
      for(let i=0;syncing&&i<50;i++)await new Promise(r=>setTimeout(r,200));
      await pushSession();
      const r=await fetch(handoffEndpoint,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({sid:state.sid})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.url)throw new Error(j.error||'handoff '+r.status);
      location.href=j.url;
    }catch(e){
      getStartedBusy=false;el.removeAttribute('aria-busy');el.innerHTML=label;
      document.querySelectorAll('.create-pop').forEach(p=>p.remove());
      const pop=document.createElement('div');pop.className='create-pop';pop.setAttribute('role','alert');
      pop.innerHTML=`${ci.key}<span>We couldn’t bring ${escapeHtml(state.name||'your agent')} along just now. Press the button again, or <a href="${escapeHtml(SIGNUP_URL)}">sign up without it</a>.</span>`;
      document.body.appendChild(pop);setTimeout(()=>pop.classList.add('show'),10);
      setTimeout(()=>{pop.classList.remove('show');setTimeout(()=>pop.remove(),300)},9000);
    }
  }

  // Faithful port of the dashboard's AddInstanceDialog: Name it → Connect → Dashboard.

  // ---------- Create ▾ → "Create a Profile" → Notifications tray → hatched reveal ----------
  // Mirrors the real dashboard's create flow. A new profile walks five steps in the
  // Notifications tray; the Illustrating step genuinely draws the hatched character doing the
  // described job (same proxy call as the marketplace), then the finished profile pops into
  // the middle of the screen with the purple swirl before settling into the Active group.
  const CP_STEPS=[['Planning','Planning the agent…'],['Drafting','Drafting agent…'],['Equipping','Wiring up its tools…'],['Configuring','Configuring…'],['Illustrating','Drawing its portrait…']];
  const cpi={
    spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
    open:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 13v6H5V6h6"/></svg>',
    tick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    tray:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/><circle cx="12" cy="12" r="3"/></svg>'
  };
  let cpSeq=0, notifOpen=true, notifHidden=false;
  // Every hatch, look-redesign and new profile costs real image generations, so a browser
  // gets three of each, ever — the counts live in localStorage so "Start over" (which wipes
  // the IndexedDB session) doesn't hand out three more.
  const FREE=3, FREE_PROFILES=FREE, PROFILES_KEY='ah-new-profiles', HATCH_KEY='ah-hatches', LOOK_KEY='ah-look-edits';
  // Team bypass: open /prototype/?unlimited=1 once and THIS browser keeps no free-use caps
  // (hatches, redesigns, new profiles, chat turns); ?unlimited=0 puts them back. Prospects
  // never see the flag, so the paywall still gates token spend for everyone else.
  const UNLIMITED_KEY='ah-unlimited';
  (()=>{try{const v=new URLSearchParams(location.search).get('unlimited');if(v==null)return;const on=!(v==='0'||v==='off');if(on)localStorage.setItem(UNLIMITED_KEY,'1');else localStorage.removeItem(UNLIMITED_KEY);
    setTimeout(()=>{document.querySelectorAll('.create-pop').forEach(p=>p.remove());const pop=document.createElement('div');pop.className='create-pop wb-pop';pop.innerHTML=`${ci.check}<span><b>Free-use limits ${on?'off':'back on'}</b> in this browser${on?' — hatch, redesign, add profiles and chat without caps.':'.'}</span>`;document.body.appendChild(pop);setTimeout(()=>pop.classList.add('show'),10);setTimeout(()=>{pop.classList.remove('show');setTimeout(()=>pop.remove(),300)},5200);},900);
  }catch(e){}})();
  const unlimited=()=>{try{return localStorage.getItem(UNLIMITED_KEY)==='1';}catch(e){return false;}};
  const usage=k=>{if(unlimited())return 0;try{return parseInt(localStorage.getItem(k),10)||0;}catch(e){return 0;}};
  const bumpUsage=k=>{try{localStorage.setItem(k,String(usage(k)+1));}catch(e){}};
  const profilesUsed=()=>usage(PROFILES_KEY);
  const noteProfileUsed=()=>bumpUsage(PROFILES_KEY);
  const hatchesLeft=()=>Math.max(0,FREE-usage(HATCH_KEY));
  const looksUsed=()=>unlimited()?0:Math.max(state.editUses,usage(LOOK_KEY));
  const hatchPop=()=>payPop(`You’ve used your ${FREE} free hatches — please pay for your agent to keep designing.`);
  const liveProfiles=()=>state.profiles.filter(p=>p.status==='running'||p.status==='complete');
  const runningJobs=()=>state.profiles.filter(p=>p.status==='running');
  function payPop(msg){
    document.querySelectorAll('.create-pop').forEach(p=>p.remove());
    const pop=document.createElement('div');pop.className='create-pop';
    // Hitting a free limit is the second place sign-up is offered (decision 3, 19 Nov 2026).
    const offer=!VIEW_ONLY&&!!state.selectedImage;
    pop.innerHTML=`${ci.key}<span>${escapeHtml(msg)}${offer?'<br><button type="button" class="pop-get-started">Get started →</button>':''}</span>`;
    if(offer)pop.querySelector('.pop-get-started').onclick=e=>startGetStarted(e.currentTarget,'limit');
    document.body.appendChild(pop);setTimeout(()=>pop.classList.add('show'),10);
    setTimeout(()=>{pop.classList.remove('show');setTimeout(()=>pop.remove(),300)},offer?9000:4600);
  }
  // An agent made from Create → New Agent: an egg while it hatches, then a card like the rest.
  function profileCard(p){
    if(p.status==='running'){
      return `<article class="dx-card is-busy" data-profile="${p.id}">${cardPicture('np-'+p.id,`<div class="hatch-loader"><img class="loader-egg" src="/egg-closed.webp" alt=""><span class="loader-txt" data-profile-txt="${p.id}">${CP_STEPS[p.step][0]}…</span></div>`,'','is-loading')}<div class="dx-card-meta"><div class="dx-card-name"><h3>${escapeHtml(p.name)}</h3><i class="dx-gw"></i></div><div class="dx-chips"><span class="dx-chip">Hatching</span></div></div></article>`;
    }
    return `<article class="dx-card is-new" data-profile="${p.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(p.name)}"><span class="dx-new">New</span>${cardPicture('np-'+p.id,`<img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.name)}">`,'active','is-generated')}<div class="dx-card-meta"><div class="dx-card-name"><h3>${escapeHtml(p.name)}</h3><i class="dx-gw on"></i></div><div class="dx-chips">${teamChip(p.profile?.team||'Operations')}</div></div></article>`;
  }
  function openCreateMenu(btn){
    const old=document.querySelector('.create-menu');if(old){old.remove();return;}
    const menu=document.createElement('div');menu.className='create-menu';menu.setAttribute('role','menu');
    menu.innerHTML=[['chat','New Chat'],['profile','New Agent'],['skill','New Skill']].map(([k,l])=>`<button type="button" role="menuitem" data-cm="${k}">${L({chat:'chatPlus',profile:'bot',skill:'wrench'}[k])}<span>${l}</span></button>`).join('');
    btn.parentElement.appendChild(menu);
    const close=()=>{menu.remove();document.removeEventListener('mousedown',outside);document.removeEventListener('keydown',esc);};
    const outside=e=>{if(!menu.contains(e.target)&&e.target!==btn&&!btn.contains(e.target))close();};
    const esc=e=>{if(e.key==='Escape')close();};
    document.addEventListener('mousedown',outside);document.addEventListener('keydown',esc);
    menu.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{const k=b.dataset.cm;close();
      if(k==='profile'){if(profilesUsed()>=FREE_PROFILES)payPop(`You’ve hatched your ${FREE_PROFILES} free agents — please pay for your agent to add more.`);else openCreateProfile();}
      else if(k==='chat'){state.tab='chats';render();}
      else payPop(`Please pay for your agent to add a new ${k}.`);
    });
    menu.querySelector('button').focus();
  }
  function openCreateProfile(){
    const backdrop=document.createElement('div');backdrop.className='modal-backdrop';
    const ava=state.selectedImage||fallbackAv();
    backdrop.innerHTML=`<section class="modal cp-modal" role="dialog" aria-modal="true" aria-labelledby="cp-title"><button class="close cp-close" aria-label="Close">×</button>
      <div class="cp-ava"><img src="${escapeHtml(ava)}" alt=""></div>
      <h2 id="cp-title">Create an Agent</h2>
      <label class="cp-label" for="cp-name">What should we call this agent?</label>
      <input class="name-field cp-field" id="cp-name" maxlength="40" autocomplete="off" placeholder="e.g. Research Assistant">
      <label class="cp-label" for="cp-desc">What is this agent going to do?</label>
      <div class="mic-field cp-mic"><textarea class="look-field cp-field cp-area" id="cp-desc" maxlength="500" placeholder="e.g. A research assistant that reads PDFs in my downloads folder and summarizes them into weekly briefings."></textarea><button type="button" class="mic-btn" data-mic="cp-desc" aria-label="Dictate what this agent will do">${micSvg}</button></div>
      <button type="button" class="btn btn-primary cp-submit" id="cp-submit" disabled>Create Agent</button></section>`;
    document.body.appendChild(backdrop);
    const close=()=>backdrop.remove();
    const name=backdrop.querySelector('#cp-name'),desc=backdrop.querySelector('#cp-desc'),submit=backdrop.querySelector('#cp-submit');
    const check=()=>{submit.disabled=!name.value.trim();};name.oninput=check;desc.oninput=check;
    backdrop.querySelector('.cp-close').onclick=close;backdrop.onclick=e=>{if(e.target===backdrop)close()};
    backdrop.querySelectorAll('[data-mic]').forEach(b=>b.onclick=()=>startDictation(b));
    document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc)}},{once:true});
    name.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(name.value.trim())submit.click();}};
    submit.onclick=()=>{const n=name.value.trim();if(!n){name.focus();return;}
      const p={id:'np'+(++cpSeq),name:n,desc:desc.value.trim(),img:'',step:0,status:'running',cancelled:false};
      state.profiles.push(p);noteProfileUsed();close();
      notifHidden=false;notifOpen=!phoneNotif();drawNotifs();
      if(state.step===4&&state.tab==='profiles')render();
      runProfileJob(p);
    };
    name.focus();
  }
  function notifCard(p){
    const x=`<button class="nc-x" data-nc-x="${p.id}" aria-label="Dismiss">${cpi.x}</button>`;
    if(p.status==='running'){
      const rail=CP_STEPS.map((s,i)=>{const st=i<p.step?'done':i===p.step?'now':'todo';return `${i?`<i class="nc-line ${i<=p.step?'on':''}"></i>`:''}<span class="nc-dot ${st}">${st==='done'?cpi.tick:''}</span>${st==='now'?`<b class="nc-lbl">${s[0]}</b>`:''}`;}).join('');
      const pct=Math.round(((p.step+.85)/CP_STEPS.length)*100);
      return `<div class="nc nc-run" data-nc="${p.id}"><span class="nc-ic"><i class="nc-spin"></i></span><div class="nc-body"><b class="nc-name">${escapeHtml(p.name)}</b><span class="nc-status">${CP_STEPS[p.step][1]}</span><div class="nc-bar"><i style="width:${pct}%"></i></div><div class="nc-rail">${rail}</div><button class="nc-cancel" data-nc-cancel="${p.id}">Cancel</button></div>${x}</div>`;
    }
    if(p.status==='complete')return `<div class="nc nc-done" data-nc="${p.id}"><span class="nc-ic nc-spark">${cpi.spark}</span><div class="nc-body"><b class="nc-name">${escapeHtml(p.name)}</b><span class="nc-ok">Complete</span><button class="nc-open" data-nc-open="${p.id}">${cpi.open}<span>Click to open</span></button></div>${x}</div>`;
    if(p.status==='deleted')return `<div class="nc nc-del" data-nc="${p.id}"><span class="nc-ic nc-okic">${cpi.tick}</span><div class="nc-body"><b class="nc-name">${escapeHtml(p.name)}</b><span class="nc-ok">Agent deleted</span></div>${x}</div>`;
    return '';
  }
  function drawNotifs(){
    let tray=document.getElementById('notif');
    const cards=state.profiles.filter(p=>!p.dismissed&&p.status!=='cancelled');
    if(notifHidden||!cards.length||state.step!==4){if(tray)tray.remove();return;}
    if(!tray){tray=document.createElement('aside');tray.id='notif';tray.className='notif';document.body.appendChild(tray);}
    const jobs=runningJobs();
    if(!notifOpen){
      const pct=jobs.length?Math.round(((jobs[0].step+.85)/CP_STEPS.length)*100):100;
      tray.className='notif is-mini';
      tray.innerHTML=`<div class="notif-mini"><button class="nm-x" data-nt="hide" aria-label="Hide notifications">${cpi.x}</button><b>${jobs.length?'Creating agent…':'Notifications'}</b><span class="nm-count">${cards.length}</span><button class="nm-tog" data-nt="open" aria-label="Open notifications">${cpi.chev}</button></div>${jobs.length?`<div class="nc-bar nm-bar"><i style="width:${pct}%"></i></div>`:''}`;
    }else{
      tray.className='notif';
      tray.innerHTML=`<div class="notif-head"><span class="notif-ic">${cpi.tray}</span><b>Notifications</b><button class="notif-clear" data-nt="clear">Clear All</button><button class="notif-tog" data-nt="mini" aria-label="Collapse notifications">${cpi.chev}</button></div><div class="notif-list">${cards.map(notifCard).join('')}</div>`;
    }
    tray.querySelectorAll('[data-nt]').forEach(b=>b.onclick=()=>{const k=b.dataset.nt;
      if(k==='mini')notifOpen=false;if(k==='open')notifOpen=true;if(k==='hide')notifHidden=true;
      if(k==='clear')state.profiles.forEach(p=>{if(p.status!=='running')p.dismissed=true;});
      drawNotifs();});
    tray.querySelectorAll('[data-nc-x]').forEach(b=>b.onclick=()=>{const p=state.profiles.find(q=>q.id===b.dataset.ncX);if(!p)return;if(p.status==='running')cancelProfile(p);else p.dismissed=true;drawNotifs();});
    tray.querySelectorAll('[data-nc-cancel]').forEach(b=>b.onclick=()=>{const p=state.profiles.find(q=>q.id===b.dataset.ncCancel);if(p)cancelProfile(p);drawNotifs();});
    tray.querySelectorAll('[data-nc-open]').forEach(b=>b.onclick=()=>{const p=state.profiles.find(q=>q.id===b.dataset.ncOpen);if(p)showProfile(p);});
    placeNotif(tray);
  }
  // Phones: the tray starts collapsed and sits above the dashboard footer (Book a call) and the
  // bottom tab bar, so it never covers them.
  const phoneNotif=()=>window.matchMedia('(max-width:640px)').matches;
  function placeNotif(tray){
    tray=tray||document.getElementById('notif');if(!tray)return;
    if(!phoneNotif()){tray.style.bottom='';tray.style.maxHeight='';return;}
    const tops=[...document.querySelectorAll('.dx-foot,.dx-tabbar')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect().top).filter(t=>t>0&&t<window.innerHeight);
    const gap=tops.length?window.innerHeight-Math.min(...tops):0;
    tray.style.bottom=(gap+8)+'px';tray.style.maxHeight=`calc(100vh - ${gap+80}px)`;
  }
  window.addEventListener('resize',()=>placeNotif());
  function cancelProfile(p){p.cancelled=true;p.status='cancelled';if(state.step===4&&state.tab==='profiles')render();}
  // What a new profile can do, which connectors it needs and who it hands work to — a text
  // model reasons about the description (prototype-profile), else a keyword-built profile.
  const MCP_HINTS=[[/\b(e-?mail|inbox|gmail|newsletter)\b/,'Gmail'],[/\bslack\b/,'Slack'],[/\bteams?\b/,'Microsoft Teams'],[/\b(pdf|document|docs?|file|folder|drive|download|report)s?\b/,'Google Drive'],[/\b(sheet|spreadsheet|csv|excel|table|data)s?\b/,'Google Sheets'],[/\b(notion|notes?|wiki|knowledge)\b/,'Notion'],[/\b(invoice|xero|bookkeep|accounts?)\b/,'Xero'],[/\bquickbooks\b/,'QuickBooks'],[/\b(payment|stripe|subscription|billing)s?\b/,'Stripe'],[/\b(shopify|store|orders?|product|stock|inventory)\b/,'Shopify'],[/\b(crm|leads?|sales|pipeline|prospect)s?\b/,'HubSpot'],[/\b(support|ticket|complaint|customer service|helpdesk)s?\b/,'Zendesk'],[/\b(linkedin|social|post|followers?)\b/,'LinkedIn'],[/\b(ads?|advertis|campaign)/,'Google Ads'],[/\b(design|graphic|video|sing|song|music|creative|brand|logo|poster|art)/,'Canva'],[/\b(code|github|bug|deploy|repo)/,'GitHub'],[/\b(word|outlook|excel|powerpoint|office|microsoft)\b/,'Microsoft 365'],[/\b(dropbox)\b/,'Dropbox'],[/\b(analytics|traffic|website|seo)\b/,'Google Analytics'],[/\b(shipping|parcel|courier|delivery)\b/,'ShipStation']];
  function fallbackProfile(p){
    const text=`${p.name} ${p.desc}`.toLowerCase();
    const scored=catalog.map((a,index)=>{let s=0;a.keywords.forEach(k=>{if(text.includes(k))s+=4});a.summary.toLowerCase().split(/\W+/).forEach(w=>{if(w.length>4&&text.includes(w))s+=1});return {a,s,index};}).sort((x,y)=>y.s-x.s||x.index-y.index);
    let mates=scored.filter(x=>x.s>0).slice(0,3).map(x=>x.a);
    if(!mates.length)mates=topAgents().slice(0,3);
    const mcps=yourTools(mates.flatMap(a=>AGENT_CATS[a.id]||[])).slice(0,4);MCP_HINTS.forEach(([re,m])=>{if(re.test(text)&&!hasTool(m)&&!mcps.includes(m))mcps.push(m);});
    mates.forEach(a=>a.mcps.forEach(m=>{if(mcps.length<5&&!mcps.includes(m))mcps.push(m);}));
    if(!mcps.includes('Slack')&&!mcps.includes('Microsoft Teams'))mcps.splice(Math.min(mcps.length,4),0,'Slack');
    const chatTool=(state.tools||[]).find(n=>toolCat(n)==='chat')||'Slack or Teams';
    const c=co();const d=p.desc?p.desc.replace(/\.$/,''):'';const dl=d?d.charAt(0).toLowerCase()+d.slice(1):'';
    const ask=dl.replace(/^(i want (this|the|an?) agent to|i want it to|it should|should|please|to)\s+/,'');const first=ask?`Does what you asked for: ${ask}`:`Handles the job you give it for ${c}`;
    const outcomes=[first,`Runs it on a schedule or whenever someone at ${c} asks in ${chatTool}`,`Keeps ${c} posted with a short summary every time it finishes`,`Asks a person at ${c} before anything is sent, changed or paid`,`Hands work to ${mates.slice(0,2).map(a=>a.name).join(' and ')} when it crosses into their patch`];
    const summary=`${p.name} is a new agent for ${c}, built around what you asked for below.`;
    return {summary,outcomes,mcps:mcps.slice(0,6),mates:mates.map(a=>a.id),team:mates[0]?mates[0].team:'Operations',source:'fallback'};
  }
  async function researchProfile(p){
    if(VIEW_ONLY)return null;                                      // previews spend nothing
    const roster=liveCatalog().map(a=>({id:a.id,name:a.name,summary:a.summary}));
    const connectors=[...new Set(catalog.flatMap(a=>a.mcps).concat(Object.keys(MCP_MONO)))];
    for(let attempt=0;attempt<2;attempt++){
      if(p.cancelled)return null;
      if(attempt)await sleep(600);
      try{
        const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),25000);
        const res=await fetch(profileEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:p.name,description:p.desc,company:co(),business:state.biz,roster,connectors,tools:state.tools||[]}),signal:ctl.signal});
        clearTimeout(t);
        const body=await res.json().catch(()=>({}));
        if(res.ok&&body&&Array.isArray(body.outcomes)&&body.outcomes.length>=4){
          const mates=(body.mates||[]).filter(id=>catalog.some(a=>a.id===id)).slice(0,3);
          if(!mates.length)mates.push(...fallbackProfile(p).mates);
          return {summary:String(body.summary||''),outcomes:body.outcomes.map(String).slice(0,5),mcps:(body.mcps||[]).map(String).slice(0,6),mates,team:String(body.team||'Operations'),source:'ai'};
        }
        if(res.status===400||res.status===404)break;
      }catch(e){/* retry then fall back */}
    }
    return null;
  }
  async function runProfileJob(p){
    const ref=state.selectedImage||((state.slots.find(s=>s&&s.image)||{}).image)||'';
    const live=usePortraits&&config.marketPortraits!==false&&state.variant!==null&&!!ref;
    // The portrait starts drawing straight away so the Illustrating step rarely has to wait.
    const job=cardRole(p.name,p.desc?`dressed for this job: ${p.desc.slice(0,140)}`:'');
    const art=live?fetchImage({brief:state.look,name:p.name,role:job,image:ref,company:co(),industry:industryLabel,variant:state.variant||0}):Promise.resolve(null);
    const research=researchProfile(p).catch(()=>null);
    for(let i=0;i<CP_STEPS.length;i++){
      if(p.cancelled)return;
      p.step=i;drawNotifs();
      const txt=root.querySelector(`[data-profile-txt="${p.id}"]`);if(txt)txt.textContent=CP_STEPS[i][0]+'…';
      if(i===3){const t0=Date.now();p.profile=(await research)||fallbackProfile(p);if(p.cancelled)return;const wait=Math.max(0,1900-(Date.now()-t0));if(wait)await sleep(wait);}
      else if(i<CP_STEPS.length-1)await sleep(1700+Math.random()*900);
      else{const t0=Date.now();const img=await art.catch(()=>null);if(p.cancelled)return;p.img=img||state.selectedImage||fallbackAv();const wait=Math.max(0,2600-(Date.now()-t0));if(wait)await sleep(wait);}
    }
    if(p.cancelled)return;
    p.status='complete';drawNotifs();saveSession();
    if(state.step===4&&state.tab==='profiles')render();
    revealProfile(p);
  }
  function revealProfile(p){
    document.querySelectorAll('.cp-reveal').forEach(r=>r.remove());
    const el=document.createElement('div');el.className='cp-reveal';
    el.innerHTML=`<div class="cp-swirl"></div><div class="cp-swirl cp-swirl2"></div><div class="cp-reveal-art"><img src="${escapeHtml(p.img)}" alt=""></div><div class="cp-reveal-card"><span class="cp-reveal-eyebrow">New agent</span><b>${escapeHtml(p.name)}</b><span>Hatched and ready to work</span></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(()=>el.classList.add('show'));
    const go=()=>{el.classList.remove('show');el.classList.add('out');setTimeout(()=>el.remove(),500);};
    el.onclick=()=>{go();showProfile(p);};
    setTimeout(()=>{if(el.isConnected)go();},4200);
  }
  function showProfile(p){
    const pr=p.profile||fallbackProfile(p);
    const backdrop=document.createElement('div');backdrop.className='modal-backdrop';
    const mates=pr.mates.map(mid=>{const m=agentById(mid);if(!m)return '';const av=state.marketImages[m.id]||m.portrait;return `<button class="mate" data-mate="${m.id}"><span class="mate-ava"><img src="${escapeHtml(av)}" alt=""></span><span class="mate-meta"><b>${m.name}</b><i>${m.team}</i></span></button>`;}).join('');
    backdrop.className='modal-backdrop dx-peek-wrap';
    backdrop.innerHTML=`<aside class="dx-peek" role="dialog" aria-modal="true" aria-labelledby="np-title"><header class="dx-peek-h"><img class="dx-peek-av" src="${escapeHtml(p.img)}" alt=""><div class="dx-peek-t"><h2 id="np-title">${escapeHtml(p.name)}</h2><p>${escapeHtml(pr.team||'Operations')}</p></div><button class="close dx-peek-x" aria-label="Close">${L('x')}</button></header>
      <div class="dx-peek-body"><p class="dx-peek-sum">${escapeHtml(pr.summary)}</p>
      <section><h3>What it will do for ${escapeHtml(co())}</h3><p class="tailored-note"><span class="tailored-pill">Tailored</span>Worked out from your description${pr.source==='ai'?' by a model that read it':''}.</p><div class="checks">${pr.outcomes.map(o=>`<div class="check"><i>✓</i><span>${escapeHtml(o)}</span></div>`).join('')}</div></section>
      <section>${mcpSection(escapeHtml(p.name),pr.mcps,[...pr.mates.flatMap(id=>AGENT_CATS[id]||[]),...pr.mcps.map(toolCat)])}</section>
      <section><h3>Works well with</h3><p>Agents that share hand-offs with ${escapeHtml(p.name)} — hatch them together as a team.</p><div class="mate-row">${mates}</div></section></div>
      <footer class="dx-peek-f is-two"><button type="button" data-np="chat">Open chat →</button><button type="button" class="is-dark" data-np="delete">Delete agent</button></footer></aside>`;
    document.body.appendChild(backdrop);
    const close=()=>backdrop.remove();
    backdrop.querySelector('.close').onclick=close;backdrop.onclick=e=>{if(e.target===backdrop)close()};
    backdrop.querySelectorAll('[data-mate]').forEach(b=>b.onclick=()=>{close();showAgent(b.dataset.mate);});
    backdrop.querySelectorAll('[data-np]').forEach(b=>b.onclick=()=>{close();
      if(b.dataset.np==='chat'){state.tab='chats';state.chatActive=1+state.profiles.filter(q=>q.status==='complete').indexOf(p);render();}
      else{p.status='deleted';p.dismissed=false;notifHidden=false;drawNotifs();if(state.step===4)render();}
    });
    document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc)}},{once:true});
  }

  function openEditLook(){
    if(!state.selectedImage) return;
    const backdrop=document.createElement('div');backdrop.className='modal-backdrop';
    let lastText='';let newImg=null;let busy=false;
    const close=()=>backdrop.remove();
    function draw(phase){
      const name=escapeHtml(state.name||'Your agent');
      const left=Math.max(0,FREE-looksUsed());
      const inner=phase==='form'
        ? `<div class="el-body"><div class="el-current"><img src="${escapeHtml(state.selectedImage)}" alt=""><span>Current look</span></div>
           <div class="el-form"><p>${state.step===3?'Nearly there? Say what to change and it’s re-hatched in place — or describe something new.':'Tweak the current design, or describe something new and hatch it fresh.'} <b class="el-left">${left} redesign${left===1?'':'s'} left</b></p>
           <textarea class="look-field" id="el-text" maxlength="400" placeholder="e.g. give it a red scarf and a captain’s hat — or describe a whole new look" ${left?'':'disabled'}>${escapeHtml(lastText)}</textarea>
           <div class="el-err" hidden>That didn’t hatch — please try again.</div>
           ${left?`<div class="actions"><button class="btn btn-secondary" data-el="edit">✎ Edit this photo</button><button class="btn btn-primary" data-el="new">✦ Hatch a new look</button></div>`
                 :`<div class="merch-pay">${ci.key} Please pay for your agent to keep redesigning its look.</div>`}</div></div>`
        : `<div class="el-hatch">${hx6Shell('el-egg',crackShown('el'))}<p class="el-note">Hatching the new look…</p>
           <div class="actions el-ready" style="display:none"><button class="btn btn-secondary" data-el="again">Try another</button><button class="btn btn-primary" data-el="apply">Use this look →</button></div></div>`;
      backdrop.innerHTML=`<section class="modal el-modal" role="dialog" aria-modal="true"><div class="modal-top"><div><span class="eyebrow">Your agent</span><h2>${name}’s look</h2></div><button class="close" aria-label="Close">×</button></div>${inner}</section>`;
      backdrop.querySelector('.close').onclick=close;backdrop.onclick=e=>{if(e.target===backdrop)close()};
      backdrop.querySelectorAll('[data-el]').forEach(b=>b.onclick=()=>act(b.dataset.el));
      const ta=backdrop.querySelector('#el-text');if(ta)ta.focus();
    }
    async function act(a){
      if(a==='again'){crackStop('el');draw('form');return;}
      if(a==='apply'){
        if(!newImg)return;
        state.selectedImage=newImg;
        if(state.variant!==null&&state.slots[state.variant])state.slots[state.variant].image=newImg;
        // the whole marketplace re-dresses around the new character — on the hatch page that
        // happens when "Use this avatar" is pressed; here the egg just shows the tweaked design
        state.marketImages={};state.marketStarted=false;state.marketRefKey='';
        close();render();if(state.step===4)generateMarket();return;
      }
      if(busy)return;
      if(looksUsed()>=FREE){draw('form');return;}
      const ta=backdrop.querySelector('#el-text');const text=(ta?ta.value.trim():'');
      if(text.length<4){if(ta){ta.focus();ta.setAttribute('aria-invalid','true');}return;}
      lastText=text;busy=true;newImg=null;
      draw('hatch');
      const elScene=()=>backdrop.querySelector('.el-egg');
      crackStart('el',elScene,true);
      const img=a==='edit'
        ? await fetchImage({brief:text,role:`Apply this change while keeping everything else about the character the same: ${text}.`,image:state.selectedImage,name:state.name,company:co(),industry:industryLabel,variant:0})
        : await fetchImage({brief:lookBrief(text,Math.floor(Math.random()*4)),name:state.name,role:'',company:co(),industry:industryLabel,variant:0});
      busy=false;
      if(!backdrop.isConnected)return;
      if(!img){crackStop('el');draw('form');const err=backdrop.querySelector('.el-err');if(err)err.hidden=false;return;}
      state.editUses++;bumpUsage(LOOK_KEY);   // a successful generation consumes one of the three redesigns
      newImg=img;
      armHatch(elScene,'el',img,state.selectedImage||fallbackAv(),()=>{const r=backdrop.querySelector('.el-ready');const n=backdrop.querySelector('.el-note');if(r)r.style.display='flex';if(n)n.textContent='Hatched — keep it?';});
    }
    document.body.appendChild(backdrop);draw('form');
    document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc)}},{once:true});
  }
  // "What this agent can do for <company>" — the same five promises every agent makes, but
  // written around the prospect's company name and the kind of business they told us about.
  const TAILORED={
    documents:(c,b)=>[`Draft ${c}'s proposals, quotes and contracts from your own templates`,`Turn long paperwork into a one-page brief before you have to read it`,`Prepare client-ready reports in ${c}'s tone and branding`,`Route every draft to the right person at ${c} for sign-off before it goes out`,`Keep one tidy, searchable library of everything ${c} has sent`],
    sales:(c,b)=>[`Research every new lead that comes into ${c} before anyone picks up the phone`,`Score and prioritise ${b} opportunities so the hottest get called first`,`Draft outreach and follow-ups in ${c}'s voice, ready to send`,`Chase quotes ${c} hasn't heard back on, at the right moment`,`Keep ${c}'s CRM current without anyone retyping notes`],
    marketing:(c,b)=>[`Plan and draft ${c}'s posts, emails and campaigns around what a ${b} actually sells`,`Keep a steady publishing rhythm without ${c} writing every word`,`Report which channels bring ${c} real customers`,`Flag anything off-brand before it goes live`,`Reuse ${c}'s best-performing content instead of starting from scratch`],
    website:(c,b)=>[`Keep ${c}'s website current — hours, prices, services and team`,`Write and refresh the pages a ${b}'s customers actually search for`,`Spot broken links and stale content on ${c}'s site`,`Ask ${c} before anything goes live`,`Report what visitors do on ${c}'s site each week`],
    operations:(c,b)=>[`Keep every ${b} job at ${c} on schedule`,`Chase anything running late before the customer notices`,`Give ${c} a morning rundown of what's due today`,`Hand work to the right person or agent at ${c}`,`Keep ${c}'s checklists and handovers up to date`],
    inventory:(c,b)=>[`Watch ${c}'s stock levels and warn before you run out`,`Draft reorders for what a ${b} sells most`,`Reconcile deliveries against what ${c} ordered`,`Flag slow-moving stock tying up ${c}'s cash`,`Keep ${c}'s product list consistent everywhere it's sold`],
    logistics:(c,b)=>[`Track every ${c} shipment and warn about delays early`,`Book couriers and prepare labels for ${c}'s orders`,`Answer "where's my order?" for ${c}'s customers`,`Compare carrier costs for a ${b} like ${c}`,`Log every delivery so ${c} never chases a courier twice`],
    invoices:(c,b)=>[`Read ${c}'s incoming invoices and check them against what was ordered`,`Chase overdue ${b} invoices politely and on time`,`Get bills ready to pay with ${c}'s approval`,`Match payments to invoices so ${c}'s books stay tidy`,`Send ${c}'s accountant a clean month-end pack`],
    returns:(c,b)=>[`Handle ${c}'s return and refund requests end to end`,`Apply ${c}'s returns policy the same way every time`,`Spot the products a ${b} gets sent back most`,`Keep customers updated so nobody has to chase ${c}`,`Turn returns into a short weekly report for ${c}`],
    support:(c,b)=>[`Answer ${c}'s customers' common questions instantly, day or night`,`Know a ${b}'s hours, pricing and policies by heart`,`Escalate the tricky ones to a person at ${c} with full context`,`Follow up until each ${c} customer is actually sorted`,`Track what ${c}'s customers keep asking about`]
  };
  // Who an agent hands work to. The stock map pairs catalog roles (support ↔ returns ↔
  // logistics); a researched team hands off within itself — a dental recall agent works with
  // the claims and treatment-plan agents, not a returns desk it doesn't have.
  function matesFor(agent){const stock=WORKS_WITH[agent.id]||[];if(!agent.bespoke||!state.team)return stock;const team=(state.team.ids||[]).filter(id=>id!==agent.id);return [...new Set([...stock.filter(id=>team.includes(id)),...team])].slice(0,3);}
  function tailoredOutcomes(agent){if(agent.bespoke&&Array.isArray(agent.outcomes)&&agent.outcomes.length>=4)return agent.outcomes;const fn=TAILORED[agent.id];return fn?fn(co(),state.biz||'your business'):agent.outcomes;}
  // An agent's details open as the dashboard's side peek (Marketplace AgentPeek.tsx): portrait,
  // name and line up top, what it will do, its connectors and hand-offs, Install at the foot.
  function showAgent(id){const agent=agentById(id);if(!agent)return;const tailoredLead=state.team?.lines?.[agent.id]?.does||'';const backdrop=document.createElement('div');backdrop.className='modal-backdrop dx-peek-wrap';backdrop.innerHTML=`<aside class="dx-peek" role="dialog" aria-modal="true" aria-labelledby="agent-title"><header class="dx-peek-h"><img class="dx-peek-av" src="${escapeHtml(state.marketImages[agent.id]||agent.portrait)}" alt=""><div class="dx-peek-t"><h2 id="agent-title">${agent.name}</h2><p>${escapeHtml(agent.team)}</p></div><button class="close dx-peek-x" aria-label="Close agent profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></header><div class="dx-peek-body"><p class="dx-peek-sum">${agent.summary}</p><section><h3>What it will do for ${escapeHtml(co())}</h3><p class="tailored-note"><span class="tailored-pill">Tailored</span>Written for a ${escapeHtml(state.biz||'business')}${state.industry&&state.industry!==OTHER?` in ${escapeHtml(state.industry.toLowerCase())}`:''}.${tailoredLead?` <b>${escapeHtml(tailoredLead)}</b>`:''}</p><div class="checks">${tailoredOutcomes(agent).map(o=>`<div class="check"><i>✓</i><span>${escapeHtml(o)}</span></div>`).join('')}</div></section><section>${mcpSection(escapeHtml(agent.name),agent.mcps,AGENT_CATS[agent.base||agent.id])}</section><section><h3>Works well with</h3><p>Agents that share hand-offs with ${agent.name} — hatch them together as a team.</p><div class="mate-row">${matesFor(agent).map(mid=>{const m=agentById(mid);if(!m)return '';const av=state.marketImages[m.id]||m.portrait;return `<button class="mate" data-mate="${m.id}"><span class="mate-ava"><img src="${escapeHtml(av)}" alt=""></span><span class="mate-meta"><b>${m.name}</b><i>${m.team}</i></span></button>`;}).join('')}</div></section></div><footer class="dx-peek-f">${peekFooter(agent)}</footer></aside>`;document.body.appendChild(backdrop);const close=()=>backdrop.remove();backdrop.querySelector('.close').onclick=close;backdrop.querySelectorAll('[data-mate]').forEach(b=>b.onclick=()=>{close();showAgent(b.dataset.mate);});backdrop.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{close();addAgent(b.dataset.add);});backdrop.onclick=e=>{if(e.target===backdrop)close()};document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc)}},{once:true});}
  function celebrate(){const c=document.createElement('div');c.className='confetti';for(let i=0;i<38;i++){const s=document.createElement('span');s.style.left=`${Math.random()*100}%`;s.style.background=['#216bac','#c1dce8','#ffb36b','#59c6ad'][i%4];s.style.animationDelay=`${Math.random()*.5}s`;c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),2400)}

  let activeRec=null;
  function startDictation(btn){
    const target=document.getElementById(btn.dataset.mic);
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR||!target){btn.title='Voice input is not supported in this browser';btn.classList.add('mic-off');return;}
    if(activeRec){try{activeRec.stop();}catch(e){} return;}
    try{
      const rec=new SR();activeRec=rec;rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=1;
      btn.classList.add('mic-live');
      rec.onresult=e=>{const t=e.results[0][0].transcript;target.value=(target.value.trim()?target.value.trim()+' ':'')+t;target.focus();};
      rec.onerror=()=>{btn.title='Microphone unavailable';};
      rec.onend=()=>{btn.classList.remove('mic-live');activeRec=null;};
      rec.start();
    }catch(e){btn.classList.remove('mic-live');activeRec=null;}
  }

  // ---------- Reference: drop a photo, or paste a website for its brand colours ----------
  const hasReference = () => !!(state.refPhoto || state.brand);
  // What the portrait proxy gets alongside the brief. Images are already downscaled.
  function inspiration(){
    if(!hasReference()) return undefined;
    const b=state.brand;
    return {photo:state.refPhoto||undefined,brand:b?{name:b.name,colors:b.colors,logo:b.logo||undefined,hero:b.hero||undefined}:undefined};
  }
  const loadImg = src => new Promise((ok,bad)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=bad;im.src=src;});
  // Shrink to `max` px on the long edge so a phone photo doesn't ship 8 MB to the proxy.
  async function downscale(src,max=768,jpeg=false,quality=.86){
    try{
      const im=await loadImg(src);const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));
      const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));
      const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);
      return c.toDataURL(typeof jpeg==='string'?jpeg:jpeg?'image/jpeg':'image/png',quality);
    }catch(e){return src;}
  }
  // Remove the sampled chroma backdrop while preserving neutral/white character parts.
  async function keyOut(src,key){
    const im=await loadImg(src);const c=document.createElement('canvas');
    c.width=im.naturalWidth;c.height=im.naturalHeight;
    const g=c.getContext('2d');g.drawImage(im,0,0);
    const pixels=g.getImageData(0,0,c.width,c.height),d=pixels.data;
    const keyness=i=>key==='green'?d[i+1]-Math.max(d[i],d[i+2]):Math.min(d[i],d[i+2])-d[i+1];
    const border=[];
    for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
      if(x===0||y===0||x===c.width-1||y===c.height-1)border.push(keyness((y*c.width+x)*4));
    }
    border.sort((a,b)=>a-b);
    const mid=Math.floor(border.length/2),mBg=border.length%2?border[mid]:(border[mid-1]+border[mid])/2;
    if(mBg<60)return src;
    for(let i=0;i<d.length;i+=4){
      const m=keyness(i),alpha=1-Math.max(0,Math.min(1,(m-.3*mBg)/(.5*mBg)));
      d[i+3]=Math.round(d[i+3]*alpha);
      if(m>0){if(key==='green')d[i+1]=Math.max(0,d[i+1]-m);
        else{d[i]=Math.max(0,d[i]-m);d[i+2]=Math.max(0,d[i+2]-m);}}
    }
    g.putImageData(pixels,0,0);return c.toDataURL('image/png');
  }
  const keyCache=new Map();
  async function pickKey(ref){
    const id=imageKey(ref);if(keyCache.has(id))return keyCache.get(id);
    const im=await loadImg(await downscale(ref,64));const c=document.createElement('canvas');
    c.width=im.naturalWidth;c.height=im.naturalHeight;
    const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;
    let total=0,pink=0;
    for(let i=0;i<d.length;i+=4){
      if(d[i+3]<128||Math.min(d[i],d[i+1],d[i+2])>230)continue;
      total++;if(Math.min(d[i],d[i+2])-d[i+1]>40)pink++;
    }
    const key=pink>total*.01?'green':'magenta';keyCache.set(id,key);return key;
  }
  // Failed keying leaves the original portrait available rather than losing a card.
  async function keyedImage(params,key){
    const img=await fetchImage({...params,bg:key});if(!img)return img;
    try{return await keyOut(img,key);}catch(e){return img;}
  }
  // Dominant non-grey colours of an image (logo pixels beat CSS guesses for the true brand colour).
  async function dominantColors(src,n=3){
    try{
      const im=await loadImg(src);const c=document.createElement('canvas');const S=48;c.width=S;c.height=S;
      const ctx=c.getContext('2d');ctx.drawImage(im,0,0,S,S);const d=ctx.getImageData(0,0,S,S).data;
      const groups=[];
      for(let i=0;i<d.length;i+=4){
        const a=d[i+3];if(a<128)continue;const r=d[i],g=d[i+1],b=d[i+2];
        const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/510,sat=mx===mn?0:(mx-mn)/(1-Math.abs(2*l-1))/255;
        if(l<.13||l>.9||sat<.22)continue;
        const g2=groups.find(x=>Math.hypot(x.r-r,x.g-g,x.b-b)<42);
        if(g2){g2.n++;}else groups.push({r,g,b,n:1});
      }
      return groups.sort((a,b)=>b.n-a.n).slice(0,n).map(x=>'#'+[x.r,x.g,x.b].map(v=>v.toString(16).padStart(2,'0')).join(''));
    }catch(e){return [];}
  }
  const mergeColors=(...lists)=>{const out=[];lists.flat().forEach(h=>{if(!h)return;const rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));if(!out.some(o=>Math.hypot(o.rgb[0]-rgb[0],o.rgb[1]-rgb[1],o.rgb[2]-rgb[2])<42))out.push({h,rgb});});return out.slice(0,5).map(o=>o.h);};
  async function attachPhoto(file){
    if(!file||!/^image\//.test(file.type)){state.refError='That file isn’t an image.';renderReference();return;}
    state.refError='';state.refBusy=true;renderReference();
    try{
      const raw=await new Promise((ok,bad)=>{const r=new FileReader();r.onload=()=>ok(String(r.result));r.onerror=bad;r.readAsDataURL(file);});
      state.refPhoto=await downscale(raw,768,true);
    }catch(e){state.refError='We couldn’t read that image.';}
    state.refBusy=false;renderReference();
  }
  async function attachWebsite(url){
    url=String(url||'').trim();if(!url)return;
    state.refError='';state.refBusy=true;renderReference();
    try{
      const res=await fetch(brandEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url})});
      const body=await res.json().catch(()=>({}));
      if(!res.ok||!body||!body.name)throw new Error((body&&body.error)||'lookup failed');
      const logo=body.logo?await downscale(body.logo,512):'';
      const hero=body.hero?await downscale(body.hero,768,true):'';
      const fromLogo=logo?await dominantColors(logo,3):[];
      state.brand={url:body.url||url,name:body.name,description:body.description||'',colors:mergeColors(fromLogo,body.colors||[]),logo,hero};
      if(!state.company)state.company=body.name;
    }catch(e){state.refError=(e&&e.message&&!/failed to fetch|lookup failed/i.test(e.message))?e.message:'We couldn’t read that website — try another address, or drop a screenshot of it instead.';}
    state.refBusy=false;renderReference();
  }
  function referenceBlock(){
    const b=state.brand;
    const cards=[
      state.refPhoto?`<div class="ref-card"><img src="${escapeHtml(state.refPhoto)}" alt="Reference photo"><div class="ref-card-body"><strong>Photo</strong><span>The robot will take after this person</span></div><button type="button" class="ref-x" data-ref-remove="photo" aria-label="Remove photo">×</button></div>`:'',
      b?`<div class="ref-card">${b.logo?`<img src="${escapeHtml(b.logo)}" alt="" class="ref-logo">`:(b.hero?`<img src="${escapeHtml(b.hero)}" alt="">`:`<div class="ref-glyph">◇</div>`)}<div class="ref-card-body"><strong>${escapeHtml(b.name)}</strong><span class="ref-swatches">${b.colors.length?b.colors.map(c=>`<i style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></i>`).join(''):'No brand colours found — we’ll work from the logo'}</span></div><button type="button" class="ref-x" data-ref-remove="brand" aria-label="Remove website">×</button></div>`:''
    ].join('');
    return `<label class="field-label">Reference <span class="opt">optional</span></label><div class="ref-wrap" id="ref-wrap">
      <div class="ref-zone${state.refBusy?' is-busy':''}" id="ref-zone">
        <input type="file" id="ref-file" accept="image/*" hidden>
        <div class="ref-drop" tabindex="0" role="button" aria-label="Add a photo"><span class="ref-ico">📷</span><div><strong>Drop in a photo</strong> of someone, or <button type="button" class="ref-browse" data-ref-browse>browse</button> — pasting works too<br><span class="ref-sub">We’ll hatch a robot version of them.</span></div></div>
        <div class="ref-or">or</div>
        <div class="ref-url"><span class="ref-ico">🌐</span><input type="text" id="ref-url" placeholder="Paste a website — e.g. tanssu.com" autocomplete="off" aria-label="Website address" value="${escapeHtml(state.brand?'':(state.website||''))}" ${state.refBusy?'disabled':''}><button type="button" class="btn btn-secondary ref-go" data-ref-go ${state.refBusy?'disabled':''}>${state.refBusy?'Reading…':'Use its brand'}</button></div>
        <div class="ref-sub ref-url-sub">We’ll pull its brand colours and logo and match the look.</div>
      </div>
      ${state.refError?`<div class="ref-error">${escapeHtml(state.refError)}</div>`:''}
      ${cards?`<div class="ref-cards">${cards}</div>`:''}
    </div>`;
  }
  // Re-render just the reference block so typing in the other fields is never lost.
  function renderReference(){
    const wrap=document.getElementById('ref-wrap');if(!wrap)return;
    const urlIn=document.getElementById('ref-url');const typed=urlIn?urlIn.value:'';
    const tmp=document.createElement('div');tmp.innerHTML=referenceBlock();
    wrap.replaceWith(tmp.querySelector('#ref-wrap'));
    const again=document.getElementById('ref-url');if(again&&!state.brand)again.value=typed;
    bindReference();
  }
  let pasteBound=false;
  function bindReference(){
    const zone=document.getElementById('ref-zone');if(!zone)return;
    const file=document.getElementById('ref-file');const drop=zone.querySelector('.ref-drop');
    root.querySelectorAll('[data-ref-browse]').forEach(b=>b.onclick=e=>{e.stopPropagation();file.click();});
    file.onchange=()=>{if(file.files&&file.files[0])attachPhoto(file.files[0]);};
    drop.onclick=e=>{if(!e.target.closest('button'))file.click();};
    drop.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===drop){e.preventDefault();file.click();}};
    zone.ondragover=e=>{e.preventDefault();zone.classList.add('is-over');};
    zone.ondragleave=()=>zone.classList.remove('is-over');
    zone.ondrop=e=>{e.preventDefault();zone.classList.remove('is-over');
      const f=e.dataTransfer.files&&e.dataTransfer.files[0];if(f){attachPhoto(f);return;}
      const t=(e.dataTransfer.getData('text/uri-list')||e.dataTransfer.getData('text/plain')||'').trim();
      if(/^https?:\/\//i.test(t)){const u=document.getElementById('ref-url');if(u)u.value=t;attachWebsite(t);}};
    const go=()=>{const u=document.getElementById('ref-url');if(u&&u.value.trim())attachWebsite(u.value);};
    root.querySelectorAll('[data-ref-go]').forEach(b=>b.onclick=go);
    const urlIn=document.getElementById('ref-url');if(urlIn)urlIn.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go();}};
    root.querySelectorAll('[data-ref-remove]').forEach(b=>b.onclick=()=>{if(b.dataset.refRemove==='photo')state.refPhoto='';else state.brand=null;state.refError='';renderReference();});
    if(!pasteBound){pasteBound=true;document.addEventListener('paste',e=>{
      if(!document.getElementById('ref-zone'))return;
      const items=[...((e.clipboardData&&e.clipboardData.items)||[])];const img=items.find(i=>i.type&&i.type.startsWith('image/'));
      if(img){e.preventDefault();attachPhoto(img.getAsFile());}
    });}
  }
  const sleep = ms => new Promise(r=>setTimeout(r,ms));
  async function fetchImage(params){
    if(!usePortraits||VIEW_ONLY) return null;
    // Up to 3 attempts: a single cold start / provider hiccup must not cost a prospect
    // their design (a failed hero portrait cascades into blob avatars + mismatched market).
    for(let attempt=0;attempt<3;attempt++){
      if(attempt) await sleep(900*attempt);
      try{
        const res = await fetch(portraitEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(params)});
        const body = await res.json().catch(()=>({}));
        if(res.ok && body && body.image) return String(body.image);
        if(res.status===400) break; // bad input won't improve with retries
      }catch(e){/* retry */}
    }
    return null;
  }
  async function fetchPortrait(variant){
    // Pinned avatars (config.bakedImages) win — lets a page show fixed designs or work
    // offline (e.g. a published artifact where external calls are blocked).
    const baked = Array.isArray(config.bakedImages) ? config.bakedImages[variant] : null;
    if(baked) return String(baked);
    const context = state.biz ? `an agent at a ${state.biz} company` : '';
    return fetchImage({brief:designBrief(variant),name:state.name,role:context,company:co(),industry:industryLabel,variant,inspiration:inspiration()});
  }
  // A dashboard card keeps only the outfit and props; the proxy supplies the chroma backdrop.
  function cardRole(name,scene,keyed=false){
    const kit=[];
    for(let part of String(scene||'').replace(/^It is an? [^,]*? agent,? /i,'').split(/,\s*/)){
      if(kit.length&&!/^(and )?(wearing|holding|carrying|with|dressed)\b/i.test(part))break;
      const stop=part.search(/ (and )?(standing|sitting|seated|leaning|perched|floating|walking|sprinting|counting|pointing|swinging|stamping|shouting|in|at|on|inside|along|above|under|behind|beside|surrounded)\b/i);
      if(stop>0)part=part.slice(0,stop);
      if(/^(wearing|holding|carrying|with|dressed|and )/i.test(part))kit.push(part.trim());
    }
    return `It is ${name}${kit.length?`, ${kit.join(', ')}`:''}. ${keyed?'':'Plain solid white background: no room, desk, furniture, screens or scenery, just the character, full body and centred, like the original design. '}Keep it simple, at most one small prop.`;
  }

  // Re-skin every marketplace agent in the chosen look, each dressed for its own job.
  // Cheap fingerprint of a data URI — enough to tell one hatched character from another.
  function imageKey(src){src=String(src||'');let h=5381;for(let i=0;i<src.length;i+=7)h=((h*33)^src.charCodeAt(i))>>>0;return src.length+':'+h.toString(36);}
  const drawing=new Set();   // portraits being drawn right now
  async function generateMarket(){
    if(state.marketStarted) return;
    const baked = config.bakedMarket||{};
    const useLive = usePortraits && config.marketPortraits!==false && state.variant!==null;
    if(!useLive && !Object.keys(baked).length) return;   // nothing to hatch; cards keep mascot
    state.marketStarted = true;
    marketFailed.clear();   // every (re)start of the drawing gets a fresh try
    // Don't draw the stock team and then redraw it: give the research a moment to land first.
    // (marketWaiting stops teamLanded starting a second run meanwhile — this one picks the team up.)
    marketWaiting=true;try{for(let w=0;state.teamBusy&&w<60;w++)await sleep(500);}finally{marketWaiting=false;}
    // Every catalog agent gets a portrait in the hatched character's style — recommended
    // six first, the rest right behind — so no card ever mixes in off-style stock art.
    const agents = rankAgents().map(r=>r.agent);
    const started = Date.now();
    // Always re-dress the SAME hatched character: use the chosen design as the edit
    // reference, falling back to any hatched design rather than generating strangers.
    const ref = state.selectedImage || ((state.slots.find(s=>s&&s.image)||{}).image) || '';
    // Portraits are re-dressings of ONE character. If the prospect went back and picked a
    // different design (or hatched again), anything made for the previous character is stale —
    // drop it so no card keeps an older robot.
    const refKey=imageKey(ref);
    if(state.marketRefKey&&state.marketRefKey!==refKey){state.marketImages={};}
    state.marketRefKey=refKey;
    const key=ref?await pickKey(ref).catch(()=>'magenta'):'magenta';
    const hero=async()=>{
      if(state.marketImages._hero||!useLive||!ref)return;
      const img=await keyedImage({brief:state.look,name:state.name,role:`It is ${state.name}, exactly as in the reference: same outfit and props, nothing added or removed.`,image:ref,variant:state.variant||0},key);
      if(!img)return;
      state.marketImages._hero=img;saveSession();
      const thumb=root.querySelector('[data-thumb="__you"]');
      if(thumb)thumb.innerHTML=`<img src="${escapeHtml(img)}" alt="${escapeHtml(state.name)}">`;
    };
    const draw=async (agent,idx)=>{
      if(drawing.has(agent.id))return;drawing.add(agent.id);
      try{
      let img = state.marketImages[agent.id] || baked[agent.id];
      if(!img && useLive) img = await keyedImage({brief:state.look,name:agent.name,role:cardRole(agent.name,agent.scene,true),image:ref,company:co(),industry:industryLabel,variant:state.variant||0},key);
      const minMs=1100+idx*500;const wait=Math.max(0,minMs-(Date.now()-started));if(wait)await sleep(wait);  // let the loader show
      if(!img){marketFailed.add(agent.id);const thumb=root.querySelector(`[data-thumb="${agent.id}"]`);if(thumb){thumb.innerHTML=`<img src="${agent.portrait}" alt="${escapeHtml(agent.name)}">`;thumb.classList.remove('is-loading');}return;}
      state.marketImages[agent.id]=img;saveSession();
      const thumb = root.querySelector(`[data-thumb="${agent.id}"]`);
      if(thumb){thumb.innerHTML=`<img src="${escapeHtml(img)}" alt="${escapeHtml(agent.name)}">`;thumb.classList.remove('is-loading');thumb.classList.add('is-generated');}
      }finally{drawing.delete(agent.id);}
    };
    await Promise.all([hero(),...agents.slice(0,10).map(draw)]);
    await Promise.all(agents.slice(10).map((a,i)=>draw(a,i+10)));
    // Then the six "Other profiles" for the Chats sidebar, same character, each in its own
    // costume. A failed call settles on the prospect's own avatar — never a stranger.
    await Promise.all(EXTRA_PROFILES.map(async p=>{
      let img=state.marketImages[p.id]||baked[p.id];
      if(!img&&useLive) img=await keyedImage({brief:state.look,name:p.name,role:cardRole(p.name,p.scene,true),image:ref,company:co(),industry:industryLabel,variant:state.variant||0},key);
      state.marketImages[p.id]=img||state.selectedImage||p.portrait;saveSession();
      root.querySelectorAll(`[data-xav="${p.id}"]`).forEach(el=>{el.src=state.marketImages[p.id];el.classList.remove('egg');});
    }));
    // The dashboard is fully drawn — hand the prospect their character to keep, once per hatch.
    if(!state.downloadOffered&&state.selectedImage&&state.step>=4){state.downloadOffered=true;saveSession();downloadPop();}
  }
  // ---------- Download your image: the hatched character as a PNG the prospect keeps ----------
  // Pops once when the dashboard finishes generating (and from the footer any time after).
  // `downloadFiles()` is the attachment list — the dashboard's JSON creation script will join
  // the PNG here as a second entry.
  const fileSlug=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60);
  async function toPng(src){
    const im=await loadImg(src);const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
    c.getContext('2d').drawImage(im,0,0);
    return await new Promise((ok,bad)=>c.toBlob(b=>b?ok(b):bad(new Error('no png')),'image/png'));
  }
  function saveBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);}
  function downloadFiles(){
    const base=fileSlug(state.name)||'your-agent';
    return [{id:'image',name:`${base}.png`,kind:'PNG image',detail:`${state.name||'Your agent'}, the character you hatched`,
      make:()=>toPng(state.selectedImage)}];
  }
  function downloadPop(){
    if(!state.selectedImage)return;
    document.querySelectorAll('.dl-backdrop').forEach(b=>b.remove());
    const files=downloadFiles();
    const backdrop=document.createElement('div');backdrop.className='modal-backdrop dl-backdrop';
    backdrop.innerHTML=`<section class="modal dl-modal" role="dialog" aria-modal="true" aria-labelledby="dl-title"><div class="modal-top"><div><span class="eyebrow">Your dashboard is ready</span><h2 id="dl-title">Download your image</h2></div><button class="close" aria-label="Close">×</button></div>
      <div class="dl-hero"><img src="${escapeHtml(state.selectedImage)}" alt="${escapeHtml(state.name||'Your agent')}"></div>
      <p class="dl-lead">Keep ${escapeHtml(state.name||'your agent')} — use the picture anywhere you like.</p>
      <ul class="dl-files">${files.map(f=>`<li class="dl-file"><span class="dl-ic">${ci.download}</span><div class="dl-meta"><b>${escapeHtml(f.name)}</b><i>${escapeHtml(f.kind)} · ${escapeHtml(f.detail)}</i></div><button type="button" class="btn btn-primary dl-get" data-dl="${f.id}">Download</button></li>`).join('')}</ul></section>`;
    document.body.appendChild(backdrop);
    const close=()=>{backdrop.remove();document.removeEventListener('keydown',esc);};
    const esc=e=>{if(e.key==='Escape')close();};
    document.addEventListener('keydown',esc);
    backdrop.querySelector('.close').onclick=close;
    backdrop.onclick=e=>{if(e.target===backdrop)close();};
    backdrop.querySelectorAll('[data-dl]').forEach(btn=>btn.onclick=async()=>{
      const f=files.find(x=>x.id===btn.dataset.dl);if(!f||btn.disabled)return;
      const label=btn.textContent;btn.disabled=true;btn.textContent='Preparing…';
      try{saveBlob(await f.make(),f.name);btn.innerHTML=`${ci.check} Downloaded`;}
      catch(e){btn.textContent='Try again';}
      btn.disabled=false;setTimeout(()=>{if(btn.isConnected)btn.textContent=label;},2600);
    });
    backdrop.querySelector('.dl-get')?.focus({preventScroll:true});
  }
  // Exact homepage hero hatch (index.html): egg rocks, crack walks the seam, lid
  // shatters into shards, the design pops out. Runs when each design's image is ready.
  async function generateAgents(){
    if(!hatchesLeft()){hatchPop();return;}
    bumpUsage(HATCH_KEY);   // three images per hatch; three hatches per browser
    const lookTa=document.getElementById('agent-look');if(lookTa&&lookTa.value.trim())state.look=lookTa.value.trim();
    dealDesignAxes();
    state.slots=[null,null,null];state.variant=null;state.selectedImage='';state.marketImages={};state.marketStarted=false;state.marketRefKey='';state.downloadOffered=false;
    if(gated()){wzDir='fwd';state.step=2;state.q=WQ.indexOf('email');}else state.step=3;   // the designs draw while they give their email
    render();if(onEmailQ())document.getElementById('who-email')?.focus();
    await Promise.all([0,1,2].map(hatchOne));
    if(state.step===3&&state.slots.some(s=>s&&s.status==='ready'))celebrate();
    refreshHatchBar();
  }
  const sceneOf=i=>()=>root.querySelector(`.hx6[data-i="${i}"]`);
  const refreshHatchBar=()=>{const bar=root.querySelector('.hatch-actions');if(bar){bar.innerHTML=hatchActionsBar();bind();}};
  // One design: the crack creeps while the model draws, then it hatches. A design the proxy
  // couldn't draw is 'failed' (not saved, not pickable) and its egg offers Try again, which
  // redraws just that one and doesn't count as another hatch.
  async function hatchOne(i){
    crackStart('d'+i,sceneOf(i),true);
    hatching.add(i);const image=await fetchPortrait(i).finally(()=>hatching.delete(i));
    if(!image&&usePortraits&&!VIEW_ONLY){
      crackStop('d'+i);state.slots[i]={status:'failed'};
      const cell=root.querySelector(`.egg-cell[data-egg="${i}"]`);if(cell)cell.outerHTML=eggScene(i);
      bind();refreshHatchBar();return;
    }
    state.slots[i]={status:'ready',image};saveSession();
    let hatched=false;const done=()=>{hatched=true;};
    armHatch(sceneOf(i),'d'+i,image||fallbackAv(),fallbackAv(),done);
    const cell=root.querySelector(`.egg-cell[data-egg="${i}"]`);if(cell)cell.classList.add('is-ready');
    refreshHatchBar();          // selectable the moment the first design is out
    for(let t=0;t<40&&!hatched;t++)await sleep(150);   // cut-out + rush + pop, whichever comes first
  }
  async function retryDesigns(list){
    list.forEach(i=>{state.slots[i]=null;const cell=root.querySelector(`.egg-cell[data-egg="${i}"]`);if(cell)cell.outerHTML=eggScene(i);});
    bind();refreshHatchBar();
    await Promise.all(list.map(hatchOne));
    if(list.some(i=>state.slots[i]&&state.slots[i].status==='ready'))celebrate();
    refreshHatchBar();
  }
  // ---------- Early research: the team is researched while step 1 is still being filled in ----------
  // Research takes ~25s. It used to start on "Next"; now it starts as soon as the business is
  // known (industry picked, or the description has sat still for a moment) and restarts only if
  // the answer really changes, so by the dashboard the researched team has nearly always landed.
  // ---------- Early research: starts the moment the first question is answered ----------
  // The key is the business text and website only: picking an industry tile or typing the
  // company name later doesn't start a second (paid, rate-limited) run; a website does.
  let warmKey='',warmTimer=0,warmRuns=0;let marketWaiting=false;
  const researchKey=()=>[researchText(),state.website].join('|').toLowerCase();
  function startResearch(){
    warmKey=researchKey();warmRuns++;
    // The industry tile comes after this starts, so the first run uses our guess from their words.
    const ind=industryOf(state.industry),industry=ind&&ind.label!==OTHER?ind.label:guessIndustry(state.biz);
    state.researchFor=researchText();
    const connectors=[...new Set(catalog.flatMap(a=>a.mcps).concat(TOOLS.map(t=>t.n)))];
    researchTeam(state.biz,state.researchFor,{industry,connectors}).then(()=>{if(state.teamBusy)return;researchPopDone(state.team);refreshWzTeam();teamLanded();});
    refreshWzTeam();
  }
  // A business picked (a tile, or typed under "Something else"): on to the questions. Research
  // waits for the two tap answers (size, where the time goes) so it knows what to look for.
  function startWizard({bizType,biz,industry}){
    const changed=biz!==state.biz;
    state.bizType=bizType;state.biz=biz;state.industry=industry||guessIndustry(biz)||'';
    if(window.ahTrack)ahTrack('DemoStart');
    if(changed){state.q=0;warmKey='';researchPopStop();}
    clearTimeout(warmTimer);wzDir='fwd';
    state.step=2;state.q=state.q|0;render();
  }
  function wizardTo(qi){wzDir=qi<(state.q|0)?'back':'fwd';state.q=qi;render();const f=root.querySelector('.wz-input');if(f&&!('ontouchstart' in window))f.focus();}
  function wizardNext(){
    const q=WQ[state.q|0];
    if(q==='pains'&&(researchKey()!==warmKey||(!state.teamBusy&&!state.team))&&warmRuns<3){startResearch();if(state.teamBusy)researchPopStart();}
    if(q==='company'){const el=document.getElementById('biz-co');const v=el?el.value.trim():'';if(!v){el?.setAttribute('aria-invalid','true');el?.focus();return;}state.company=v;
      const site=document.getElementById('biz-site');state.website=site?site.value.trim().replace(/^https?:\/\//i,'').replace(/\/.*$/,'').slice(0,120):'';
      if(state.website&&researchKey()!==warmKey&&warmRuns<3)startResearch();}
    if(q==='pains'){const el=document.getElementById('wz-pain-other');const v=el?el.value.trim().slice(0,60):'';if(v&&!(state.pains||[]).includes(v))state.pains=[...(state.pains||[]),v];}
    if(q==='tools'){const el=document.getElementById('wz-tool-other');const v=el?el.value.trim().slice(0,30):'';if(v&&!hasTool(v))state.tools=[...(state.tools||[]),v];}
    if(q==='name'){const el=document.getElementById('agent-name');const v=el?el.value.trim():'';if(!v){el?.setAttribute('aria-invalid','true');el?.focus();return;}state.name=v;}
    if((state.q|0)<WQ.length-1)wizardTo((state.q|0)+1);
  }
  // The landing box's placeholder types out example businesses until they start typing.
  let typeTimer=0;
  function typePlaceholder(el){
    clearTimeout(typeTimer);if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const ex=['a travel agency','a family plumbing business','an online clothing store','a café with two locations','an IT support company','a cleaning company'];
    let w=0,c=0,del=false;
    const tick=()=>{if(!document.body.contains(el)||el.value||document.activeElement===el&&el.value)return;const word=ex[w%ex.length];
      c+=del?-1:1;el.placeholder='e.g. '+word.slice(0,c);
      if(!del&&c>=word.length){del=true;typeTimer=setTimeout(tick,1600);return;}
      if(del&&c<=0){del=false;w++;}
      typeTimer=setTimeout(tick,del?28:60);};
    typeTimer=setTimeout(tick,1200);
  }
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||!/^[1-9]$/.test(e.key))return;
    const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
    const row=root.querySelectorAll('.wz-list > .wz-row:not(.is-write)')[+e.key-1];if(row){e.preventDefault();row.click();}
  });
  function bind(){
    bindWho();
    root.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>{
      const a=el.dataset.action;
      if(a==='back'){if(state.step===3){state.step=2;wzDir='back';state.q=WQ.indexOf('look');render();return;}if(onEmailQ()){wizardTo(WQ.indexOf('look'));return;}if(state.step===2&&(state.q|0)>0){wizardTo((state.q|0)-1);return;}state.step=state.step===2?0:Math.max(0,state.step-1);render()}
      if(a==='wz-next'){wizardNext();return;}
      if(a==='reveal'){reveal();return;}
      if(a==='size-other'){const el=document.getElementById('wz-size-other');const v=el?el.value.trim().slice(0,30):'';if(!v){el?.focus();return;}state.size=v;saveSession();wizardNext();return;}
      if(a==='wz-skip'){const el=document.getElementById('biz-site');if(el)el.value='';wizardNext();return;}
      if(a==='next'){state.step++;render()}
      if(a==='team'){const input=document.getElementById('biz-intro');const text=input?input.value.trim():'';if(!text){input?.focus();input?.setAttribute('aria-invalid','true');return}
        startWizard({bizType:'other',biz:text,industry:''});}
      if(a==='generate'){const input=document.getElementById('agent-name');const name=input?input.value.trim():String(state.name||'').trim();if(!name){if(input){input.focus();input.setAttribute('aria-invalid','true');}else wizardTo(WQ.indexOf('name'));return}state.name=name;const lookTa=document.getElementById('agent-look');state.look=(lookTa&&lookTa.value.trim())||(hasReference()?'a friendly robot mascot':'a friendly rounded robot in blue and white');if(needsResearch())rerunResearch();generateAgents()}
      if(a==='redesign'){if(hatchesLeft()){state.step=2;state.q=WQ.indexOf('look');render()}else hatchPop()}
      if(a==='retry-designs'){retryDesigns(state.slots.map((x,i)=>x&&x.status==='failed'?i:-1).filter(i=>i>=0));return;}
      if(a==='edit-look'){openEditLook()}
      if(a==='own-box'){state.ownBox=true;render();document.getElementById('ci-base')?.focus();}
      if(a==='connect-save'){el.textContent='Connecting…';el.disabled=true;setTimeout(()=>{state.ownBox=false;state.done=true;render();celebrate();},900);}
      if(a==='book'){openBooking(el.dataset.source||'prototype')}
      if(a==='get-started'){startGetStarted(el,el.dataset.source||'prototype')}
      if(a==='download'){downloadPop()}
      if(a==='chat-send'){const box=document.getElementById('chat-box');const t=box?box.value.trim():'';if(!t)return;const i=state.chatActive??8;
        const FREE_TURNS=5;
        const prior=(state.chatExtra[i]||[]).filter(m=>m[0]==='me').length;
        const scrollFocus=()=>{const th=document.getElementById('chat-thread');if(th)th.scrollTop=th.scrollHeight;document.getElementById('chat-box')?.focus()};
        if(!unlimited()&&prior>=FREE_TURNS){state.chatExtra[i]=(state.chatExtra[i]||[]).concat([['me',t],['pay','Please pay for your agent in order to continue talking.']]);render();scrollFocus();return;}
        const history=(state.chatExtra[i]||[]).filter(m=>m[0]==='me'||m[0]==='them').map(m=>({role:m[0]==='me'?'user':'assistant',content:m[1]}));
        state.chatExtra[i]=(state.chatExtra[i]||[]).concat([['me',t]]);state.chatTyping[i]=true;render();scrollFocus();
        const agentName=(chatProfiles().all[i]||{}).name||state.name||'your agent';
        fetchChatReply(t,agentName,history,prior+1).then(reply=>{state.chatTyping[i]=false;state.chatExtra[i]=(state.chatExtra[i]||[]).concat([['them',reply]]);if(state.tab==='chats'){render();scrollFocus();}});
      }
      if(a==='market'){if(gated()){nudgeWho();return;}
        // No explicit pick → default to the first design that actually has an image, and
        // always fall back to ANY generated image so the avatar/logo/market ref never go blank.
        if(state.variant===null){const i=state.slots.findIndex(s=>s&&s.image);state.variant=i>=0?i:0}
        const s=state.slots[state.variant];
        state.selectedImage=(s&&s.image)||state.selectedImage||((state.slots.find(x=>x&&x.image)||{}).image)||'';
        document.querySelectorAll('.confetti').forEach(c=>c.remove());if(window.ahTrack)ahTrack('DemoComplete');state.step=4;render();generateMarket()}
      if(a==='reset'){researchPopStop();clearTimeout(warmTimer);warmKey='';warmRuns=0;state.q=0;state.bizType='';state.size='';state.pains=[];state.step=0;state.you='';state.email='';state.optIn=false;state.optInAt='';state.contactSaved=false;state.emailVerified=null;state.emailProof='';state.codeSent='';state.verifyTicket='';state.lastCodeFor='';state.name='';state.company='';state.biz='';state.industry='';state.website='';state.tools=[];state.toolsOpen=false;state.look='';state.team=null;state.teamBusy=false;state.refPhoto='';state.brand=null;state.refBusy=false;state.refError='';state.slots=[];state.variant=null;state.selectedImage='';state.done=false;state.ownBox=false;state.marketImages={};state.marketStarted=false;state.added=[];state.tab='profiles';state.chatActive=0;state.chatExtra={};state.chatTyping={};state.editUses=0;state.downloadOffered=false;state.profiles=[];state.sid='';state.startedAt=0;notifHidden=false;drawNotifs();clearSession();state.merch={robot:'__you',product:'tee',color:0,size:'S',qty:1,basket:[],note:false};document.querySelectorAll('.confetti').forEach(c=>c.remove());render()}
    });
    root.querySelectorAll('[data-egg-retry]').forEach(b=>b.onclick=e=>{e.stopPropagation();retryDesigns([+b.dataset.eggRetry]);});
    root.querySelectorAll('[data-egg]').forEach(el=>{
      // Select a design the moment it's hatched — direct DOM updates only, so picking
      // one egg never restarts the others' hatch animations.
      const pick=()=>{const i=+el.dataset.egg;const s=state.slots[i];if(!s||s.status!=='ready')return;
        if(gated()){nudgeWho();return;}
        state.variant=i;state.selectedImage=s.image||'';
        root.querySelectorAll('[data-egg]').forEach(c=>{const on=+c.dataset.egg===i;c.classList.toggle('selected',on);c.setAttribute('aria-pressed',on)});
        const bar=root.querySelector('.hatch-actions');if(bar){bar.innerHTML=hatchActionsBar();bind();}};
      el.onclick=pick;
      el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}};
    });
    const prompt=document.getElementById('wz-prompt');if(prompt){prompt.onsubmit=e=>{e.preventDefault();root.querySelector('[data-action="team"]')?.click();};}
    const bi=document.getElementById('biz-intro');if(bi){bi.oninput=()=>bi.removeAttribute('aria-invalid');}
    root.querySelectorAll('.wz-form:not(#who-card)').forEach(f=>f.onsubmit=e=>{e.preventDefault();wizardNext();});
    root.querySelectorAll('[data-biz-type]').forEach(b=>b.onclick=()=>{const id=b.dataset.bizType;
      if(id==='other'){const f=document.getElementById('wz-prompt');if(f){f.hidden=false;b.classList.add('is-on');const i=document.getElementById('biz-intro');i.focus();typePlaceholder(i);}return;}
      const t=BIZ_TYPES.find(x=>x.id===id);if(t)startWizard({bizType:t.id,biz:t.biz,industry:t.ind});});
    root.querySelectorAll('[data-size]').forEach(t=>t.onclick=()=>{state.size=t.dataset.size;root.querySelectorAll('[data-size]').forEach(x=>{const on=x===t;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on);});saveSession();setTimeout(()=>wizardNext(),180);});
    root.querySelectorAll('[data-pain]').forEach(t=>t.onclick=()=>{const p=t.dataset.pain;const on=!(state.pains||[]).includes(p);state.pains=on?[...(state.pains||[]),p]:(state.pains||[]).filter(x=>x!==p);t.classList.toggle('is-on',on);t.setAttribute('aria-pressed',on);const go=root.querySelector('.wz-go');if(go)go.textContent=state.pains.length?'Continue':'Skip for now';saveSession();});
    root.querySelectorAll('[data-tool-tile]').forEach(t=>t.onclick=()=>{const n=t.dataset.toolTile;const on=!hasTool(n);state.tools=on?[...(state.tools||[]),n]:(state.tools||[]).filter(x=>x.toLowerCase()!==n.toLowerCase());t.classList.toggle('is-on',on);t.setAttribute('aria-pressed',on);const go=root.querySelector('.wz-go');const k=state.tools.length;if(go)go.textContent=k?`Continue with ${k} system${k===1?'':'s'}`:'Skip';saveSession();});
    const painOther=document.getElementById('wz-pain-other');if(painOther)painOther.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const v=painOther.value.trim().slice(0,60);if(v&&!(state.pains||[]).includes(v)){state.pains=[...(state.pains||[]),v];saveSession();render();document.getElementById('wz-pain-other')?.focus();}}};
    const sizeOther=document.getElementById('wz-size-other');if(sizeOther)sizeOther.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();root.querySelector('[data-action="size-other"]')?.click();}};
    root.querySelectorAll('.wz-chip').forEach(c=>c.addEventListener('click',()=>setTimeout(()=>{saveSession();render();},0)));
    const other=document.getElementById('wz-tool-other');if(other)other.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const v=other.value.trim().slice(0,30);if(v&&!hasTool(v)){state.tools=[...(state.tools||[]),v];render();document.getElementById('wz-tool-other')?.focus();}}};
    root.querySelectorAll('[data-name-idea]').forEach(b=>b.onclick=()=>{const el=document.getElementById('agent-name');if(el)el.value=b.dataset.nameIdea;state.name=b.dataset.nameIdea;wizardNext();});
    root.querySelectorAll('[data-look]').forEach(t=>t.onclick=()=>{const l=LOOKS[+t.dataset.look];state.look=lookFor(l);root.querySelectorAll('[data-look]').forEach(x=>{const on=x===t;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on);});const ta=document.getElementById('agent-look');if(ta)ta.value='';saveSession();});
    const lookTa=document.getElementById('agent-look');if(lookTa)lookTa.addEventListener('input',()=>{if(lookTa.value.trim())root.querySelectorAll('[data-look]').forEach(x=>{x.classList.remove('is-on');x.setAttribute('aria-pressed','false');});});
    ['biz-co','agent-name'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>el.removeAttribute('aria-invalid'));});
    bindReference();
    root.querySelectorAll('[data-create]').forEach(el=>el.onclick=()=>openCreateMenu(el));
    root.querySelectorAll('[data-profile]').forEach(el=>{const p=state.profiles.find(q=>q.id===el.dataset.profile);if(!p||p.status!=='complete')return;el.onclick=()=>showProfile(p);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showProfile(p)}};});
    root.querySelectorAll('[data-merch-robot]').forEach(el=>el.onclick=()=>{state.merch.robot=el.dataset.merchRobot;render();});
    root.querySelectorAll('[data-merch-prod]').forEach(el=>el.onclick=()=>{state.merch.product=el.dataset.merchProd;state.merch.size=el.dataset.merchProd==='hat'?'One size':'S';render();});
    root.querySelectorAll('[data-merch-color]').forEach(el=>el.onclick=()=>{state.merch.color=+el.dataset.merchColor;render();});
    root.querySelectorAll('[data-merch-size]').forEach(el=>el.onclick=()=>{state.merch.size=el.dataset.merchSize;render();});
    root.querySelectorAll('[data-merch-qty]').forEach(el=>el.onclick=()=>{state.merch.qty=Math.max(1,state.merch.qty + +el.dataset.merchQty);render();});
    root.querySelectorAll('[data-merch-add]').forEach(el=>el.onclick=()=>{const m=state.merch;const p=MERCH_PRODUCTS.find(x=>x.id===m.product);if(!p||p.price===null)return;m.basket.push({prod:p.id,name:p.name,price:p.price,size:m.size,qty:m.qty,color:p.id==='hat'?'#16150F':MERCH_COLORS[m.color][1],colorName:p.id==='hat'?'Black':MERCH_COLORS[m.color][0],img:merchRobotImg()});m.qty=1;render();});
    root.querySelectorAll('[data-merch-checkout]').forEach(el=>el.onclick=()=>{state.merch.note=true;render();});
    root.querySelectorAll('[data-hatch5]').forEach(el=>el.onclick=()=>{el.classList.remove('run');void el.offsetWidth;el.classList.add('run');});
    root.querySelectorAll('[data-mic]').forEach(btn=>btn.onclick=()=>startDictation(btn));
    root.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>{
      const k=el.dataset.tab;
      if(LOCKED_TABS[k]){state.lockNote=k;render();clearTimeout(lockNoteTimer);lockNoteTimer=setTimeout(()=>{state.lockNote='';render();},2600);return;}
      state.tab=k;state.pickerOpen=false;render();
    });
    // A chat row (the agent picker, Home's "what next" options) opens that agent's chat.
    root.querySelectorAll('[data-chat]').forEach(el=>{const go=()=>{state.chatActive=+el.dataset.chat;state.pickerOpen=false;if(el.dataset.tab)state.tab=el.dataset.tab;render();};el.onclick=go;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});
    root.querySelectorAll('[data-dx-fold]').forEach(el=>el.onclick=()=>{state.sideFold={...(state.sideFold||{}),[foldKind()]:!sideFolded()};render();});
    root.querySelectorAll('[data-dx-newchat]').forEach(el=>el.onclick=()=>{state.tab='chats';state.pickerOpen=false;render();document.getElementById('chat-box')?.focus();});
    root.querySelectorAll('[data-dx-picker]').forEach(el=>el.onclick=()=>{state.pickerOpen=!state.pickerOpen;render();document.getElementById('dx-pick-q')?.focus();});
    const pickQ=document.getElementById('dx-pick-q');if(pickQ){pickQ.oninput=()=>{const q=pickQ.value.trim().toLowerCase();root.querySelectorAll('.dx-pick-row').forEach(r=>{r.hidden=!!q&&!r.textContent.toLowerCase().includes(q);});};pickQ.onkeydown=e=>{if(e.key==='Escape'){state.pickerOpen=false;render();}};}
    if(root._closePicker)document.removeEventListener('pointerdown',root._closePicker);   // one listener across re-renders
    root._closePicker=e=>{if(state.pickerOpen&&!e.target.closest('.dx-pick')){state.pickerOpen=false;render();}};
    document.addEventListener('pointerdown',root._closePicker);
    // Ideas under an empty chat, and Home's composer, send into the chat like a typed message.
    const sendToChat=(text,agent)=>{if(agent!==undefined)state.chatActive=agent;state.tab='chats';render();const box=document.getElementById('chat-box');if(!box)return;box.value=text;root.querySelector('[data-action="chat-send"]')?.click();};
    root.querySelectorAll('[data-idea]').forEach(el=>el.onclick=()=>sendToChat(el.dataset.idea,el.dataset.ideaAgent!==undefined?+el.dataset.ideaAgent:undefined));
    const homeAsk=document.getElementById('home-ask');
    root.querySelectorAll('[data-dx-home-send]').forEach(el=>el.onclick=()=>{const t=homeAsk?homeAsk.value.trim():'';if(!t){homeAsk?.focus();return;}sendToChat(t,0);});
    if(homeAsk)homeAsk.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();root.querySelector('[data-dx-home-send]')?.click();}};
    root.querySelectorAll('[data-dx-ask]').forEach(el=>el.onclick=()=>homeAsk?.focus());
    const th=document.getElementById('chat-thread');if(th)th.scrollTop=th.scrollHeight;
    const cb=document.getElementById('chat-box');if(cb)cb.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();root.querySelector('[data-action="chat-send"]').click();}};
    const yours=root.querySelector('.dx-card.is-yours');if(yours){yours.style.cursor='pointer';yours.onclick=()=>openEditLook();yours.tabIndex=0;yours.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEditLook()}};}
    root.querySelectorAll('[data-add]').forEach(b=>{b.onclick=e=>{e.stopPropagation();addAgent(b.dataset.add);};b.onkeydown=e=>e.stopPropagation();});
    root.querySelectorAll('[data-agent]').forEach(el=>{el.onclick=()=>showAgent(el.dataset.agent);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showAgent(el.dataset.agent)}};});
    const search=document.getElementById('market-search');if(search)search.oninput=()=>{const q=search.value.trim().toLowerCase();let visible=0;root.querySelectorAll('.dx-card[data-search]').forEach(c=>{const show=!q||c.dataset.search.includes(q);c.hidden=!show;if(show)visible++;});const yours=root.querySelector('.dx-card.is-yours');if(yours)yours.hidden=!!q;root.querySelectorAll('.dx-group').forEach(g=>{const shown=[...g.querySelectorAll('.dx-card')].filter(c=>!c.hidden);g.hidden=!shown.length;const n=g.querySelector('.dx-count');if(n)n.textContent=shown.length;});const empty=document.getElementById('board-empty');if(empty)empty.hidden=visible>0;};
    // Keep what's typed on the create screen in state as it's typed, so Back → Next and a reload
    // (the session snapshot) bring it back. Before, only "Hatch 3 designs" copied it into state.
    [['biz-co','company'],['agent-name','name'],['agent-look','look']].forEach(([id,k])=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{state[k]=el.value;saveSession();});});
  }
  root.dataset.build=BUILD;console.info('Agent Hatchers prototype · build '+BUILD);
  if(VIEW_ONLY)reviewSession();
  // 24 Nov: a tab closed while the team research was still running came back with no team and
  // never asked again, so the prospect kept the stock names for good. Resume it on restore.
  else restoreSession().then(back=>{render();if(back){welcomeBack();if(state.biz&&(!state.team||state.team.source==='fallback'))rerunResearch();if(state.step===4)generateMarket();}});
})();
