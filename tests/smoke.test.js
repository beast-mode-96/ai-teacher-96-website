"use strict";
const test=require("node:test"), assert=require("node:assert"), fs=require("fs"), path=require("path");
const root=path.join(__dirname,"..");
const pages=["index.html","parent.html","lessons.html","scan.html","tests.html","library.html","login.html","signup.html"];
test("pages: no duplicate ids, refs exist, a11y basics",()=>{
  for(const pg of pages){ const html=fs.readFileSync(path.join(root,pg),"utf8");
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,pg+" duplicate id");
    assert.match(html,/<html lang=/); assert.match(html,/name="viewport"/);
    for(const m of html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)){
      if(/^(https?:|mailto:)/.test(m[1])) continue;
      assert.ok(fs.existsSync(path.join(root,m[1])),pg+" missing "+m[1]); }
    for(const m of html.matchAll(/<img[^>]*>/g)) assert.match(m[0],/alt=/,pg+" img alt");
    for(const m of html.matchAll(/<button[^>]*>(.*?)<\/button>/gs))
      assert.ok(m[1].replace(/<[^>]+>/g,"").trim().length>0,pg+" button label");
  }});
test("auth: PBKDF2 CSPRNG fail-closed, no weak fallback",()=>{
  const s=fs.readFileSync(path.join(root,"auth.js"),"utf8");
  assert.match(s,/PBKDF2/); assert.match(s,/getRandomValues/);
  assert.doesNotMatch(s,/Math\.random|fallbackHash/);
  assert.match(s,/securityBoundary: false/); });
test("service worker caches app shell only",()=>{
  const s=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  assert.match(s,/url\.origin===self\.location\.origin/);
  assert.match(s,/Never cache personal/); });
test("quota + export/delete handled",()=>{
  const s=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(s,/exportDataBtn/); assert.match(s,/deleteAccountBtn/);
  assert.match(s,/authStorageFailed/); });
test("android asset parity (when present)",()=>{
  const assets=path.join(root,"..","android-app/app/src/main/assets");
  if(!fs.existsSync(assets)) return;
  for(const f of [...pages,"app.js","auth.js","rag.js","subjects.js","msr96.js","theme.css","sw.js","manifest.webmanifest"])
    assert.equal(fs.readFileSync(path.join(root,f),"utf8"),
      fs.readFileSync(path.join(assets,f),"utf8"),"parity "+f); });
test("bottom logout on Teacher + protected pages, logged-in only",()=>{
  for(const pg of pages.slice(0,6)){ const html=fs.readFileSync(path.join(root,pg),"utf8");
    assert.match(html,/bottomLogoutSection/,pg+" page-bottom logout");
    assert.match(html,/bottomNavLogout/,pg+" bottom-nav logout"); }
  for(const pg of ["login.html","signup.html"]){ const html=fs.readFileSync(path.join(root,pg),"utf8");
    assert.doesNotMatch(html,/logoutBtn/,pg+" clean auth page"); }
  const s=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(s,/closest\("\.logoutBtn"\)/);
  assert.match(s,/btn\.hidden = !acct/); });

test("Teacher first clean: no top welcome/install clutter logged in",()=>{
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.ok(idx.indexOf('id="learn"') < idx.indexOf('id="install"'),"install below teacher");
  assert.match(idx,/installSmallBtn/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/bar\.hidden = true/);
  assert.doesNotMatch(app,/authWho|accountPhraseBar|homeStudentBtn/);
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  assert.match(parent,/accountPhraseBox/); });

test("Teacher buttons wired + recap guard (Sultan button check)",()=>{
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  for(const id of ["speakBtn","listenBtn","answerBtn","clearBoard","studentSelect","language","teacherGenderChange","installApp"])
    assert.match(idx,new RegExp('id="'+id+'"'),"missing "+id);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  for(const id of ["speakBtn","listenBtn","answerBtn","clearBoard","studentSelect","language","teacherGenderChange","installApp"])
    assert.match(app,new RegExp('on\\("'+id+'"'),"unwired "+id);
  assert.match(app,/if \(!\$\("recapBox"\) \|\| !\$\("testMsg"\)\) return;/);
  assert.equal((app.match(/listening:/g)||[]).length,3); });

test("Student lessons different from Teacher page",()=>{
  const les=fs.readFileSync(path.join(root,"lessons.html"),"utf8");
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  for(const id of ["teacherFace","board","speakBtn","listenBtn","answerBtn","question"])
    assert.doesNotMatch(les,new RegExp('id="'+id+'"'),"lessons duplicate "+id);
  for(const id of ["lessonTopics","subjectPills","lessonProgress"])
    assert.match(les,new RegExp('id="'+id+'"'),"lessons missing "+id);
  assert.match(idx,/id="teacherFace"/); assert.match(idx,/id="board"/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/function renderLessons/);
  assert.match(app,/pendingLesson/);
  assert.equal((app.match(/startLesson:/g)||[]).length,3); });
