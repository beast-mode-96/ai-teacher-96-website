"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const books = require(path.join(root, "books.js"));
const offline = require(path.join(root, "offline-books.js"));

test("one-time offline setup: all student class books, free download only official", () => {
  // Punjab PECTAA 69 + Sindh STBB 74 = 143 free official books.
  const free = books.BOOKS.filter(b => offline.isFreeOfficial(b));
  assert.equal(free.length, 143);
  assert.equal(free.filter(b => b.board === "punjab").length, 69);
  assert.equal(free.filter(b => b.board === "sindh").length, 74);
  // Class setup counts: every library book of the class can be
  // saved offline by the parent (429 total across library).
  assert.equal(offline.setupBooks(books.BOOKS, 5).length, 29);
  assert.equal(offline.setupBooks(books.BOOKS, 9).length, 91);
  assert.equal(offline.setupBooks(books.BOOKS, 1).length, 25);
  assert.equal(books.BOOKS.filter(b => offline.canSaveOffline(b)).length, 429);
  // Download kinds: 143 free books, 32 syllabus/sample PDF entries,
  // 254 publisher shop pages with no book file to download.
  const kinds = {};
  for (const b of books.BOOKS) {
    const k = offline.downloadKind(b); kinds[k] = (kinds[k] || 0) + 1; }
  assert.deepEqual(kinds,
    { "free-book": 143, "free-pdf": 32, "official-page": 254 });
  for (let c = 1; c <= 12; c++)
    for (const b of offline.setupBooks(books.BOOKS, c))
      assert.equal(Number(b.className), c, b.book);
  assert.deepEqual(offline.progress([{ id: "a" }, { id: "b" }], ["a"]),
    { done: 1, total: 2, complete: false });
  assert.equal(offline.isPdf({ name: "book.pdf", type: "" }), true);
  assert.equal(offline.isPdf({ name: "book.txt", type: "text/plain" }), false);
});

test("offline setup wired: parent, library, teacher, shell, no hosting", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const parent = fs.readFileSync(path.join(root, "parent.html"), "utf8");
  const library = fs.readFileSync(path.join(root, "library.html"), "utf8");
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const mod = fs.readFileSync(path.join(root, "offline-books.js"), "utf8");
  assert.match(parent, /id="offlineSetupBox"/);
  assert.match(parent, /Offline books/);
  for (const html of [parent, library, index])
    assert.match(html, /offline-books\.js\?v=102/);
  assert.match(sw, /ai-teacher96-v103/);
  assert.match(sw, /context-reader\.html/);
  assert.match(sw, /offline-books\.js\?v=102/);
  assert.match(app, /function renderOfflineSetup/);
  assert.match(app, /Offline books setup below/);
  assert.match(app, /Save offline/);
  assert.match(app, /Save offline/);
  assert.match(app, /canSaveOffline\(s\)/);
  assert.match(mod, /indexedDB/);
  assert.match(mod, /never host, copy or/);
  assert.doesNotMatch(mod, /fetch\(/);
  assert.match(index, /frame-src blob:/);
});

test("429 books subject setup + Drive show", () => {
  const counts = {};
  for (const b of books.BOOKS) {
    const sub = offline.subjectOf(b); counts[sub] = (counts[sub] || 0) + 1; }
  assert.equal(Object.values(counts).reduce((a, c) => a + c, 0), 429);
  assert.equal(counts.Maths, 43); assert.equal(counts.English, 41);
  assert.equal(offline.setupBooks(books.BOOKS, 5, "Maths").length, 4);
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const parent = fs.readFileSync(path.join(root, "parent.html"), "utf8");
  const library = fs.readFileSync(path.join(root, "library.html"), "utf8");
  const drive = fs.readFileSync(path.join(root, "parent-drive.js"), "utf8");
  assert.match(parent, /id="offlineSubject"/);
  assert.match(parent, /Connect Google Drive/);
  assert.match(parent, /id="driveBooksBox"/);
  assert.match(library, /greenBookMsg/); assert.match(parent, /id="offlineSubject"/);
  assert.match(app, /Save to Drive/);
  assert.match(app, /connectDriveBooks/);
  assert.match(drive, /uploadBookFile/);
  assert.match(drive, /listBookFiles/);
  assert.match(drive, /Offline books/);
});
