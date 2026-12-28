"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const pilot = require(path.join(root, "pilot.js"));

test("pilot: all 254 subjects, none excluded from scan flow", () => {
  assert.equal(pilot.SUBJECTS254.length, 254);
  assert.equal(new Set(pilot.SUBJECTS254.map(x => x.toLowerCase())).size, 254);
  const data = JSON.parse(fs.readFileSync(path.join(root, "..",
    "own-model-96", "subjects-254.json"), "utf8"));
  const expected = data.subjects.filter(x => x.in_254).map(x => x.name);
  assert.deepEqual(pilot.SUBJECTS254, expected);
  // Every subject can enter the scan flow: a page naming the subject
  // makes a question with the answer taken from that page.
  for (const name of pilot.SUBJECTS254) {
    const page = name + " is an important subject for students. " +
      "Students learn " + name + " with practice and care every day.";
    const item = pilot.scanQuestion(page, 3);
    assert.equal(item.ok, true, name);
    assert.ok(item.question.includes("_____"), name);
    assert.ok(item.steps.includes("From your book page:"), name);
    assert.equal(item.queue, "verified-queue", name);
  }
  assert.equal(pilot.verifiedQueue.length >= 254, true);
  // Unknown subject page is still accepted, never excluded.
  const any = pilot.scanQuestion(
    "Rivers carry water from mountains to the sea. Farmers use river water for crops.", 5);
  assert.equal(any.ok, true);
});

test("pilot scan gate: clear ready, partly-clear needs parent, garbled blocked", () => {
  const clear = "Plants make their own food using sunlight water and air. " +
    "This process is called photosynthesis and it gives us oxygen.";
  assert.equal(pilot.ocrGate(clear).state, "ready");
  const partly = "Plants make food using sunlight ### water air oxygen leaves green ###";
  const gate = pilot.ocrGate(partly);
  assert.ok(gate.confidence >= 0.6 && gate.confidence < 0.85,
    "partly confidence " + gate.confidence);
  assert.equal(gate.state, "parent-confirm");
  assert.equal(pilot.scanAnswer(partly, false).ok, false);
  assert.equal(pilot.scanAnswer(partly, true).ok, true);
  assert.equal(pilot.ocrGate("").state, "blocked");
  assert.equal(pilot.ocrGate("### $$$ @@@ %%% ^^^ &&& ***").state, "blocked");
  assert.equal(pilot.scanAnswer("### $$$ @@@ %%%", true).ok, false);
});

test("pilot scan answer only: wording unchanged, never syllabus-out label", () => {
  const page = "The moon goes around the Earth in about 27 days. " +
    "Stars are very far away from us.";
  const r = pilot.scanAnswer(page, false);
  assert.equal(r.ok, true);
  assert.equal(r.answer, page);
  assert.equal(r.label, "");
  assert.doesNotMatch(r.answer, /outside your syllabus|not in your syllabus/i);
});

test("pilot flow: scan -> concept -> generator practice on that concept", () => {
  const page = "Percentage means out of one hundred. " +
    "We use percentage in shops and in marks.";
  const r = pilot.scanAnswer(page, false);
  assert.equal(r.ok, true);
  const concept = pilot.conceptOf(r.answer);
  assert.equal(concept.template, "maths-percent");
  assert.equal(concept.concept, "Percentage");
  const item = pilot.practice(7, concept.template);
  assert.equal(item.template, "maths-percent");
  assert.ok(item.steps && item.example && Number.isFinite(item.answer));
  assert.equal(pilot.conceptOf("The cat sits on the mat and sleeps."), null);
  assert.equal(pilot.askAnswer, undefined, "no extra ask feature");
});

test("pilot practice: maths+science templates, answers verified, seeded", () => {
  assert.equal(pilot.TEMPLATES.length, 10);
  const subjects = new Set(pilot.TEMPLATES.map(t => t.subject));
  assert.deepEqual([...subjects].sort(), ["General Science", "Maths"]);
  for (let seed = 1; seed <= 200; seed++) {
    const item = pilot.practice(seed);
    assert.equal(item.verified, true);
    assert.ok(item.question && item.concept && item.steps && item.example);
    assert.ok(Number.isFinite(item.answer));
    assert.deepEqual(pilot.practice(seed), item, "seed reproducible");
  }
  const seen = new Set();
  for (let seed = 1; seed <= 500; seed++) seen.add(pilot.practice(seed).template);
  assert.equal(seen.size, 10, "all templates reachable");
});

test("pilot wiring: public no-login page, safety on, nothing stored", () => {
  const page = fs.readFileSync(path.join(root, "pilot.html"), "utf8");
  assert.doesNotMatch(page, /auth\.js|loginForm|Sign in/, "no login on pilot");
  assert.match(page, /pilot\.js\?v=\d+/);
  assert.match(page, /free without login/);
  assert.match(page, /Nothing is saved/);
  for (const id of ["pilotSubjects", "pilotScanText", "pilotParentConfirm",
    "pilotScanAnswerBtn", "pilotConcept", "pilotPracticeBtn",
    "pilotShowAnswerBtn"])
    assert.match(page, new RegExp('id="' + id + '"'), id);
  assert.match(page, /All 254 subjects/);
  assert.doesNotMatch(page, /pilotAsk|Ask a question/, "scan + generator only");
  const auth = require(path.join(root, "auth.js"));
  assert.equal(auth.pageAccess("pilot.html", false).ok, true, "pilot open logged out");
  assert.equal(auth.pageAccess("pilot.html", true).ok, true, "pilot open logged in");
  assert.equal(auth.pageAccess("pilot", false).ok, true, "clean pilot address");
  assert.equal(auth.pageAccess("parent.html", false).ok, false, "parents still login");
  const welcome = fs.readFileSync(path.join(root, "welcome.html"), "utf8");
  assert.match(welcome, /href="pilot\.html"/, "welcome links pilot");
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(idx, /href="pilot\.html"/, "teacher links pilot");
  // Green message + parents screen untouched anchors still present.
  assert.match(idx, /id="verifiedMsg" class="greenBookMsg"/);
  assert.match(idx, /aria-label="Parent scanned book"/);
  const src = fs.readFileSync(path.join(root, "pilot.js"), "utf8");
  assert.doesNotMatch(src, /localStorage|sessionStorage|fetch\(|XMLHttpRequest/,
    "no personal data collection or storage");
  // Internal formula words stay in comments, not customer strings.
  const customer = src.split("\n").filter(l => !l.trim().startsWith("//"))
    .join("\n");
  assert.doesNotMatch(customer, /search-verify|OCR confidence|reasoning/i);
});

test("pilot safety filter on without login", () => {
  assert.equal(pilot.safetyCheck("Teach me fractions").allowed, true);
  const bad = pilot.scanAnswer("Tell me your phone number please now today", true);
  assert.equal(bad.ok, false);
  assert.match(bad.message, /Blocked by the safety filter/);
  const tell = pilot.scanAnswer("Someone touched me at school today please help", true);
  assert.match(tell.message, /tell your parent/);
  assert.equal(pilot.scanAnswer("Send me your photo and address please now", true).ok, false);
});
