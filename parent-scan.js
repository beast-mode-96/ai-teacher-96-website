// AI Teacher 96 parent book scan (Sultan 2026-12-27): parents scan
// their own child's book. Teacher first learns BOTH the scanned book
// and the matching government syllabus chapter from the official
// library, then teaches the child from the added syllabus. Wording
// stays unchanged from the parent's own book, private use on this
// device only. A parent scan is parent-provided, NOT verified, and
// is never presented as verified book data. Nothing is uploaded:
// OCR, preparation and teaching all run on this device.
(function (root) {
  "use strict";
  var FIELDS = ["board", "syllabus", "publisher", "book", "chapter",
    "lesson", "page", "paragraph"];
  function clean(v) { return String(v || "").replace(/\s+/g, " ").trim(); }
  function sourceLine(s) {
    s = s || {};
    return "Board: " + (clean(s.board) || "parent to confirm") +
      " | Syllabus: " + (clean(s.syllabus) || "parent to confirm") +
      " | Publisher: " + (clean(s.publisher) || "parent to confirm") +
      " | Book: " + (clean(s.book) || "parent to confirm") +
      " | Chapter: " + (clean(s.chapter) || "parent to confirm") +
      " | Lesson: " + (clean(s.lesson) || "parent to confirm") +
      " | Page: " + (clean(s.page) || "parent to confirm") +
      " | Paragraph: " + (clean(s.paragraph) || "parent to confirm") +
      " | Wording: parent's own book, unchanged, private use on this device" +
      " | Status: parent-provided, not verified";
  }
  function validate(s, consent) {
    var missing = FIELDS.filter(function (f) { return !clean((s || {})[f]); });
    if (!consent) missing.unshift("parent-consent");
    return { ok: missing.length === 0, missing: missing };
  }
  function tokens(v) {
    return clean(v).toLowerCase().split(/[^a-z0-9\u0600-\u06ff]+/)
      .filter(function (w) { return w.length > 2; });
  }
  // Match the scanned chapter to a government syllabus book in the
  // official library by class + subject/book/chapter words. This is
  // a suggestion only; the parent confirms the match. No match is
  // invented: score 0 entries are never returned.
  function matchGovernment(scan, books) {
    var want = tokens([scan.subject, scan.book, scan.chapter, scan.lesson]
      .join(" "));
    var cls = clean(scan.className);
    return (books || []).map(function (b) {
      var hay = tokens([b.book, b.syllabus, b.boardName].join(" "));
      var score = want.filter(function (w) { return hay.indexOf(w) !== -1; }).length;
      if (cls && String(b.className) === cls) score += 2;
      if (clean(scan.board) && clean(b.boardName).toLowerCase()
          .indexOf(clean(scan.board).toLowerCase()) !== -1) score += 2;
      return { book: b, score: score };
    }).filter(function (m) { return m.score > 2; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 8);
  }
  // Teacher preparation, on-device: split the scanned page text into
  // paragraphs WITHOUT changing any wording, index keywords for
  // finding, and bind the government chapter the parent confirmed.
  // Teaching is blocked until preparation is complete.
  function prepare(scan, govBook) {
    var text = String((scan && scan.extractedText) || "");
    var paragraphs = text.split(/\n\s*\n|\r\n\s*\r\n/)
      .map(function (p) { return p.trim(); }).filter(Boolean);
    if (!paragraphs.length && text.trim()) paragraphs = [text.trim()];
    var v = validate(scan, scan && scan.parentConsent);
    var ready = v.ok && paragraphs.length > 0 && !!govBook;
    return { ready: ready, missing: v.missing,
      needsText: paragraphs.length === 0, needsGovMatch: !govBook,
      paragraphs: paragraphs,
      keywords: tokens(text).filter(function (w, i, a) {
        return a.indexOf(w) === i; }).slice(0, 80),
      source: scan, govBookId: govBook ? govBook.id : "",
      govSourceLine: govBook && root.AT96_BOOKS
        ? root.AT96_BOOKS.sourceLine(govBook) : "",
      preparedAt: ready ? new Date().toISOString() : "" };
  }
  function canTeach(prepared) {
    return !!(prepared && prepared.ready && prepared.paragraphs &&
      prepared.paragraphs.length && prepared.govBookId);
  }
  var api = { FIELDS: FIELDS, sourceLine: sourceLine, validate: validate,
    matchGovernment: matchGovernment, prepare: prepare, canTeach: canTeach };
  root.AT96_PARENT_SCAN = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
