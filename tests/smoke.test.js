"use strict";
const test=require("node:test"), assert=require("node:assert"), fs=require("fs"), path=require("path");
const root=path.join(__dirname,"..");
const pages=["index.html","parent.html","lessons.html","scan.html","tests.html","library.html","welcome.html","login.html","signup.html"];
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
  for(const f of [...pages,"app.js","auth.js","rag.js","subjects.js","books.js","msr96.js","theme.css","sw.js","manifest.webmanifest"])
    assert.equal(fs.readFileSync(path.join(root,f),"utf8"),
      fs.readFileSync(path.join(assets,f),"utf8"),"parity "+f); });
test("bottom logout on Teacher + protected pages, logged-in only",()=>{
  for(const pg of pages.slice(0,6)){ const html=fs.readFileSync(path.join(root,pg),"utf8");
    assert.match(html,/bottomLogoutSection/,pg+" page-bottom logout");
    assert.match(html,/bottomNavLogout/,pg+" bottom-nav logout"); }
  for(const pg of ["welcome.html","login.html","signup.html"]){ const html=fs.readFileSync(path.join(root,pg),"utf8");
    assert.doesNotMatch(html,/logoutBtn/,pg+" clean welcome page"); }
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
  assert.equal((app.match(/listening:/g)||[]).length,4); });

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
test("invented Urdu audio deleted + one big easy button",()=>{
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.match(idx,/id="bigListenBtn"/); assert.match(idx,/bigListen/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/on\("bigListenBtn"/);
  assert.equal(fs.existsSync(path.join(root,"audio-ur.js")),false);
  assert.match(app,/const LESSONS = \[\];/); });
test("parent checkboxes from registry, male teacher by default",()=>{
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/function renderParentSubjects/);
  assert.match(app,/input\.type="checkbox"/);
  assert.match(app,/offeringIds\(cls/);
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  assert.match(parent,/id="subjectChecks"/);
  assert.match(parent,/<select id="teacherGender"><option value="male" selected/);
  assert.match(parent,/<option value="female" data-i18n="femaleTeacher">Female teacher<\/option>/);
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.match(idx,/<select id="teacherGenderChange"><option value="male" selected/);
  assert.match(idx,/<option value="female" data-i18n="femaleTeacher">Female teacher<\/option>/);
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

test("welcome: create 96 account + sign in on the one public page",()=>{
  const s=fs.readFileSync(path.join(root,"welcome.html"),"utf8");
  assert.match(s,/id="create96AccountBtn"[^>]*href="https:\/\/msr4096\.com\/signup\.html"/);
  assert.match(s,/id="login96Form"/); assert.match(s,/id="loginForm"/);
  assert.doesNotMatch(s,/href="(?:index|parent|lessons|scan|tests|library|login|signup)\.html"/,"welcome links nowhere inside");
  for(const pg of ["login.html","signup.html"]){
    const stub=fs.readFileSync(path.join(root,pg),"utf8");
    assert.match(stub,/href="welcome\.html"/,pg+" old link lands on welcome");
    assert.doesNotMatch(stub,/loginForm|signupForm|gateHero[\s\S]*trustList/,pg+" no separate public content"); } });

test("adult login mandatory: welcome + pilot public, everything else inside after login",()=>{
  const auth=require(path.join(root,"auth.js"));
  assert.deepEqual(auth.publicPages,["welcome.html","pilot.html","context-reader.html"]);
  assert.equal(auth.pageAccess("context-reader.html",false).ok,true,"context reader pilot public");
  assert.equal(auth.pageAccess("context-reader",true).ok,true,"context reader open logged in too");
  assert.deepEqual(auth.legacyPages,["login.html","signup.html"]);
  for(const pg of ["index.html","parent.html","lessons.html","scan.html","tests.html","library.html"]){
    assert.ok(auth.protectedPages.includes(pg),pg+" protected");
    assert.equal(auth.pageAccess(pg,false).ok,false,pg+" closed logged out");
    assert.equal(auth.pageAccess(pg,false).redirect,"welcome.html?next="+pg);
    assert.equal(auth.pageAccess(pg,true).ok,true,pg+" open logged in"); }
  assert.equal(auth.pageAccess("welcome.html",false).ok,true);
  assert.equal(auth.pageAccess("welcome.html",true).redirect,"index.html");
  assert.equal(auth.pageAccess("login.html",false).redirect,"welcome.html");
  assert.equal(auth.pageAccess("login.html",false,"lessons.html").redirect,"welcome.html?next=lessons.html");
  assert.equal(auth.pageAccess("signup.html",false,"https://example.com").redirect,"welcome.html");
  assert.equal(auth.pageAccess("login.html",true).redirect,"index.html");
  assert.equal(auth.pageAccess("unknown.html",false).redirect,"welcome.html");
  // Cloudflare clean addresses (/welcome, /lessons, /) must not loop.
  assert.equal(auth.pageAccess("welcome",false).ok,true,"clean welcome public");
  assert.equal(auth.pageAccess("welcome",true).redirect,"index.html");
  assert.equal(auth.pageAccess("lessons",false).redirect,"welcome.html?next=lessons.html");
  assert.equal(auth.pageAccess("lessons",true).ok,true);
  assert.equal(auth.pageAccess("",false).redirect,"welcome.html?next=index.html");
  assert.equal(auth.pageAccess("login",false,"lessons").redirect,"welcome.html?next=lessons.html");
  assert.equal(auth.normalizePage("/welcome"),"welcome.html");
  assert.equal(auth.normalizePage("/"),"index.html");
  assert.equal(auth.safeNext("lessons"),"lessons.html");
  assert.equal(auth.safeNext("lessons.html"),"lessons.html");
  assert.equal(auth.safeNext("https://example.com"),"index.html");
  assert.equal(auth.safeNext("//example.com"),"index.html");
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.doesNotMatch(app,/open for everyone/);
  assert.doesNotMatch(app,/href = "(?:login|signup)\.html"|location\.href = "login\.html"|replace\("signup\.html"\)/);
  assert.equal((app.match(/gateTitle:/g)||[]).length,3);
  assert.equal((app.match(/trustVoice:/g)||[]).length,3);
  const welcome=fs.readFileSync(path.join(root,"welcome.html"),"utf8");
  assert.match(welcome,/gateHero/,"welcome professional front door");
  assert.match(welcome,/trustList/,"welcome trust list");
  const theme=fs.readFileSync(path.join(root,"theme.css"),"utf8");
  assert.match(theme,/\.gateHero/); assert.match(theme,/\.trustList/);
  // Every machine: phone, tablet, laptop, PC breakpoints in one theme.
  assert.match(theme,/@media\(max-width:560px\)/,"phone");
  assert.match(theme,/@media\(min-width:700px\) and \(max-width:899px\)/,"tablet");
  assert.match(theme,/@media\(min-width:900px\)/,"laptop");
  assert.match(theme,/@media\(min-width:1280px\)/,"PC");
  assert.match(theme,/\.welcomeMain\{grid-template-columns:1fr 1fr/,"welcome two columns tablet+");
  const man=JSON.parse(fs.readFileSync(path.join(root,"manifest.webmanifest"),"utf8"));
  assert.equal(man.start_url,"welcome.html","installed app opens welcome first");
  const sitemap=fs.readFileSync(path.join(root,"sitemap.xml"),"utf8");
  assert.match(sitemap,/welcome\.html/);
  assert.doesNotMatch(sitemap,/(?:index|parent|lessons|scan|tests|library|login|signup)\.html/,"sitemap welcome only");
});

test("96 sign-in address: old github.io link lands on teacher.msr4096.com",()=>{
  const auth=require(path.join(root,"auth.js"));
  assert.equal(auth.canonicalRedirect("beast-mode-96.github.io","/ai-teacher-96-website/welcome.html",""),
    "https://teacher.msr4096.com/welcome.html");
  assert.equal(auth.canonicalRedirect("beast-mode-96.github.io","/ai-teacher-96-website/lessons.html",""),
    "https://teacher.msr4096.com/lessons.html");
  assert.equal(auth.canonicalRedirect("beast-mode-96.github.io","/ai-teacher-96-website/welcome.html","?next=lessons.html"),
    "https://teacher.msr4096.com/welcome.html?next=lessons.html");
  assert.equal(auth.canonicalRedirect("beast-mode-96.github.io","/ai-teacher-96-website/welcome.html","?next=https://example.com"),
    "https://teacher.msr4096.com/welcome.html");
  assert.equal(auth.canonicalRedirect("teacher.msr4096.com","/welcome.html",""),null);
  assert.equal(auth.canonicalRedirect("localhost","/welcome.html",""),null);
  const welcome=fs.readFileSync(path.join(root,"welcome.html"),"utf8");
  assert.match(welcome,/canonical" href="https:\/\/teacher\.msr4096\.com\/welcome\.html"/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.doesNotMatch(app,/login96Form/,"sign-in handler not buried in app.js");
  const signin=fs.readFileSync(path.join(root,"welcome-signin.js"),"utf8");
  assert.match(signin,/teacher\.msr4096\.com\/welcome\.html/,"wrong address sends parent to right address");
  assert.match(signin,/Fingerprint did not confirm/,"clean sign-in failure wording");
  assert.match(signin,/Connecting/,"button answers immediately, stage messages");
  assert.match(welcome,/welcome-signin\.js\?v=102/,"own sign-in script on welcome");
  const auth96=fs.readFileSync(path.join(root,"auth96.js"),"utf8");
  assert.match(auth96,/client-device/,"fingerprint hints passed to phone");
  const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  assert.match(sw,/auth96\.js\?v=102/,"sign-in script in offline shell");
});

test("child safety: nickname+age band+consent, no real-name/school fields, secure headers",()=>{
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  assert.match(parent,/id="parentConsent"/); assert.match(parent,/id="ageBand"/);
  assert.match(parent,/placeholder="Not real name"/);
  assert.doesNotMatch(parent,/id="parentName"|id="childGender"/);
  const lib=fs.readFileSync(path.join(root,"library.html"),"utf8");
  assert.doesNotMatch(lib,/id="schoolName"/);
  const h=fs.readFileSync(path.join(root,"_headers"),"utf8");
  for(const x of ["Strict-Transport-Security","Content-Security-Policy","frame-ancestors 'none'","geolocation=()","payment=()"]) assert.ok(h.includes(x),x);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.match(app,/abuse_disclosure/); assert.match(app,/volunteered_personal/);
  assert.match(app,/askTimes\.length>=10/);
});

test("catalog 158 + boards + routine 72 filters present",()=>{
  const subj=fs.readFileSync(path.join(root,"subjects.js"),"utf8");
  const grab=n=>JSON.parse(subj.match(new RegExp("window\\."+n+"=(.*);"))[1]);
  assert.equal(grab("AT96_GRADE_SUBJECT_CATALOG").length,158);
  assert.equal(grab("AT96_BOARDS").length,7);
  assert.equal(grab("AT96_SUBJECTS").length,68);
  assert.equal(fs.existsSync(path.join(root,"routine72.js")),false,"invented routine deleted");
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  for(const id of ["subjectBoard","subjectFilter","subjectLanguage","routineDay","routineDoneBtn"])
    assert.match(idx,new RegExp('id="'+id+'"'),id);
  const parent=fs.readFileSync(path.join(root,"parent.html"),"utf8");
  assert.match(parent,/id="routineParentProgress"/);
});

test("compact verification view: small preview only, source order",()=>{
  const css=fs.readFileSync(path.join(root,"theme.css"),"utf8");
  assert.match(css,/chota view: compact verification/);
  assert.match(css,/\.bookSideBySide #bookPageFrame\{height:240px/);
  assert.doesNotMatch(css,/verifyFull/);
  assert.match(css,/#libraryBox,#parentScannedBox\{max-height:430px;overflow:auto/);
  const idx=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.doesNotMatch(idx,/verifyNote|Check here: the teacher reads/);
  assert.match(idx,/id="spokenWords"/); assert.doesNotMatch(idx,/Open this book/); assert.match(idx,/greenBookMsg/);
  const lib=fs.readFileSync(path.join(root,"library.html"),"utf8");
  assert.doesNotMatch(lib,/verifyNote|Small view — open/);
  assert.match(fs.readFileSync(path.join(root,"books.js"),"utf8"),/Board:[\s\S]*Syllabus:[\s\S]*Publisher:[\s\S]*Book:[\s\S]*Chapter:[\s\S]*Lesson:[\s\S]*Page:[\s\S]*Paragraph:/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.doesNotMatch(app,/Full view|Side by side|verifyFull/);
  assert.match(app,/Official only/); assert.match(app,/Parent only/); });

test("buttons even out: equal side by side bar fill clear names",()=>{
  const css=fs.readFileSync(path.join(root,"theme.css"),"utf8");
  assert.match(css,/buttons even out/);
  assert.match(css,/\.splitBar\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\);width:100%\}/);
  assert.match(css,/\.splitBar button\{width:100%;height:100%;min-height:48px/);
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  for(const n of ["Official only","Parent only"])
    assert.ok(app.includes(n),n);
  for(const n of ["Side by side","Full view","Small view"])
    assert.ok(!app.includes(n),n); });

test("extra wording removed, center divider thinner",()=>{
  const css=fs.readFileSync(path.join(root,"theme.css"),"utf8");
  assert.match(css,/extra wording removed, center line thinner/);
  assert.match(css,/grid-template-columns:minmax\(0,var\(--split,50%\)\) 8px minmax\(0,1fr\)/);
  assert.match(css,/\.splitDivider\{width:8px/); });
