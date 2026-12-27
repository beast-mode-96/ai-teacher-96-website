// AI Teacher 96 source line (Sultan 2026-12-27): every lesson and
// answer shows ONE line - Publisher | Book | Chapter | Lesson | Page |
// Paragraph. Nothing is invented: a field is shown only when a real
// book source has been verified and recorded in the registry below.
// Until then the line says so honestly, and the wording status says
// the lesson text is our original wording, not book wording.
// Book wording may be used unchanged only where the licence or
// written permission allows it (see SOURCE-LINE-2026-12-27.md).
(function (root) {
  "use strict";
  // Verified book sources, keyed by lesson id. Empty until a real
  // book is obtained, checked page by page, and its licence allows
  // unchanged wording. Entry shape:
  // { publisher, book, chapter, lesson, page, paragraph, licence,
  //   wording: "book-unchanged" }
  var REGISTRY = {};
  var MISSING = "not verified yet";
  function clean(v) { return String(v || "").replace(/\s+/g, " ").trim(); }
  function sourceFor(lesson) {
    if (!lesson) return null;
    var s = REGISTRY[lesson.id] || lesson.source || null;
    if (!s) return null;
    var fields = ["publisher", "book", "chapter", "lesson", "page", "paragraph"];
    for (var i = 0; i < fields.length; i++)
      if (!clean(s[fields[i]])) return null;
    if (s.wording !== "book-unchanged" || !clean(s.licence)) return null;
    return s;
  }
  function sourceLine(lesson) {
    var s = sourceFor(lesson);
    var lessonName = clean(lesson && (lesson.topic || lesson.label)) || MISSING;
    if (s) {
      return "Publisher: " + clean(s.publisher) +
        " | Book: " + clean(s.book) +
        " | Chapter: " + clean(s.chapter) +
        " | Lesson: " + clean(s.lesson) +
        " | Page: " + clean(s.page) +
        " | Paragraph: " + clean(s.paragraph) +
        " | Wording: book wording, unchanged";
    }
    return "Publisher: " + MISSING +
      " | Book: " + MISSING +
      " | Chapter: " + MISSING +
      " | Lesson: " + lessonName +
      " | Page: " + MISSING +
      " | Paragraph: " + MISSING +
      " | Wording: our original wording, not book wording yet";
  }
  function audit(lessons) {
    var list = lessons || [];
    var complete = 0;
    list.forEach(function (l) { if (sourceFor(l)) complete++; });
    return { total: list.length, verifiedComplete: complete,
      missing: list.length - complete };
  }
  var api = { REGISTRY: REGISTRY, sourceFor: sourceFor,
    sourceLine: sourceLine, audit: audit, MISSING: MISSING };
  root.AT96_SOURCE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
