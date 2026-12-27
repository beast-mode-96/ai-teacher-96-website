"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const scan = require(path.join(root, "parent-scan.js"));
const drive = require(path.join(root, "parent-drive.js"));
const books = require(path.join(root, "books.js"));
const full = { board: "Punjab", syllabus: "Class 9 Maths",
  publisher: "PECTAA", book: "Mathematics", chapter: "1",
  lesson: "Matrices", page: "5", paragraph: "2",
  className: "9", subject: "Mathematics", studentName: "Ali",
  parentConsent: true,
  extractedText: "First para wording unchanged.\n\nSecond para." };

test("parent scan: consent + full source line required, not verified", () => {
  assert.equal(scan.validate(full, true).ok, true);
  assert.equal(scan.validate(full, false).ok, false);
  assert.ok(scan.validate({ ...full, publisher: "" }, true)
    .missing.includes("publisher"));
  const line = scan.sourceLine(full);
  assert.match(line, /^Board: Punjab \| Syllabus: Class 9 Maths \| Publisher: PECTAA \| Book: Mathematics \| Chapter: 1 \| Lesson: Matrices \| Page: 5 \| Paragraph: 2 \|/);
  assert.match(line, /parent-provided, not verified/);
});

test("teacher prepares scanned + government chapter before teaching", () => {
  const matches = scan.matchGovernment(full, books.BOOKS);
  assert.ok(matches.length > 0);
  const noGov = scan.prepare(full, null);
  assert.equal(noGov.ready, false);
  assert.equal(scan.canTeach(noGov), false);
  const prepared = scan.prepare(full, matches[0].book);
  assert.equal(prepared.ready, true);
  assert.deepEqual(prepared.paragraphs,
    ["First para wording unchanged.", "Second para."]);
  assert.equal(scan.canTeach(prepared), true);
  assert.equal(scan.prepare({ ...full, extractedText: "" },
    matches[0].book).ready, false);
});

test("parent Drive: student/class folders, own storage, no our server", () => {
  const prepared = scan.prepare(full, books.BOOKS[0]);
  assert.deepEqual(drive.folderPath(prepared),
    ["AI Teacher 96", "Ali", "9"]);
  assert.match(drive.fileName(prepared), /Mathematics - 1 - Page 5\.json/);
  assert.match(drive.exportJson(prepared), /ai-teacher-96-parent-scan/);
  const src = fs.readFileSync(path.join(root, "parent-drive.js"), "utf8");
  assert.match(src, /drive\.file/);
  assert.match(src, /www\.googleapis\.com/);
  assert.doesNotMatch(src, /msr4096\.com|workers\.dev/);
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /parentScanGate/);
  assert.match(app, /pendingSync/);
  assert.match(app, /teachScannedBtn/);
  const scanHtml = fs.readFileSync(path.join(root, "scan.html"), "utf8");
  for (const id of ["parentScanConsent", "scanBoard", "scanSyllabus",
    "scanPublisher", "scanLesson", "scanParagraph", "govMatchBtn",
    "teacherPrepareBtn", "gmailConnectBtn", "driveSyncBtn",
    "scanExportBtn", "scanDeleteBtn"])
    assert.match(scanHtml, new RegExp('id="' + id + '"'), id);
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(idx.indexOf('id="bookPageFrame"') <
    idx.indexOf('id="parentScanPage"'));
  assert.match(idx, /Parent scanned book/);
});

test("unlimited devices: copy per device, no cap", () => {
  assert.equal(drive.deviceLimit, "unlimited");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /addDeviceBtn/);
  assert.match(app, /pullLatest/);
  assert.match(app, /scanImportInput/);
  const scanHtml = fs.readFileSync(path.join(root, "scan.html"), "utf8");
  assert.match(scanHtml, /unlimited devices/);
  assert.match(scanHtml, /PC, laptop, tablet and phone/);
});

test("one login, Drive mandatory, key/backup/custodian sealed", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /Google Drive link is mandatory/);
  assert.match(app, /one login only, same parent/);
  assert.match(app, /keyBackupBtn/);
  const key = fs.readFileSync(path.join(root, "parent-key.js"), "utf8");
  assert.match(key, /AES-GCM/);
  assert.match(key, /custodian/);
  assert.doesNotMatch(key, /fetch\(/);
  const drv = fs.readFileSync(path.join(root, "parent-drive.js"), "utf8");
  assert.match(drv, /isLinked/);
  assert.match(drv, /encryptJson/);
  assert.match(drv, /decryptJson/);
  const scanHtml = fs.readFileSync(path.join(root, "scan.html"), "utf8");
  assert.match(scanHtml, /mandatory/);
  assert.match(scanHtml, /keyImportInput/);
});

test("recovery same email key, Simple pattern, fingerprint", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /fingerprintProof/);
  assert.match(app, /recoverKeySameEmail/);
  assert.match(app, /same email Google Drive after fingerprint/);
  const drv = fs.readFileSync(path.join(root, "parent-drive.js"), "utf8");
  assert.match(drv, /custodian-key-backup/);
  assert.match(drv, /email-mismatch/);
  assert.match(drv, /userinfo\.email/);
  const scanHtml = fs.readFileSync(path.join(root, "scan.html"), "utf8");
  assert.match(scanHtml, /same email se key le kar/);
  assert.match(scanHtml, /recoveryEmail/);
});
