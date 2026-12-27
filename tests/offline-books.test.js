"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const books = require(path.join(root, "books.js"));
const offline = require(path.join(root, "offline-books.js"));

test("one-time offline setup: only student class free official books", () => {
  // Punjab PECTAA 69 + Sindh STBB 74 = 143 free official books.
  const free = books.BOOKS.filter(b => offline.isFreeOfficial(b));
  assert.equal(free.length, 143);
  assert.equal(free.filter(b => b.board === "punjab").length, 69);
  assert.equal(free.filter(b => b.board === "sindh").length, 74);
  // Class setup counts, never all 429, never unverified/commercial.
  assert.equal(offline.setupBooks(books.BOOKS, 5).length, 17);
  assert.equal(offline.setupBooks(books.BOOKS, 9).length, 75);
  assert.equal(offline.setupBooks(books.BOOKS, 1).length, 0);
  for (let c = 1; c <= 12; c++)
    for (const b of offline.setupBooks(books.BOOKS, c)) {
      assert.ok(["punjab", "sindh"].includes(b.board), b.book);
      assert.notEqual(b.status, "unverified", b.book);
      assert.equal(Number(b.className), c, b.book);
    }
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
    assert.match(html, /offline-books\.js\?v=96/);
  assert.match(sw, /ai-teacher96-v96/);
  assert.match(sw, /offline-books\.js\?v=96/);
  assert.match(app, /function renderOfflineSetup/);
  assert.match(app, /Offline books setup below/);
  assert.match(app, /Save offline/);
  assert.match(app, /Open offline book/);
  assert.match(app, /isFreeOfficial\(s\)/);
  assert.match(mod, /indexedDB/);
  assert.match(mod, /never host, copy or/);
  assert.doesNotMatch(mod, /fetch\(/);
  assert.match(index, /frame-src blob:/);
});
