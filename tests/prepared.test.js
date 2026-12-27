"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");

function loadPrepared() {
  global.window = {};
  delete require.cache[require.resolve(path.join(root, "prepared.js"))];
  require(path.join(root, "prepared.js"));
  return global.window.AT96_PREPARED;
}

test("prepared pack: 10 passes, every lesson activity+test ready, English first", () => {
  const { meta, packs } = loadPrepared();
  assert.equal(meta.lessons, 214);
  assert.equal(meta.catalog, 158);
  assert.equal(meta.subjects, 68);
  assert.equal(meta.routineDays, 72);
  assert.equal(meta.passes, 10);
  assert.equal(meta.syllabusReads, 2140);
  assert.equal(meta.activities, 214);
  assert.equal(meta.testQuestions, 642);
  assert.equal(meta.sourceLang, "en");
  assert.deepEqual(meta.adoptLangs, ["ur", "pa"]);
  assert.deepEqual(meta.reviseDays, [1, 3, 7, 14, 30]);
  const ids = Object.keys(packs);
  assert.equal(ids.length, 214);
  for (const id of ids) {
    const p = packs[id];
    assert.match(p.citation, /Class \d+ \//);
    for (const c of ["en", "ur", "pa"]) assert.ok(p.activity[c].length > 10, id + c);
    assert.equal(p.test.length, 3);
    for (const t of p.test) {
      for (const c of ["en", "ur", "pa"]) assert.ok(t.q[c], id + t.kind + c);
      assert.ok(t.keys.length > 0, id + t.kind);
    }
    assert.deepEqual(p.reviseDays, [1, 3, 7, 14, 30]);
  }
  // English wording ready for routine/monthly/parent report/safety.
  const w = meta.englishWording;
  assert.equal(w.routine.themes.length, 12);
  assert.match(w.monthly.note, /not a psychological diagnosis/);
  assert.match(w.safety.notInSyllabus, /not in your syllabus/);
  assert.ok(w.parentReport.lessonsWeek && w.safety.tellParent);
  // No scores/ranking/labels/diagnosis in prepared English material.
  const enText = ids.map((id) => packs[id].activity.en).join(" ");
  assert.doesNotMatch(enText, /\b(score|ranking|diagnosis|adhd|autism)\b/i);
});

test("website wires prepared pack + cache, app uses activity", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /AT96_PREPARED\.packs\[lesson\.id\]/);
  assert.equal((app.match(/activityWord: "/g) || []).length, 3);
  for (const page of ["index.html", "lessons.html", "tests.html"]) {
    assert.match(fs.readFileSync(path.join(root, page), "utf8"), /prepared\.js\?v=60/);
  }
  assert.match(fs.readFileSync(path.join(root, "sw.js"), "utf8"), /prepared\.js\?v=60/);
});

test("Qwen prepare mode: chunk only, safety, English notes, capped", async () => {
  const brain = await import(path.join(root, "functions/api/brain.js"));
  assert.equal(brain.validatePrepareRequest({ chunk: "Class 5 Maths Fractions" }), null);
  assert.equal(brain.validatePrepareRequest({ chunk: "" }), "chunk");
  assert.equal(brain.validatePrepareRequest({ chunk: "my phone 03001234567" }), "safety");
  // Urdu "answer" must not be blocked as gambling (substring bug fixed).
  assert.equal(brain.cleanAnswer("جواب درست ہے"), "جواب درست ہے");
  const msgs = brain.buildPrepareMessages({ chunk: "Class 5 Maths Fractions" });
  assert.match(msgs[0].content, /preparing lessons in English/);
  let seen = null;
  const env = { AI: { run: async (model, input) => { seen = { model, input };
    return { response: "Teach fractions first with roti example. Check with 3/4." }; } } };
  const req = new Request("https://teacher.msr4096.com/api/brain", {
    method: "POST", headers: { "content-type": "application/json",
      origin: "https://teacher.msr4096.com" },
    body: JSON.stringify({ mode: "prepare", chunk: "Class 5 Maths Fractions" }) });
  const res = await brain.onRequestPost({ request: req, env });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.match(data.note, /fractions/);
  assert.equal(data.source, "syllabus-prepare");
  assert.equal(seen.input.max_tokens, 340);
});

test("3D Zara style teacher: parent chooses, no default, lightweight", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "theme.css"), "utf8");
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const parent = fs.readFileSync(path.join(root, "parent.html"), "utf8");
  assert.match(app, /Zara style female teacher/);
  assert.match(app, /teacher3d/);
  assert.match(app, /prefers-reduced-motion/);
  assert.match(css, /perspective:700px/);
  assert.match(css, /rotateX\(var\(--tiltX/);
  assert.match(css, /teacherFloat/);
  // No default preselect: empty option first, face starts unchosen.
  assert.match(idx, /id="teacherFace" class="teacherFace" data-gender=""/);
  assert.match(parent, /id="teacherGender"><option value=""/);
  assert.match(idx, /id="teacherGenderChange"><option value=""/);
  // No external asset/library for the teacher.
  assert.doesNotMatch(idx, /<(script|img)[^>]+src="https?:\/\//);
});

test("one reusable teacher video + reaction map, no new video per answer", () => {
  const { meta } = loadPrepared();
  assert.deepEqual(Object.keys(meta.reactions).sort(),
    ["encourage","gentleCorrect","happy","listening","question","rest","speaking","thinking"]);
  for (const r of Object.values(meta.reactions)) assert.ok(r.when && r.line);
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /function setReaction/);
  assert.match(app, /setReaction\("thinking"\)/);
  assert.match(app, /setReaction\("listening"\)/);
  assert.match(app, /passed \? "happy" : "encourage"/);
  assert.match(app, /teacher-" \+ face\.dataset\.gender \+ "\.webm"/);
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(idx, /id="teacherVideo"[^>]*muted loop playsinline/);
  assert.match(idx, /data-reaction="rest"/);
  for (const g of ["female", "male"]) {
    const f = path.join(root, `teacher-${g}.webm`);
    assert.ok(fs.existsSync(f), f);
    assert.ok(fs.statSync(f).size < 300000, "lightweight " + g);
  }
});
