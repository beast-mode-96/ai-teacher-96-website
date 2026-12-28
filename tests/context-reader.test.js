"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const cr = require(path.join(root, "context-reader.js"));

const PAGE = [
  "Chapter 3 Photosynthesis",
  "Photosynthesis is the process by which green plants make their own food using sunlight, water and air.",
  "Photosynthesis is important because it gives oxygen to the air and food to almost all living things.",
  "Through photosynthesis, plants take in carbon dioxide from the air and release oxygen back into it.",
  "For example, a mango tree uses photosynthesis every day to grow new leaves, flowers and fruit.",
  "Photosynthesis is different from respiration, whereas respiration releases energy from food inside cells."
].join("\n");

test("photo analysis: blank, ink text page, picture page", () => {
  const blank = new Uint8ClampedArray(64 * 64 * 4).fill(255);
  const b = cr.photoAnalysis(blank, 64, 64);
  assert.equal(b.blank, true); assert.equal(b.hasPicture, false);
  // Sparse dark lines = text ink, no picture.
  const text = new Uint8ClampedArray(64 * 64 * 4).fill(255);
  for (let y = 4; y < 64; y += 8)
    for (let x = 4; x < 56; x++) {
      const i = (y * 64 + x) * 4;
      text[i] = text[i + 1] = text[i + 2] = 20;
    }
  const t = cr.photoAnalysis(text, 64, 64);
  assert.equal(t.blank, false); assert.ok(t.inkRatio > 0.01);
  assert.equal(t.hasPicture, false);
  // Half the page solid colour = picture areas.
  const pic = new Uint8ClampedArray(64 * 64 * 4).fill(255);
  for (let y = 0; y < 32; y++)
    for (let x = 0; x < 64; x++) {
      const i = (y * 64 + x) * 4;
      pic[i] = 220; pic[i + 1] = 40; pic[i + 2] = 40;
    }
  const p = cr.photoAnalysis(pic, 64, 64);
  assert.equal(p.hasPicture, true); assert.ok(p.pictureCells >= 2);
  assert.ok(p.colourRatio > 0.3);
});

test("headings + concept from heading, exercise lines excluded", () => {
  assert.ok(cr.headingsOf(PAGE).includes("Chapter 3 Photosynthesis"));
  assert.equal(cr.conceptOf("Chapter 3 Photosynthesis", PAGE),
    "Photosynthesis");
  assert.equal(cr.isHeading("Exercise 3.1"), false);
  assert.equal(cr.isHeading(
    "Plants make food using sunlight and water every day."), false);
});

test("generator: 5 types, verified only with same-segment evidence", () => {
  const r = cr.generate(PAGE, { subject: "General Science",
    className: "6", board: "Punjab", book: "Science 6",
    chapter: "Photosynthesis", page: "41" });
  assert.equal(r.ok, true);
  assert.equal(r.concept, "Photosynthesis");
  assert.deepEqual(r.questions.map(q => q.type),
    ["what", "why", "how", "example", "difference"]);
  assert.equal(r.verifiedCount, 5);
  for (const q of r.questions) {
    assert.equal(q.verified, true, q.type);
    // Answer is a sentence from the page itself, unchanged.
    assert.ok(PAGE.replace(/\s+/g, " ").includes(q.answer), q.type);
    assert.match(q.sourceLine, /Board: Punjab/);
    assert.match(q.sourceLine, /Page: 41/);
    assert.match(q.sourceLine, /not verified/);
  }
});

test("generator: no evidence = not verified, no invented answer", () => {
  const page = "Chapter 1 Rivers\n" +
    "Rivers carry water from high mountains down to the wide sea every year. " +
    "Farmers near rivers grow wheat, rice, cotton and many vegetables in fields. " +
    "Boats travel on big rivers and carry people and goods between towns daily.";
  const r = cr.generate(page, { subject: "Social Studies" });
  assert.equal(r.ok, true);
  assert.ok(r.verifiedCount < 5);
  for (const q of r.questions)
    if (!q.verified) {
      assert.equal(q.answer, null, q.type);
      assert.match(q.verification, /not verified, no answer invented/);
    }
  // Too short / no concept: honest refusal, zero questions.
  assert.equal(cr.generate("Rivers flow.", {}).ok, false);
  assert.equal(cr.generate("", {}).questions.length, 0);
});

test("page: wired buttons, one theme, no inline style, honest status", () => {
  const html = fs.readFileSync(path.join(root, "context-reader.html"), "utf8");
  const js = fs.readFileSync(path.join(root, "context-reader.js"), "utf8");
  for (const id of ["crCameraBtn", "crGalleryBtn", "crReadBtn",
      "crMakeBtn", "crAnswersBtn", "crClearBtn", "crCameraInput",
      "crPhotoInput", "crPreviewImg", "crText", "crParentConfirm",
      "cr_subject", "cr_className", "cr_board", "cr_syllabus",
      "cr_publisher", "cr_book", "cr_chapter", "cr_lesson",
      "cr_page", "cr_paragraph", "cr_concept", "crQuestions"])
    assert.match(html, new RegExp('id="' + id + '"'), "missing " + id);
  for (const id of ["crCameraBtn", "crGalleryBtn", "crReadBtn",
      "crMakeBtn", "crAnswersBtn", "crClearBtn"])
    assert.match(js, new RegExp('\\$\\("' + id +
      '"\\)\\.addEventListener\\("click"'), "unwired " + id);
  assert.match(html, /capture="environment"/);
  assert.match(html, /theme\.css\?v=102/);
  assert.doesNotMatch(html, /<style|style="/, "no inline style");
  assert.match(html, /own Context Reader model is still training and is not live yet/);
  assert.match(html, /not production ready/);
  assert.match(html, /558 headings and 272 concepts/);
  assert.match(html, /1,360 questions and verified 30/);
  assert.match(html, /nothing is uploaded or saved/);
  assert.doesNotMatch(html + js, /model is now live|fully production ready/i);
  // Every local link/script on the page exists.
  for (const m of html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)) {
    if (/^(https?:|mailto:)/.test(m[1])) continue;
    assert.ok(fs.existsSync(path.join(root, m[1])), "missing " + m[1]);
  }
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, "duplicate id");
  // Linked from pilot + index, cached offline, in sitemap.
  assert.match(fs.readFileSync(path.join(root, "pilot.html"), "utf8"),
    /href="context-reader\.html"/);
  assert.match(fs.readFileSync(path.join(root, "index.html"), "utf8"),
    /href="context-reader\.html"/);
  assert.match(fs.readFileSync(path.join(root, "sw.js"), "utf8"),
    /context-reader\.html/);
  assert.match(fs.readFileSync(path.join(root, "sitemap.xml"), "utf8"),
    /context-reader\.html/);
  const theme = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  assert.match(theme, /\.crVerified/);
  assert.match(theme, /\.crNotVerified/);
});
