// AI Teacher 96 verified book entries only (Sultan 2026-12-27).
// Delete all previous data. An entry may go live only when a person
// with the physical/official book in hand can verify it offline:
// Board, Syllabus, Publisher, Book, Chapter, Lesson, Page and
// Paragraph exact, plus licence/permission for unchanged wording.
// No unverified entry is live. Verified entries: 0.
(function (root) {
  "use strict";
  var SOURCES = [];
  function sourceLine(s) {
    return "Board: " + s.boardName +
      " | Syllabus: " + s.syllabus +
      " | Publisher: " + s.publisher +
      " | Book: " + s.book +
      " | Chapter: " + s.chapter +
      " | Lesson: " + s.lesson +
      " | Page: " + s.page +
      " | Paragraph: " + s.paragraph +
      " | Wording: book wording, unchanged";
  }
  function isVerified(s) {
    if (!s) return false;
    var fields = ["boardName", "syllabus", "publisher", "book",
      "chapter", "lesson", "page", "paragraph", "licence"];
    for (var i = 0; i < fields.length; i++)
      if (!String(s[fields[i]] || "").trim()) return false;
    return s.wording === "book-unchanged" && s.offlineVerified === true;
  }
  var api = { SOURCES: SOURCES.filter(isVerified), sourceLine: sourceLine,
    isVerified: isVerified, verifiedLessons: 0 };
  root.AT96_BOOKS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
