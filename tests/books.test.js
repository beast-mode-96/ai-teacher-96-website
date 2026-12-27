"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const books = require(path.join(root, "books.js"));

test("verified only: no unverified entry live, verified lessons 0", () => {
  assert.equal(books.SOURCES.length, 0);
  // Books-wise: every book its own separate official PDF link,
  // never a whole-website link (Sultan 2026-12-27).
  assert.equal(books.BOOKS.length, 258);
  assert.equal(books.COUNTS.punjabBooks, 72);
  assert.equal(books.COUNTS.sindhBooks, 74);
  assert.equal(books.COUNTS.privateOfficialSyllabusSampleLinks, 18);
  assert.equal(books.COUNTS.federalBooks, 26);
  assert.equal(books.COUNTS.publisherOfficialPerBookLinksAdded, 94);
  assert.equal(books.COUNTS.paramountBooks, 7);
  assert.equal(books.COUNTS.cantabBooks, 87);
  assert.equal(books.COUNTS.totalBooks, 258);
  assert.equal(books.COUNTS.ajkGilgitBooks, 0);
  assert.ok(books.BOOKS.every(s => /^https:\/\//.test(s.url)));
  assert.equal(new Set(books.BOOKS.map(s => s.url)).size, 258);
  for (const whole of ["https://pectaa.edu.pk/books-and-publications/",
    "https://www.nbf.org.pk/online-books", "https://ebooks.stbb.edu.pk/"])
    assert.ok(!books.BOOKS.some(s => s.url === whole), whole);
  for (const shared of ["https://afaq.edu.pk/category/textbooks/page/17/",
    "https://oup.com.pk/media/pdf/school-textbook-catalogue-2026-27.pdf",
    "https://www.nbf.org.pk/chapters-of-text-books",
    "https://www.caravanbookhouse.com/all-books",
    "https://cantabpublisher.com/product-category/fbise/grade-9/"])
    assert.ok(!books.BOOKS.some(s => s.url === shared), shared);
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
    "audio-ur.js", "functions/api/brain.js"])
    assert.equal(fs.existsSync(path.join(root, f)), false, f + " deleted");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /const LESSONS = \[\];/);
  assert.match(app, /const QUIZ = \[\];/);
  assert.doesNotMatch(app, /AT96_PREPARED|AT96_CURRICULA/);
  for (const page of ["index.html", "lessons.html", "library.html",
    "tests.html", "parent.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.doesNotMatch(html, /prepared\.js|curricula\.js|routine72\.js/, page);
    assert.match(html, /books\.js\?v=71/, page);
  }
  assert.doesNotMatch(fs.readFileSync(path.join(root, "sw.js"), "utf8"),
    /prepared\.js|curricula\.js|routine72\.js/);
});
test("teacher design: spoken words below stage, full book page below", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.ok(html.indexOf('class="lessonStage"') < html.indexOf('id="spokenWords"'));
  assert.ok(html.indexOf('id="spokenWords"') < html.indexOf('id="bookPageFrame"'));
  assert.match(html, /Teacher is reading \/ explaining/);
  assert.match(app, /setSpokenWords\(text\)/);
  assert.match(app, /initBookPage/);
});
test("library side by side: official beside parent scanned, phone stacked", () => {
  const lib = fs.readFileSync(path.join(root, "library.html"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(lib, /class="librarySideBySide"/);
  assert.ok(lib.indexOf("Official library books") < lib.indexOf("Scanned books from parents"));
  assert.ok(lib.indexOf('id="libraryBox"') < lib.indexOf('id="parentScannedBox"'));
  assert.match(lib, /parent-scan\.js\?v=71/, "parent scan source line on library");
  assert.match(lib, /Parent-provided, not verified/);
  assert.match(lib, /Board, Syllabus, Publisher, Book, Chapter, Lesson, Page, Paragraph/);
  assert.match(theme, /\.librarySideBySide\{display:grid;grid-template-columns:1fr;/, "phone stacked");
  assert.match(theme, /@media\(min-width:700px\)\{\.librarySideBySide\{grid-template-columns:1fr 1fr/, "tablet/laptop/PC side by side");
  assert.match(app, /function renderParentScannedLibrary/);
  assert.match(app, /parent-provided, not verified/);
  assert.match(app, /renderParentScannedLibrary\(\); \} initBookPage/);
});
