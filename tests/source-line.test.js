"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const src = require(path.join(root, "source-line.js"));

test("source line: one line, all six fields, nothing invented", () => {
  const line = src.sourceLine({ id: "fractions", topic: "Fractions",
    chapter: "Fractions", page: "42" });
  assert.equal(line.split("\n").length, 1);
  const order = ["Board:", "Syllabus:", "Publisher:", "Book:", "Chapter:",
    "Lesson:", "Page:", "Paragraph:"];
  let pos = -1;
  for (const f of order) { const i = line.indexOf(f);
    assert.ok(i > pos, f + " in exact order"); pos = i; }
  // Unverified chapter/page values from old data must not be shown
  // as book facts.
  assert.doesNotMatch(line, /Page: 42/);
  assert.match(line, /not verified yet/);
  assert.match(line, /not book wording yet/);
});

test("source line: verified book entry shows exact fields", () => {
  const line = src.sourceLine({ id: "x", topic: "T", source: {
    publisher: "P", book: "B", chapter: "C", lesson: "L", page: "9",
    paragraph: "2", licence: "written permission",
    wording: "book-unchanged" } });
  assert.match(line, /Board: Pakistan boards \| Syllabus: .* \| Publisher: P \| Book: B \| Chapter: C \| Lesson: L \| Page: 9 \| Paragraph: 2/);
  assert.match(line, /book wording, unchanged/);
  // Incomplete or unlicensed entries stay unverified.
  assert.match(src.sourceLine({ id: "y", topic: "T", source: {
    publisher: "P", book: "B" } }), /not verified yet/);
});

test("audit: invented lessons deleted, verified 0", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /const LESSONS = \[\];/);
  assert.deepEqual(src.audit([]),
    { total: 0, verifiedComplete: 0, missing: 0 });
});

test("website wires source line, no fake page, no Qwen rewording", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /AT96_SOURCE\.sourceLine\(lesson\)/);
  assert.match(app, /AT96_SOURCE\.sourceLine\(l\)/);
  assert.doesNotMatch(app, /" \/ Page " \+ (lesson|l)\.page/);
  assert.doesNotMatch(app, /await brainExplain/);
  for (const page of ["index.html", "lessons.html", "tests.html"])
    assert.match(fs.readFileSync(path.join(root, page), "utf8"),
      /source-line\.js\?v=71/);
  assert.match(fs.readFileSync(path.join(root, "sw.js"), "utf8"),
    /source-line\.js\?v=71/);
});

test("library browse order Board Syllabus Publisher Book Chapter Lesson Page Paragraph", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const lib = fs.readFileSync(path.join(root, "library.html"), "utf8");
  assert.match(lib, /Board, Syllabus, Publisher, Book, Chapter, Lesson, Page, Paragraph/);
  assert.match(lib, /id="libraryClass"/);
  assert.match(lib, /id="libraryBoard"/);
  for (const b of ["punjab", "federal", "sindh", "kp", "balochistan", "ajk", "oxford", "american", "ib", "cambridge", "british"])
    assert.ok(lib.includes('value="' + b + '"'), b);
  assert.match(app, /Board → Syllabus → Publisher → Book → Chapter → Lesson → Page → Paragraph/);
  assert.match(app, /function renderLibrary/);
  assert.match(app, /AT96_BOOKS\.sourceLine\(s\)/);
  assert.match(app, /No book-wise official book link verified for this board\/class yet/);
});
