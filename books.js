// AI Teacher 96 book verification library (Sultan 2026-12-27).
// Official PDF/book links are in the library FOR VERIFICATION only:
// a person opens the official book and checks Board, Syllabus,
// Publisher, Book, Chapter, Lesson, Page, Paragraph exact, offline
// or in the PDF. No book wording is copied here. A lesson goes live
// only after that check plus licence/permission for unchanged
// wording. Verified lessons: 0. No unverified lesson is live.
(function (root) {
  "use strict";
  var VERIFICATION_SOURCES = [
    { id: "punjab-pectaa", board: "punjab", boardName: "Punjab",
      syllabus: "Class 1-12 official textbooks",
      publisher: "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
      book: "Books and Publications - official e-books list (PDFs inside)",
      classes: [1,2,3,4,5,6,7,8,9,10,11,12],
      url: "https://pectaa.edu.pk/books-and-publications/",
      licence: "Official e-books free for students; republication permission not stated - verification link only, no wording copied",
      booksFound: "official list; exact count not stated on page checked" },
    { id: "federal-nbf", board: "federal", boardName: "Federal (FBISE)",
      syllabus: "Class 1-12 official textbooks",
      publisher: "National Book Foundation (NBF)",
      book: "Read Books Online - official online books (PDFs inside)",
      classes: [1,2,3,4,5,6,7,8,9,10,11,12],
      url: "https://www.nbf.org.pk/online-books",
      licence: "Copyright National Book Foundation, all rights reserved - verification link only, no wording copied",
      booksFound: "official portal; exact count not stated on page checked" },
    { id: "sindh-stbb", board: "sindh", boardName: "Sindh",
      syllabus: "ECCE to Class XII official textbooks, Sindhi, Urdu and English medium",
      publisher: "Sindh Textbook Board (STBB), Jamshoro",
      book: "STBB eBooks Portal - Free Digital Library (PDFs inside)",
      classes: [1,2,3,4,5,6,7,8,9,10,11,12],
      url: "https://ebooks.stbb.edu.pk/",
      licence: "Official free digital library for students; republication permission not stated - verification link only, no wording copied",
      booksFound: "196+ textbooks stated on official portal" },
    { id: "ajk-gb-nbf", board: "ajk", boardName: "AJK / Gilgit-Baltistan",
      syllabus: "Class 1-12, National Book Foundation textbooks",
      publisher: "National Book Foundation (NBF)",
      book: "Read Books Online - official online books (PDFs inside)",
      classes: [1,2,3,4,5,6,7,8,9,10,11,12],
      url: "https://www.nbf.org.pk/online-books",
      licence: "Copyright National Book Foundation, all rights reserved - verification link only, no wording copied",
      booksFound: "same official NBF portal as Federal" }
  ];
  // Boards/curricula with no verified official PDF link yet: shown
  // in counts/report only, never as a live lesson entry.
  var MISSING_SOURCES = ["Khyber Pakhtunkhwa (KPTBB)",
    "Balochistan (BTBB)", "Oxford", "American", "IB", "Cambridge",
    "British"];
  var SOURCES = []; // verified lessons only; none yet
  function sourceLine(s) {
    return "Board: " + s.boardName +
      " | Syllabus: " + s.syllabus +
      " | Publisher: " + s.publisher +
      " | Book: " + s.book +
      " | Chapter: verify in official PDF" +
      " | Lesson: verify in official PDF" +
      " | Page: verify in official PDF" +
      " | Paragraph: verify in official PDF" +
      " | Wording: not copied here - read unchanged in official PDF";
  }
  function isVerified(s) {
    if (!s) return false;
    var fields = ["boardName", "syllabus", "publisher", "book",
      "chapter", "lesson", "page", "paragraph", "licence"];
    for (var i = 0; i < fields.length; i++)
      if (!String(s[fields[i]] || "").trim()) return false;
    return s.wording === "book-unchanged" && s.offlineVerified === true;
  }
  var api = { SOURCES: SOURCES.filter(isVerified),
    VERIFICATION_SOURCES: VERIFICATION_SOURCES,
    MISSING_SOURCES: MISSING_SOURCES,
    sourceLine: sourceLine, isVerified: isVerified,
    verifiedLessons: 0 };
  root.AT96_BOOKS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
