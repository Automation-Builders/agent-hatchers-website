import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class PrototypeContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = (ROOT / "app.js").read_text()
        cls.demo = (ROOT / "demo" / "index.html").read_text()
        cls.css = (ROOT / "styles.css").read_text()
        cls.sessions = (ROOT / "sessions.html").read_text()
        cls.session_fn = (ROOT.parent / "portrait-proxy" / "api" / "prototype-session.js").read_text()

    def test_review_mode_is_read_only(self):
        # sessions.html → /prototype/?session=<sid> pours a saved snapshot into the dashboard;
        # it must never write back to the store, IndexedDB, or call the image/chat endpoints.
        # Share mode (/prototype/?share=<token>) rides the same read-only guards via VIEW_ONLY.
        self.assertIn("get('session')", self.app)
        self.assertIn("const VIEW_ONLY=!!(REVIEW_SID||SHARE_TOKEN);", self.app)
        self.assertIn("const captureOn = !VIEW_ONLY &&", self.app)
        self.assertIn("async function writeSession(v){if(VIEW_ONLY)return;", self.app)
        self.assertIn("if(!usePortraits||VIEW_ONLY) return null;", self.app)
        self.assertIn("if(VIEW_ONLY)reviewSession();", self.app)
        self.assertIn(".review-bar", self.css)

    def test_review_of_an_unpicked_hatch_still_shows_a_hero_and_no_stock_robots(self):
        # 21 Sep 2026: a session saved at the design step (three hatched, none picked) opened
        # as a dashboard with a blob hero and stock Hatchy art on every team card. Review must
        # stand up the chosen/first design, say so in the bar, and show still eggs where no
        # team portrait was ever generated.
        review = self.app.split("async function reviewSession(){")[1].split("function welcomeBack(){")[0]
        self.assertIn("state.selectedImage=state.slots[i].image;state.unpicked=true;", review)
        self.assertIn("state.variant=i;", review)
        self.assertIn("never picked one, so this shows design ${state.variant+1}", review)
        self.assertIn("const unhatched=!gen&&VIEW_ONLY;", self.app)
        self.assertIn("unhatched?marketUnhatched:", self.app)
        self.assertIn('class="hatch-loader is-still"', self.app)
        self.assertIn(".hatch-loader.is-still .loader-egg{animation:none", self.css)

    def test_share_links_open_one_session_without_the_key(self):
        # The team mints a token on sessions.html; the prospect's link carries only that token.
        # The public read must never touch the key-gated list/log, and the token must be minted
        # server-side from real randomness.
        self.assertIn("get('share')", self.app)
        self.assertIn("?share=${encodeURIComponent(SHARE_TOKEN)}", self.app)
        self.assertNotIn("ah-sessions-key", self.app.split("if(!share){")[0].split("async function reviewSession(){")[-1])
        self.assertIn("randomBytes(18).toString('base64url')", self.session_fn)
        self.assertIn("const shareTok = clean(req.query && req.query.share, 64);", self.session_fn)
        self.assertIn("if (req.method === 'PATCH')", self.session_fn)
        self.assertIn("logAction('share'", self.session_fn)
        self.assertIn("logAction('view'", self.session_fn)
        self.assertIn("if (prev && prev.share) index.share = prev.share;", self.session_fn)
        self.assertIn("'?share='+encodeURIComponent(s.share.token)", self.sessions)
        self.assertIn("{method:'PATCH'}", self.sessions)
        self.assertIn("data-unshare", self.sessions)
        # the prospect never sees the team's sessions page from a preview
        self.assertNotIn("sessions.html", self.app.split("bar.innerHTML=share")[1].split(":`<span>Reviewing")[0])

    def test_sessions_page_menu_and_audit_trail(self):
        self.assertIn("'?session='+encodeURIComponent(s.sid)", self.sessions)
        self.assertIn('data-del>Delete session', self.sessions)
        self.assertIn("'&by='+encodeURIComponent(by)", self.sessions)
        self.assertIn("kfetch('log=1'", self.sessions)   # #76: the key travels in a header, the query is just log=1
        # the function refuses an anonymous delete and logs deletes + dashboard opens
        self.assertIn("if (!by) { res.status(400)", self.session_fn)
        self.assertIn("logAction('delete'", self.session_fn)
        self.assertIn("logAction('open'", self.session_fn)
        self.assertIn("sessions-log/", self.session_fn)

    def test_deletes_are_soft_and_restorable(self):
        self.assertIn("sessions-trash/", self.session_fn)
        self.assertIn("if (req.method === 'PUT')", self.session_fn)
        self.assertIn("logAction('restore'", self.session_fn)
        self.assertIn("'GET,POST,PUT,PATCH,DELETE,OPTIONS'", self.session_fn)
        self.assertIn("{method:'PUT'}", self.sessions)
        self.assertIn("kfetch('trash=1'", self.sessions)
        self.assertIn("'Undo'", self.sessions)

    def test_every_book_a_call_opens_calendly(self):
        # After meeting their agent the prospect's next step is a real Calendly booking: no
        # dead "Book a call" buttons anywhere in the prototype.
        self.assertNotIn('cta-book" data-noop', self.app)
        self.assertIn("const CALENDLY_URL='https://calendly.com/noah-agenthatchers/30min';", self.app)
        self.assertIn("if(a==='book'){openBooking(el.dataset.source||'prototype')}", self.app)
        for source in ('dashboard', 'share', 'connect', 'connected'):
            self.assertIn(f'data-action="book" data-source="{source}"', self.app)
        self.assertIn("ahTrack('BookCallClick',{source:source||'prototype'})", self.app)
        self.assertIn("e.data.event==='calendly.event_scheduled'", self.app)
        self.assertIn(".book-frame{", self.css)

    def test_team_is_researched_for_the_business_not_picked_from_stock_labels(self):
        # Feedback (Sep 2026): the suggested agents were generic. The first screen now also asks
        # for the website, the proxy researches the business (roles, systems, leaks — web search
        # when it can) before designing six named roles, and every dashboard surface reads the
        # researched names/outcomes/tools/scenes via agentById instead of the stock catalog.
        team_fn = (ROOT.parent / "portrait-proxy" / "api" / "prototype-team.js").read_text()
        research = (ROOT.parent / "portrait-proxy" / "lib" / "team-research.js").read_text()
        self.assertIn('id="biz-site"', self.app)
        self.assertIn("website:state.website||'',tools:state.tools||[],connectors:extra.connectors||[],roster", self.app)
        self.assertIn("researchTeam(state.biz,state.researchFor,{industry,connectors})", self.app)
        # Dec 2026 (build 96): research starts once the two tap answers (team size, where the time
        # goes) are in, and reads them; a changed answer or a new website re-researches (capped).
        self.assertIn("if(q==='pains'&&(researchKey()!==warmKey||(!state.teamBusy&&!state.team))&&warmRuns<3){startResearch();", self.app)
        self.assertIn("const researchKey=()=>[researchText(),state.website].join('|').toLowerCase();", self.app)
        self.assertIn("if(state.website&&researchKey()!==warmKey&&warmRuns<3)startResearch();", self.app)
        self.assertIn("import { normaliseInput, researchTeam } from '../lib/team-research.js';", team_fn)
        self.assertIn("plugins: [{ id: 'web', max_results: 5 }]", research)
        self.assertIn("stockNames.has(name.toLowerCase()) || usedNames.has(name.toLowerCase())) return null;", research)   # a stock label is rejected
        self.assertIn("const agentById=id=>", self.app)
        for surface in ("function showAgent(id){const agent=agentById(id);",
                        "const runningAgents=()=>RUNNING.map(agentById)",
                        "const roster=liveCatalog().map(a=>({name:a.name,summary:a.summary,mcps:a.mcps}));",
                        "return [...eligibleAgents().map(a=>agentById(a.id)),...extraAgents()].map((agent,index)=>",
                        "if(agent.bespoke&&Array.isArray(agent.outcomes)&&agent.outcomes.length>=4)return agent.outcomes;",
                        "${matesFor(agent).map(mid=>"):
            self.assertIn(surface, self.app)
        self.assertNotIn("catalog.find(a=>a.id===id);if(!agent)return;", self.app)
        # the ~20s wait is a console-style card that thinks out loud, cleared on Start over
        self.assertIn("researchPopStart();", self.app)
        self.assertIn("if(state.teamBusy)return;researchPopDone(state.team);refreshWzTeam();teamLanded();", self.app)   # always resolves the card, even on step 1 after Back
        self.assertIn("if(a==='reset'){researchPopStop();", self.app)
        self.assertIn(".rs-pop{position:fixed;", self.css)
        # ten more researched roles for the marketplace ride the same call and the same overlay
        self.assertIn("(Array.isArray(body.more)?body.more:[]).forEach(", self.app)
        self.assertIn("const extraAgents=()=>(state.team&&state.team.extras||[])", self.app)
        self.assertIn("if(agent.extra)score+=5000-index;", self.app)
        self.assertIn('"more": exactly ${MORE_ASK} entries', research)   # #65 asks for a couple spare
        # the researched team survives saving, review and share mode
        self.assertIn("agents:state.team.agents||{},extras:state.team.extras||[]}:null", self.app)
        self.assertIn("['name','company','biz','bizType','size','pains','industry','website','tools','look','team',", self.app)

    def test_demo_is_unlisted_from_search_engines(self):
        self.assertIn('name="robots" content="noindex,nofollow,noarchive"', self.demo)

    def test_flow_contains_every_required_stage(self):
        # revealScreen was merged into hatchScreen (Aug 2026): designs are selected in
        # place as soon as they hatch, so the flow is 5 steps, not 6.
        # Sep 2026: the welcome intro asks what the business does, then goes straight to the
        # create step; the "team we'd hatch" screen was removed (Noah) — index 1 is unused.
        for stage in ("welcome", "nameScreen", "designScreen", "hatchScreen", "marketScreen", "connectScreen"):
            self.assertRegex(self.app, rf"function {stage}\(")
        self.assertNotIn("function revealScreen(", self.app)
        self.assertNotIn("function teamScreen(", self.app)
        self.assertIn("[welcome,welcome,nameScreen,hatchScreen,marketScreen,connectScreen]", self.app)

    def test_every_catalog_agent_has_plain_english_copy(self):
        ids = re.findall(r"\{id:'([a-z]+)',icon:", self.app)
        self.assertGreaterEqual(len(ids), 10)
        plain = re.search(r"const PLAIN=\{(.*?)\n  \};", self.app, re.S).group(1)
        for agent_id in ids:
            self.assertRegex(plain, rf"\n    {agent_id}:\{{does:'[^']+',job:'[^']+',art:'/[^']+\.webp'\}}")

    def test_other_chat_profiles_wear_the_hatched_character(self):
        # The Chats sidebar's "Other profiles" must never show stock art of a different
        # robot: they are generated in the prospect's look (with an egg while hatching).
        self.assertNotIn("[['Bug Destroyer','/hatchy-av-test.webp']", self.app)
        self.assertIn("EXTRA_PROFILES.map(async p=>", self.app)
        self.assertIn("state.marketImages[p.id]=img||state.selectedImage||p.portrait", self.app)

    def test_each_agent_has_exactly_five_outcomes(self):
        outcome_blocks = re.findall(r"outcomes:\[(.*?)\]\}", self.app)
        self.assertGreaterEqual(len(outcome_blocks), 5)
        for block in outcome_blocks:
            self.assertEqual(len(re.findall(r"'[^']+'", block)), 5, block)

    def test_each_agent_has_multiple_mcp_connections(self):
        mcp_blocks = re.findall(r"mcps:\[(.*?)\],outcomes", self.app)
        self.assertGreaterEqual(len(mcp_blocks), 5)
        for block in mcp_blocks:
            self.assertGreaterEqual(len(re.findall(r"'[^']+'", block)), 5, block)

    def test_first_screen_asks_which_tools_and_profiles_lead_with_them(self):
        # The intro asks for the company's tools; both agent modals split connections into
        # "Your tools" then "Other connections available"; the answer is saved and captured.
        self.assertIn("ask:'Which systems does your firm use?'", self.app)
        self.assertIn("const WQ=['size','pains','company','tools','name','look'];", self.app)
        self.assertIn("Other connections available", self.app)
        self.assertEqual(self.app.count("mcpSection("), 3)   # definition + both modals
        self.assertEqual(self.app.count("tools:state.tools||[]"), 4)   # snapshot, capture, profile request, team research
        # Every tool the picker offers has a REAL logo (sprite symbol, inline SVG or a vendored
        # site icon) — never a two-letter monogram — and a known category.
        tools = re.findall(r"\{n:'([^']+)',c:'([^']+)'\}", self.app)
        self.assertGreaterEqual(len(tools), 30)
        agent_cats = re.search(r"const AGENT_CATS=\{(.*?)\n  \};", self.app, re.S).group(1)
        icons = re.search(r"const MCP_ICONS=\{(.*?)\};", self.app).group(1)
        svgs = re.search(r"const MCP_SVGS=\{(.*?)\n  \};", self.app, re.S).group(1)
        imgs = dict(re.findall(r"'([^']+)':'([^']+)'", re.search(r"const MCP_IMGS=\{(.*?)\};", self.app).group(1)))
        for name, cat in tools:
            self.assertTrue(f"'{name}':" in icons or f"'{name}':" in svgs or name in imgs, f"{name} has no real logo")
            if name in imgs:
                self.assertTrue((ROOT / "assets" / "tools" / imgs[name]).is_file(), imgs[name])
            self.assertTrue(cat in ('email', 'chat', 'docs', 'sheets') or f"'{cat}'" in agent_cats, cat)

    def test_demo_uses_shared_assets_and_company_configuration(self):
        self.assertIn('window.PROTOTYPE_CONFIG', self.demo)
        # Assets carry a cache-busting ?v= so a stale cached stylesheet can never
        # pair with newer markup (that mismatch once rendered cracks as black shapes).
        self.assertRegex(self.demo, r'src="\.\./app\.js\?v=\d+"')
        self.assertRegex(self.demo, r'href="\.\./styles\.css\?v=\d+"')

    def test_brand_tokens_and_reduced_motion_are_present(self):
        self.assertIn("--brand:#216bac", self.css.lower())
        self.assertIn("--brand-soft:#c1dce8", self.css.lower())
        self.assertIn("prefers-reduced-motion", self.css)

    def test_rehatch_or_new_design_drops_the_old_characters_portraits(self):
        # Profile portraits are re-dressings of one hatched character. Hatching again, or going
        # back and picking a different design, must not keep cards wearing the previous robot.
        self.assertIn("state.selectedImage='';state.marketImages={};state.marketStarted=false;state.marketRefKey='';state.step=3", self.app)
        self.assertIn("if(state.marketRefKey&&state.marketRefKey!==refKey){state.marketImages={};}", self.app)
        self.assertIn("'marketImages','marketRefKey'", self.app)   # survives a saved session
        # Vendored tool icons are cache-busted by build so a redeploy never shows an old logo.
        self.assertIn("/prototype/assets/tools/${MCP_IMGS[name]}?v=${BUILD}", self.app)

    def test_finished_dashboard_offers_the_character_as_a_png(self):
        # When the dashboard finishes generating, a "Download your image" pop hands the prospect
        # their hatched character as a PNG — once per hatch, and from the footer after that.
        market = self.app.split("async function generateMarket(){")[1].split("async function generateAgents(){")[0]
        self.assertIn("if(!state.downloadOffered&&state.selectedImage&&state.step>=4){state.downloadOffered=true;saveSession();downloadPop();}", market)
        self.assertIn("Download your image", self.app)
        self.assertIn("c.toBlob(b=>b?ok(b):bad(new Error('no png')),'image/png')", self.app)
        self.assertIn("name:`${base}.png`", self.app)
        self.assertIn("downloadOffered:!!state.downloadOffered", self.app)
        self.assertIn("state.marketRefKey='';state.step=3;state.downloadOffered=false;", self.app)
        self.assertIn('data-action="download"', self.app)
        self.assertIn(".dl-modal", self.css)

    def test_trial_hands_the_agent_to_sign_up_with_only_a_token(self):
        # 19 Nov 2026 (playground-to-box step 6): "Start 30-day free trial" is the main action on
        # the dashboard footer and the Connect screen, and comes back when a free limit is hit.
        # The page saves the session, asks the proxy for a one-time link and goes there; the
        # address carries only the token, never the email or business details.
        # #74/#75 renamed the trial to "Get started"; the hand-off contract is unchanged.
        self.assertIn('data-action="get-started" data-source="dashboard"', self.app)
        self.assertIn('data-action="get-started" data-source="connect"', self.app)
        self.assertIn("if(a==='get-started'){startGetStarted(el,", self.app)
        trial = self.app.split("async function startGetStarted(el,source){")[1].split("\n  }\n")[0]
        self.assertIn("await pushSession();", trial)
        self.assertIn("body:JSON.stringify({sid:state.sid})", trial)
        self.assertIn("location.href=j.url;", trial)
        self.assertNotIn("email", trial)
        self.assertIn("replace('prototype-portrait','playground-handoff')", self.app)
        self.assertIn("const offer=!VIEW_ONLY&&!!state.selectedImage;", self.app)
        handoff = (ROOT.parent / "portrait-proxy" / "api" / "playground-handoff.js").read_text()
        self.assertIn("x-handoff-key", handoff)

if __name__ == "__main__":
    unittest.main()