test("male teacher male voice, female teacher female voice",()=>{
  const s=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(s,/pitch: 0\.75/); assert.match(s,/pitch: 1\.25/);
  assert.match(s,/FEMALE_VOICE_NAMES/); assert.match(s,/MALE_VOICE_NAMES/);
  assert.match(s,/AndroidTTS\.speak\(text, lang\(\), teach\.pitch, teach\.gender/);
  assert.equal((s.match(/voiceGenderFallback:/g)||[]).length,3); });
test("only necessary parent verifications",()=>{
  const tests=fs.readFileSync(path.join(root,"tests.html"),"utf8");
  const lib=fs.readFileSync(path.join(root,"library.html"),"utf8");
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  for(const id of ["verify96Btn","phraseBtn"]) assert.doesNotMatch(tests,new RegExp(id));
  assert.doesNotMatch(lib,/voiceVerifyBtn/);
  assert.doesNotMatch(parent,/parent96Account/);
  assert.doesNotMatch(app,/on\("verify96Btn"|on\("phraseBtn"|on\("voiceVerifyBtn"|no96Account/);
  assert.match(tests,/id="phraseInput"/); assert.match(tests,/id="phraseSpeakBtn"/);
  assert.match(app,/parentPhraseFirst/); });
test("Urdu recorded pack + one big easy button (Sultan: Urdu voice, tough method)",()=>{
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.match(idx,/id="bigListenBtn"/); assert.match(idx,/bigListen/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/on\("bigListenBtn"/); assert.match(app,/playRecordedUrdu/);
  assert.match(app,/audio-ur\.js\?v=47/);
  assert.equal((app.match(/bigListen:/g)||[]).length,3);
  const pack=fs.readFileSync(path.join(root,"audio-ur.js"),"utf8");
  const data=JSON.parse(pack.slice(pack.indexOf("=")+1).replace(/;\s*$/,""));
  const lessons=[...app.matchAll(/"id": "([^"]+)"/g)].map(m=>m[1]);
  assert.equal(lessons.length,94);
  // Recorded Urdu covers the first 44 lessons; the 50 starters use
  // the honest voice-missing note until recorded (never fake Urdu).
  const recorded=lessons.filter(id=>data[id]&&data[id].startsWith("data:audio/ogg"));
  assert.equal(recorded.length,44,"recorded urdu lessons");
  assert.equal(Object.keys(data).filter(k=>k.startsWith("phrase-")).length,9);
  assert.equal(Object.keys(data).length,53); });

test("SEO + cache v47 + PWA shell complete on all 8 pages",()=>{
  for(const pg of pages){ const html=fs.readFileSync(path.join(root,pg),"utf8");
    assert.match(html,/rel="canonical"/,pg+" canonical");
    assert.match(html,/property="og:title"/,pg+" og");
    assert.match(html,/name="twitter:card"/,pg+" twitter");
    assert.match(html,/theme\.css\?v=47/,pg+" theme v47");
    assert.doesNotMatch(html,/\?v=(?!47\b)\d+/,pg+" stale cache version");
    assert.doesNotMatch(html,/<style|\sstyle=/,pg+" one theme.css only");
    if(pg!=="index.html") assert.match(html,/name="robots" content="noindex/,pg+" noindex");
  }
  const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  assert.match(sw,/ai-teacher96-v47/);
  for(const f of ["rag.js?v=47","subjects.js?v=47","msr96.js?v=47","app.js?v=47","theme.css?v=47"])
    assert.ok(sw.includes('"'+f+'"'),"sw caches "+f);
  assert.ok(fs.existsSync(path.join(root,"robots.txt")),"robots.txt");
  assert.ok(fs.existsSync(path.join(root,"sitemap.xml")),"sitemap.xml");
  const man=JSON.parse(fs.readFileSync(path.join(root,"manifest.webmanifest"),"utf8"));
  assert.match(man.description,/free to start/i);
});
test("parent checkboxes from registry, teacher gender no default",()=>{
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/function renderParentSubjects/);
  assert.match(app,/input\.type="checkbox"/);
  assert.match(app,/offeringIds\(cls/);
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  assert.match(parent,/id="subjectChecks"/);
  assert.match(parent,/<select id="teacherGender"><option value=""/);
  assert.doesNotMatch(parent.match(/<select id="teacherGender">[\s\S]*?<\/select>/)[0],/selected/);
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.match(idx,/<select id="teacherGenderChange"><option value=""/);
  // Parent-key route stays zero on the website.
  assert.doesNotMatch(app,/api[-_ ]?key|parent[-_ ]?key/i);
});

test("parent trust 3 languages + coming-soon tile disabled",()=>{
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.equal((app.match(/parentTrust:/g)||[]).length,3);
  assert.equal((app.match(/parentTrustTitle:/g)||[]).length,3);
  assert.match(app,/b\.disabled=true/);
  assert.match(app,/subjectTileSoon/);
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  assert.match(parent,/data-i18n="parentTrust"/);
  const theme=fs.readFileSync(path.join(root,"theme.css"),"utf8");
  assert.match(theme,/\.subjectTileSoon/); });

test("signup: create 96 account route exists, one login only",()=>{
  const s=fs.readFileSync(path.join(root,"signup.html"),"utf8");
  assert.match(s,/id="create96AccountBtn"[^>]*href="https:\/\/msr4096\.com\/signup\.html"/);
  assert.match(s,/id="go96SigninBtn"[^>]*href="login\.html"/); });
