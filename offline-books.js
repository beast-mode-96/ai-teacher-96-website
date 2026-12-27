// AI Teacher 96 one-time offline book setup (Sultan 2026-12-27).
// All 429 library books can be saved offline by the parent: free
// official books (Punjab PECTAA + Sindh STBB, free for education,
// not for sale) are downloaded from the official board page; the
// other 286 entries link to publisher shop/sample pages where no
// free book file exists, so the parent saves their own purchased or
// scanned PDF once. The file stays on this device (IndexedDB) and,
// on request, in the parent's own Google Drive. We never host, copy or
// resell book files on our website or server, and no book wording
// is copied. Setup shows only the student's own class books; the
// library shows Save offline on every book. Google Drive copy needs
// the Google client ID setup first; device offline works now.
(function (root) {
  "use strict";
  var DB_NAME = "aiTeacher96.offlineBooks.v1";
  var STORE = "books";
  function openDb() {
    return new Promise(function (resolve, reject) {
      if (!root.indexedDB) { reject(new Error("offline-not-supported")); return; }
      var req = root.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE))
          db.createObjectStore(STORE, { keyPath: "id" });
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error("offline-open-failed")); };
    });
  }
  function tx(mode, run) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(STORE, mode);
        var store = t.objectStore(STORE);
        var out;
        try { out = run(store); } catch (e) { reject(e); return; }
        t.oncomplete = function () { db.close(); resolve(out && out._value); };
        t.onerror = function () { db.close(); reject(t.error || new Error("offline-save-failed")); };
        if (out && out.addEventListener) {
          out.addEventListener("success", function () { out._value = out.result; });
        }
      });
    });
  }
  function isPdf(file) {
    return !!file && (file.type === "application/pdf" ||
      /\.pdf$/i.test(file.name || ""));
  }
  function saveBookFile(book, file) {
    if (!book || !book.id) return Promise.resolve({ ok: false, status: "no-book" });
    if (!isPdf(file)) return Promise.resolve({ ok: false, status: "pdf-only",
      message: "Choose the downloaded PDF file." });
    var record = {
      id: book.id, book: book.book || "", board: book.board || "",
      boardName: book.boardName || "", className: book.className,
      sourceUrl: book.url || "", fileName: file.name || "book.pdf",
      type: "application/pdf", size: file.size || 0,
      savedAt: new Date().toISOString(), blob: file
    };
    var persist = (root.navigator && root.navigator.storage &&
      root.navigator.storage.persist)
      ? root.navigator.storage.persist().catch(function () { return false; })
      : Promise.resolve(false);
    return persist.then(function () {
      return tx("readwrite", function (store) { return store.put(record); });
    }).then(function () {
      return { ok: true, status: "saved-offline", id: record.id,
        size: record.size, message: "Saved offline on this device." };
    }).catch(function (e) {
      return { ok: false, status: "save-failed",
        message: "Could not save offline (" + (e && e.message || e) + ")." };
    });
  }
  function getSaved(id) {
    return tx("readonly", function (store) { return store.get(id); })
      .then(function (r) { return r || null; })
      .catch(function () { return null; });
  }
  function listSaved() {
    return tx("readonly", function (store) { return store.getAll(); })
      .then(function (rows) {
        return (rows || []).map(function (r) {
          return { id: r.id, book: r.book, board: r.board,
            className: r.className, size: r.size, savedAt: r.savedAt,
            fileName: r.fileName };
        });
      }).catch(function () { return []; });
  }
  function removeSaved(id) {
    return tx("readwrite", function (store) { return store.delete(id); })
      .then(function () { return { ok: true }; })
      .catch(function () { return { ok: false }; });
  }
  // One-time setup list: only this student's class, all library
  // books of that class. Free government official books download
  // from the official page; every other book is saved offline from
  // the parent's own purchased/scanned PDF, never copied by us.
  var FREE_BOARDS = { punjab: 1, sindh: 1 };
  function isFreeOfficial(book) {
    return !!book && book.status !== "unverified" && !!FREE_BOARDS[book.board];
  }
  // Subject from the book title only (no invented subject data).
  var SUBJECTS = ["English", "Urdu", "Sindhi", "Maths", "Science",
    "Biology", "Chemistry", "Physics", "Computer", "Islamiyat",
    "Social Studies", "General Knowledge", "Arabic",
    "Pakistan Studies", "Other"];
  function subjectOf(book) {
    var t = String((book && book.book) || "").toLowerCase();
    if (/biology/.test(t)) return "Biology";
    if (/chemistry/.test(t)) return "Chemistry";
    if (/physics/.test(t)) return "Physics";
    if (/computer/.test(t)) return "Computer";
    if (/pakistan studies/.test(t)) return "Pakistan Studies";
    if (/social|mashrati|smajhi|samaji/.test(t)) return "Social Studies";
    if (/general knowledge|g\.k/.test(t)) return "General Knowledge";
    if (/islamiyat|islamiat|mazhabi|tarjuma|quran|religious/.test(t)) return "Islamiyat";
    if (/arabic/.test(t)) return "Arabic";
    if (/math|riazi|riyazi/.test(t)) return "Maths";
    if (/science/.test(t)) return "Science";
    if (/english/.test(t)) return "English";
    if (/sindhi|asaan sindhi|asan sindhi/.test(t)) return "Sindhi";
    if (/urdu|qaida/.test(t)) return "Urdu";
    return "Other";
  }
  function setupBooks(books, classNo, subject) {
    var cls = Number(classNo);
    return (books || []).filter(function (b) {
      return Number(b.className) === cls &&
        (!subject || subjectOf(b) === subject);
    });
  }
  // What the official link actually gives: a free book download, a
  // free syllabus/sample PDF, or a publisher shop page (no file).
  function downloadKind(book) {
    if (isFreeOfficial(book)) return "free-book";
    if (/\.pdf(\?|$)/i.test(String((book && book.url) || "")))
      return "free-pdf";
    return "official-page";
  }
  function canSaveOffline(book) { return !!book && !!book.id; }
  function progress(books, savedIds) {
    var saved = {};
    (savedIds || []).forEach(function (id) { saved[id] = 1; });
    var done = (books || []).filter(function (b) { return saved[b.id]; }).length;
    return { done: done, total: (books || []).length,
      complete: (books || []).length > 0 && done === (books || []).length };
  }
  var api = { saveBookFile: saveBookFile, getSaved: getSaved,
    listSaved: listSaved, removeSaved: removeSaved,
    setupBooks: setupBooks, progress: progress, isPdf: isPdf,
    isFreeOfficial: isFreeOfficial, downloadKind: downloadKind,
    canSaveOffline: canSaveOffline, SUBJECTS: SUBJECTS,
    subjectOf: subjectOf };
  root.AT96_OFFLINE_BOOKS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
