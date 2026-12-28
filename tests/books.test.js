"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const books = require(path.join(root, "books.js"));

test("verified only: no unverified entry live, verified lessons 0", () => {
  assert.equal(books.SOURCES.length, 0);
  // Books-wise: every book its own separate official PDF link,
  // never a whole-website link (Sultan 2026-12-27).
  assert.equal(books.BOOKS.length, 429);
  assert.equal(books.COUNTS.punjabBooks, 69);
  assert.equal(books.COUNTS.sindhBooks, 74);
  assert.equal(books.COUNTS.privateOfficialSyllabusSampleLinks, 18);
  assert.equal(books.COUNTS.federalBooks, 26);
  assert.equal(books.COUNTS.publisherOfficialPerBookLinksAdded, 94);
  assert.equal(books.COUNTS.paramountBooks, 7);
  assert.equal(books.COUNTS.cantabBooks, 87);
  assert.equal(books.COUNTS.totalBooks, 429);
  assert.equal(books.COUNTS.unverifiedBooksAdded, 174);
  assert.equal(books.BOOKS.filter(s=>s.status==="unverified").length,174);
  assert.equal(books.COUNTS.ajkGilgitBooks, 0);
  assert.equal(books.BOOKS.filter(s=>/^https:\/\//.test(s.url)).length,428); // 1 Paramount http, unverified
  assert.equal(new Set(books.BOOKS.map(s => s.url)).size, 380); // unverified shared links
  for (const whole of ["https://pectaa.edu.pk/books-and-publications/",
    "https://www.nbf.org.pk/online-books", "https://ebooks.stbb.edu.pk/"])
    assert.ok(!books.BOOKS.some(s => s.url === whole), whole);
  for (const shared of ["https://afaq.edu.pk/category/textbooks/page/17/",
    "https://oup.com.pk/media/pdf/school-textbook-catalogue-2026-27.pdf",
    "https://www.nbf.org.pk/chapters-of-text-books",
    "https://www.caravanbookhouse.com/all-books",
    "https://cantabpublisher.com/product-category/fbise/grade-9/"])
    assert.ok(books.BOOKS.filter(s => s.url === shared).every(s=>s.status==="unverified"), shared);
  assert.ok(books.BOOKS.filter(s => s.board === "punjab")
    .every(s => s.className === 9));
  assert.ok(books.BOOKS.every(s => s.boardName && s.syllabus &&
    s.publisher && s.book && s.licence));
  assert.equal(books.MISSING_SOURCES.length, 7);
  assert.equal(books.verifiedLessons, 0);
  assert.equal(books.isVerified({ boardName: "Punjab" }), false);
  assert.equal(books.isVerified({ boardName: "B", syllabus: "S",
    publisher: "P", book: "Bk", chapter: "C", lesson: "L", page: "9",
    paragraph: "2", licence: "written permission",
    wording: "book-unchanged", offlineVerified: true }), true);
  const line = books.sourceLine({ boardName: "B", syllabus: "S",
    publisher: "P", book: "Bk", chapter: "C", lesson: "L", page: "9",
    paragraph: "2" });
  assert.match(line, /Board: B \| Syllabus: S \| Publisher: P \| Book: Bk \| Chapter: verify in official book/);
});

test("invented data deleted from live website", () => {
  for (const f of ["prepared.js", "curricula.js", "routine72.js",
    "audio-ur.js"])
    assert.equal(fs.existsSync(path.join(root, f)), false, f + " deleted");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /const LESSONS = \[\];/);
  assert.match(app, /const QUIZ = \[\];/);
  assert.doesNotMatch(app, /AT96_PREPARED|AT96_CURRICULA/);
  for (const page of ["index.html", "lessons.html", "library.html",
    "tests.html", "parent.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.doesNotMatch(html, /prepared\.js|curricula\.js|routine72\.js/, page);
    assert.match(html, /books\.js\?v=99/, page);
  }
  assert.doesNotMatch(fs.readFileSync(path.join(root, "sw.js"), "utf8"),
    /prepared\.js|curricula\.js|routine72\.js/);
});
test("teacher design: spoken words below stage, full book page below", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.ok(html.indexOf('class="lessonStage"') < html.indexOf('id="spokenWords"'));
  assert.ok(html.indexOf('id="spokenWords"') < html.indexOf('id="bookPageFrame"'));
  assert.match(html, /Words appear here/);
  assert.match(app, /setSpokenWords\(text\)/);
  assert.match(app, /initBookPage/);
});
test("library side by side: official beside parent scanned, phone too", () => {
  const lib = fs.readFileSync(path.join(root, "library.html"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(lib, /class="librarySideBySide"/);
  assert.ok(lib.indexOf("Official library books") < lib.indexOf("Scanned books from parents"));
  assert.ok(lib.indexOf('id="libraryBox"') < lib.indexOf('id="parentScannedBox"'));
  assert.match(lib, /parent-scan\.js\?v=99/, "parent scan source line on library");
  assert.match(lib, /Not verified/);
  assert.match(fs.readFileSync(path.join(root,"books.js"),"utf8"), /Board:[\s\S]*Syllabus:[\s\S]*Publisher:[\s\S]*Book:[\s\S]*Chapter:[\s\S]*Lesson:[\s\S]*Page:[\s\S]*Paragraph:/);
  assert.match(theme, /\.librarySideBySide\{display:grid;grid-template-columns:minmax\(0,var\(--split,50%\)\) 18px minmax\(0,1fr\)/, "adjustable side by side phone too");
  assert.match(theme, /\.bookSideBySide/, "teacher book beside parent scan");
  assert.match(app, /function renderParentScannedLibrary/);
  assert.match(app, /parent-provided, not verified/);
  assert.match(app, /renderParentScannedLibrary\(\); \} initBookPage/);
});

test("book page shows: CSP frame-src, Drive preview, big open button, readable source line", () => {
  const headers = fs.readFileSync(path.join(root, "_headers"), "utf8");
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  for (const h of ["drive.google.com","ebooks.stbb.edu.pk","cantabpublisher.com","paramountbooks.com.pk","pctb.punjab.gov.pk"]) {
    assert.match(headers, new RegExp("frame-src[^;]*" + h.replace(/\./g, "\\.")), "_headers frame-src " + h);
    assert.ok(idx.includes(h), "index CSP " + h);
  }
  assert.match(app, /drive\\.google\\.com/, "drive preview transform");
  assert.match(app, /\/preview/, "frame uses Drive preview, open button keeps original");
  assert.match(idx, /id="bookPageLink" class="bookOpenBtn"/, "big clear open button");
  assert.ok(idx.indexOf('id="bookPageLink"') < idx.indexOf('id="bookPageFrame"'), "open button above frame");
  assert.match(theme, /\.bookPage \.sourceLine[^}]*color:#172554/, "source line dark readable");
  assert.match(theme, /\.libraryColumn \.lessonCard p\{color:#fff\}/, "library text not faded");
  assert.ok(idx.indexOf('class="librarySideBySide bookSideBySide"') < idx.indexOf('aria-label="Parent scanned book"'));
});

test("adjustable panels: drag divider, collapse/expand, saved choice", () => {
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /function initAdjustableSplit/);
  assert.match(app, /splitDivider/); assert.match(app, /pointerdown/);
  assert.match(app, /Official only/); assert.match(app, /Parent only/);
  assert.match(app, /aiTeacher96\.split\.v1/, "choice saved on device");
  assert.match(app, /split = 50; \/\/ equal fixed size/, "equal fixed, neither side bigger");
  assert.match(theme, /\.splitDivider\{touch-action:none;cursor:col-resize/);
  assert.match(theme, /\.splitFirstOnly/); assert.match(theme, /\.splitSecondOnly/);
  assert.match(theme, /\.splitBar button\{flex:1;min-height:52px/, "phone-friendly buttons fill bar");
});

test("class mention with every book in selection and list", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  let classN = 0, ecce = 0, notStated = 0;
  for (const s of books.BOOKS) {
    const label = books.classLabel(s);
    assert.match(label, /^(Class \d+|Class not stated|ECCE)/, s.book);
    if (/^Class \d+$/.test(label)) { classN++; assert.equal(label, "Class " + s.className); }
    else if (label.startsWith("ECCE")) ecce++;
    else notStated++;
  }
  assert.equal(classN, 324); assert.equal(ecce, 2); assert.equal(notStated, 103);
  assert.ok((app.match(/classLabel\(/g) || []).length >= 4,
    "dropdown, library list, curricula list, government match all show class");
});

test("Verified button beside book selection, details below on tap, no Book page wording", () => {
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  assert.doesNotMatch(idx, />Book page</, "Book page heading removed");
  assert.doesNotMatch(idx, /Book page shows/, "details wording removed from view");
  assert.match(idx, /class="bookSelectRow"[\s\S]*id="bookSourceSelect"[\s\S]*id="verifiedBtn"[^>]*>✓ Verified<\/button>/, "Verified beside selection");
  assert.ok(idx.indexOf('id="verifiedBtn"') < idx.indexOf('id="verifiedDetails"'), "details below button");
  assert.match(idx, /id="verifiedDetails" class="verifiedDetails" hidden/, "details hidden until tap");
  assert.match(idx, /id="bookSourceLine"/, "source details inside message");
  assert.match(idx, /id="verifiedMsg"/, "details message present");
  assert.match(app, /verifiedBtn/, "button wired");
  assert.match(app, /aria-expanded/, "tap state announced");
  assert.match(app, /vBox\.hidden = !open/, "tap toggles details");
  assert.match(theme, /\.bookSelectRow\{display:grid;grid-template-columns:minmax\(0,1fr\)/, "selection and button side by side");
  assert.match(theme, /\.verifiedBtn\{min-height:48px/, "equal height button");
  assert.match(theme, /\.bookOpenBtn\{display:flex;[^}]*min-height:48px/, "open button equal height");
  // Sultan: message inside the box below the button, alignment equal.
  assert.match(idx, /class="verifiedBox"[\s\S]*id="verifiedBtn"[\s\S]*id="verifiedDetails"[\s\S]*id="verifiedMsg"[\s\S]*<\/div>\s*<a id="bookPageLink"/,
    "verified message inside box below button");
  assert.match(theme, /\.verifiedBox\{width:100%[^}]*border:2px solid #15803d/,
    "verified box contains selection, button and message");
  assert.match(theme, /\.bookSelectRow\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)[^}]*align-items:end/,
    "select and button equal columns, bottoms aligned");
  assert.match(theme, /\.bookSelectRow select\{width:100%;min-width:0;height:48px;min-height:48px/,
    "select same 48px height as button");
  assert.match(theme, /\.verifiedBtn\{width:100%;min-width:0;height:48px;min-height:48px;align-self:end;display:flex/,
    "button full column width, aligned with select");
  assert.match(theme, /\.verifiedDetails\{position:static;width:100%[^}]*margin:\.45rem 0 0/,
    "details static inside box, below button, never above");
  // Sultan screenshot phone fix.
  assert.match(theme, /\.bookSelectRow label>span\{color:#073b6e;opacity:1/,
    "book selection label dark, not faded");
  assert.match(theme, /#parentGovLine:empty,\.parentScanPage:empty,#teachScannedMsg:empty\{display:none\}/,
    "empty parent boxes hidden");
  assert.match(theme, /\.bookSideBySide \.row button\{height:52px;min-height:52px;border-radius:12px;display:flex/,
    "teach buttons equal height, text centred");
  // Sultan approved auto scroll while the teacher speaks.
  assert.match(app, /function autoScrollTo\(el, box\)/, "auto scroll helper");
  assert.match(app, /autoScrollTo\(el\.closest\("\.spokenCaption"\)/,
    "caption auto scrolls when teacher speaks");
  assert.match(app, /querySelector\("\.teachCurrentPara"\)[\s\S]*autoScrollTo\(current, box\)/,
    "highlighted paragraph auto scrolls in parent panel");
  assert.match(app, /Tap Open book\./,
    "official frame limit honest");
  assert.match(theme, /\.teachCurrentPara\{background:#fde68a;outline:3px solid #f59e0b/,
    "current paragraph highlighted");
  // Sultan: teacher face must show after choose, female and male.
  assert.match(app, /function previewTeacher\(\)/,
    "parent can choose teacher before student exists");
  assert.match(app, /\$\(id\)\.disabled = false/,
    "choose dropdowns never disabled");
  assert.match(app, /localStorage\.setItem\(TEACHER_CHOICE_KEY, g\)/,
    "explicit parent choice saved");
  assert.match(app, /v\.oncanplay[\s\S]*videoReady[\s\S]*v\.play\(\)/,
    "video loop plays when ready");
  assert.match(theme, /\.teacherFace\.videoReady\[data-gender="female"\] \.teacherVideo/,
    "female video visible when ready");
  assert.match(theme, /\.teacherFace\.videoReady\[data-gender="male"\] \.teacherVideo/,
    "male video visible when ready");
  assert.match(theme, /\.teacherFace\[data-gender="female"\] svg,\.teacherFace\[data-gender="male"\] svg\{display:block\}/,
    "SVG face visible until video ready, never blank");
});

test("side by side equal fixed size responsive phone tablet laptop PC", () => {
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(theme, /\.librarySideBySide\{grid-template-columns:minmax\(0,1fr\) 8px minmax\(0,1fr\);align-items:stretch\}/, "equal width both panels");
  assert.match(theme, />\.bookPage,\.librarySideBySide>\.libraryColumn\{height:420px;max-height:420px\}/, "equal fixed height");
  assert.match(theme, /@media\(max-width:700px\)\{\s*\.librarySideBySide>\.bookPage[^}]*height:360px/, "phone equal");
  assert.match(theme, /@media\(min-width:700px\) and \(max-width:899px\)\{\.librarySideBySide>\.bookPage[^}]*height:440px/, "tablet equal");
  assert.match(theme, /@media\(min-width:900px\)\{\.librarySideBySide>\.bookPage[^}]*height:470px/, "laptop equal");
  assert.match(theme, /@media\(min-width:1280px\)\{\.librarySideBySide>\.bookPage[^}]*height:490px/, "PC equal");
  assert.match(app, /Equal size panels/, "divider says equal");
  assert.doesNotMatch(app, /Math\.max\(20, Math\.min\(80/, "no uneven drag size");
});

test("books list class wise: ECCE, Class 1-12, not stated, dropdown groups, filter", () => {
  const sorted = books.sortedClassWise();
  assert.equal(sorted.length, 429);
  assert.deepEqual(books.CLASS_GROUPS.map(g => g.key),
    ["ecce","1","2","3","4","5","6","7","8","9","10","11","12","not-stated"]);
  assert.deepEqual(books.classCounts(),
    {"1":25,"2":34,"3":38,"4":30,"5":29,"6":18,"7":15,"8":11,"9":91,
     "10":16,"11":8,"12":9,ecce:2,"not-stated":103});
  for (let i = 1; i < sorted.length; i++)
    assert.ok(books.classRank(sorted[i]) >= books.classRank(sorted[i-1]),
      sorted[i].book);
  assert.equal(books.classKey(sorted[0]), "ecce");
  assert.equal(books.classKey(sorted[sorted.length-1]), "not-stated");
  // Inside a class: Board, then Publisher, then Book A-Z.
  const c9 = sorted.filter(s => books.classKey(s) === "9");
  assert.equal(c9.length, 91);
  assert.deepEqual(c9, c9.slice().sort(books.compareClassWise));
  // Source order unchanged on every entry.
  for (const s of sorted)
    assert.match(books.sourceLine(s),
      /^Board: .* \| Syllabus: .* \| Publisher: .* \| Book: .* \| Chapter: .* \| Lesson: .* \| Page: .* \| Paragraph: /);
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const lib = fs.readFileSync(path.join(root, "library.html"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  assert.match(app, /sortedClassWise\(\)/, "library and dropdown sorted class wise");
  assert.match(app, /createElement\("optgroup"\)/, "dropdown grouped by class");
  assert.match(app, /grp\.label = g\.label \+ " \(" \+ counts\[g\.key\] \+ " books\)"/,
    "dropdown group shows class and count");
  assert.match(app, /AT96_BOOKS\.classKey\(s\) === cls/, "class filter incl ECCE and not stated");
  assert.match(app, /classGroupHead/, "library list group heading per class");
  assert.match(lib, /All classes/);
  assert.match(lib, /Verified lessons: 0/);
  assert.match(theme, /\.classGroupHead\{[^}]*background:#fde68a;color:#172554/);
});

test("teacher selection wording: Female teacher and Male teacher only, no Zara style", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /femaleTeacher: "Female teacher"/);
  assert.match(app, /maleTeacher: "Male teacher"/);
  assert.doesNotMatch(app, /Zara style/);
  for (const page of ["index.html", "parent.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /data-i18n="femaleTeacher">Female teacher</, page);
    assert.match(html, /data-i18n="maleTeacher">Male teacher</, page);
    assert.doesNotMatch(html, /Zara/, page);
  }
});

test("male teacher by default, female option remains (Sultan override)", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /male teacher by default, overriding the old/);
  assert.match(app, /if \(child && child\.teacherGender === "female"\)/);
  assert.match(app, /return \{ gender: "male", label: t\(\)\.maleTeacher/);
  assert.match(app, /return teacherFor\(null\);/, "preview defaults to male");
  assert.doesNotMatch(app, /[Nn]o default/);
  for (const page of ["index.html", "parent.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /<option value="male" selected data-i18n="maleTeacher">Male teacher<\/option>/, page);
    assert.match(html, /<option value="female" data-i18n="femaleTeacher">Female teacher<\/option>/, page);
    assert.doesNotMatch(html, /no default/i, page);
  }
});

test("selection par change: female/male changes at once and saves", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /function applyTeacherSelection\(g\)/);
  assert.match(app, /on\("teacherGender","change", \(\) => applyTeacherSelection/);
  assert.match(app, /on\("teacherGenderChange","change", \(\) => applyTeacherSelection/);
  assert.match(app, /localStorage\.setItem\(TEACHER_CHOICE_KEY, g\)/, "selection saved");
  assert.match(app, /if \(c\) \{ c\.teacherGender = g; save\(\); \}/, "student teacher changes");
  assert.match(app, /\["teacherGenderChange", "teacherGender"\]\.forEach/, "both selects synced");
  assert.match(app, /selectedChild\(\) \? teacherFor\(selectedChild\(\)\) : previewTeacher\(\)/,
    "voice follows selection");
});

test("Urdu RTL fix + short labels only (Sultan screenshot 2026-12-27)", () => {
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  // Panels never swap in RTL: official left, parent right.
  assert.match(theme, /\.librarySideBySide,\.splitBar\{direction:ltr\}/);
  // Book select full width readable; Verified aligned beside label.
  assert.match(theme, /\.bookSelectRow select\{grid-row:2;grid-column:1\/-1/);
  assert.match(theme, /\.bookSelectRow \.verifiedBtn\{grid-row:1;grid-column:2/);
  // Sultan 2026-12-27 overlap: final rule puts select column 1 and
  // Verified column 2 in the same row, select never full-width under it.
  const finalRow = theme.slice(theme.lastIndexOf("Verified / book selection overlap fix"));
  assert.match(finalRow, /\.bookSelectRow select\{grid-row:1;grid-column:1;/);
  assert.match(finalRow, /\.bookSelectRow \.verifiedBtn\{grid-row:1;grid-column:2;/);
  assert.doesNotMatch(finalRow, /grid-column:1\/-1/);
  // Bottom nav + logout never overlap page content on phone.
  assert.match(theme, /main\{padding-bottom:230px\}/);
  // Caption in chosen language, short.
  assert.match(app, /الفاظ یہاں آئیں گے/);
  // Non-embeddable official pages: no blank frame icon.
  assert.match(app, /Tap Open book\./);
  assert.match(app, /drive\[0\] \+ "\/preview"/);
  // No fazool long wording on any page.
  for (const pg of ["index.html","parent.html","lessons.html","scan.html",
                    "tests.html","library.html","welcome.html",
                    "login.html","signup.html"]) {
    const html = fs.readFileSync(path.join(root, pg), "utf8")
      .replace(/<(script|style|svg)[^>]*>[\s\S]*?<\/\1>/g, "");
    for (const m of html.matchAll(/>([^<]+)</g)) {
      const t = m[1].replace(/\s+/g, " ").trim();
      assert.ok(t.length <= 70, pg + " long wording: " + t);
    }
  }
});

test("PDF view not blank: viewer for direct PDF, Drive preview, blocked sites Open book", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const theme2 = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const idxHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(idxHtml, />Scan book</, "no Scan book blue word");
  const headers = fs.readFileSync(path.join(root, "_headers"), "utf8");
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  // Android Chrome: direct PDF in iframe = blank/grey icon.
  assert.match(app, /docs\.google\.com\/viewer\?url=/, "direct PDF via viewer");
  assert.match(app, /encodeURIComponent\(s\.url\)/, "viewer url encoded");
  assert.doesNotMatch(app, /Loading book/, "no message below PDF view");
  assert.match(theme2, /#bookPageFrame\{flex:1 1 auto;height:auto/, "PDF fills space");
  assert.match(theme2, /--bg:#08294d/, "calm navy base, not dull/confusing");
  assert.match(theme2, /\.quickNav a\.active[^}]*background:var\(--gold\)/, "gold active only");
  assert.match(app, /"sindh-213"/, "Sindhi Primer default stays");
  assert.doesNotMatch(app, /firstShow/, "no jump past first book");
  assert.equal(books.sortedClassWise()[0].id, "sindh-213", "Sindhi Primer first");
  assert.equal(books.sortedClassWise()[0].book, "Sindhi Primer");
  assert.match(theme2, /#parentScanLine:empty[^}]*display:none/, "no empty scan box");
  assert.match(headers, /frame-src[^;]*docs\.google\.com/, "_headers viewer allowed");
  assert.ok(idx.includes("docs.google.com"), "index CSP viewer allowed");
  assert.match(idx, /id="bookPageFrame"[^>]*loading="eager"/, "frame not lazy");
  const drive = books.BOOKS.filter(s => /drive\.google\.com\/file\/d\//.test(s.url));
  const pdf = books.BOOKS.filter(s => /\.pdf($|\?)/i.test(s.url));
  assert.equal(drive.length, 69); assert.equal(pdf.length, 32);
  assert.equal(drive.length + pdf.length, 101, "101 show in frame");
  assert.equal(books.BOOKS.length - 101, 328, "328 blocked/other: Open book");
});

test("baqi 174 Unverified button, changes only on link press; welcome background + empty space", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  assert.match(app, /s\.status === "unverified"/);
  assert.match(app, /vBtn\.textContent = unverified \? "Unverified"/);
  assert.match(app, /a\.onclick = \(\) => \{ if \(vBtn\)/, "link press changes button");
  assert.match(app, /statusBtn\.textContent = s\.status === "unverified" \? "Unverified"/);
  assert.match(theme, /\.unverifiedBtn\{background:#b45309/);
  assert.match(theme, /body:has\(\.welcomeMain\)\{[^}]*radial-gradient/, "welcome motivational background CSS only");
  assert.match(theme, /\.welcomeMain \.gateHero::before/, "unique educational hero accent");
  assert.match(theme, /body\{display:flex;flex-direction:column;min-height:100svh;min-height:100dvh\}/, "sticky footer body");
  assert.match(theme, /main\{flex:1 0 auto;width:100%;align-content:start\}/, "main grows, footer at foot");
  assert.match(theme, /footer\{flex:none;width:100%;max-width:none;margin-top:auto/, "footer fits foot full width");
  assert.match(theme, /body:has\(\.bottomNav\) footer\{\s*padding-bottom:calc\(150px/, "footer reaches foot under bottom nav");
  assert.doesNotMatch(theme.slice(theme.lastIndexOf("empty-space fix")), /footer\{padding-bottom:270px\}/);
});

test("verified sab se upar: chapter 52, verified-link, unverified neeche", () => {
  const sorted = books.sortedVerifiedFirst();
  assert.equal(sorted.length, 429);
  const ranks = sorted.map(s => books.verifiedRank(s));
  assert.equal(ranks.filter(r => r === 0).length, 52);
  assert.equal(ranks.filter(r => r === 1).length, 203);
  assert.equal(ranks.filter(r => r === 2).length, 174);
  for (let i = 1; i < ranks.length; i++)
    assert.ok(ranks[i] >= ranks[i - 1], "rank order at " + i);
  assert.equal(books.COUNTS.structureVerifiedBooks, 52);
  assert.equal(books.STRUCTURE_VERIFIED_IDS.length, 52);
  assert.ok(sorted.slice(0, 52).every(s => books.isStructureVerified(s)));
  assert.ok(sorted.slice(52, 255).every(s => s.status !== "unverified"));
  assert.ok(sorted.slice(255).every(s => s.status === "unverified"));
  // Group ke andar existing class-wise tartib.
  for (const r of [0, 1, 2]) {
    const group = sorted.filter(s => books.verifiedRank(s) === r);
    assert.deepEqual(group, group.slice().sort(books.compareClassWise));
  }
  assert.equal(books.verifiedLessons, 0, "chapter verified is not a verified lesson");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /sortedVerifiedFirst\(\)/, "library verified first");
  assert.match(app, /verifiedGroupLabel\(s\)/, "group heading shown");
});
