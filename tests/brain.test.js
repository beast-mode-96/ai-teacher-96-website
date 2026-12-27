"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");

test("Qwen brain: syllabus only, safety before/after, no identity/audio", async () => {
  const brain = await import(path.join(root, "functions/api/brain.js"));
  assert.match(brain.MODEL, /qwen/i);
  const good = { question: "What is a fraction?", lang: "en",
    lesson: { label: "Class 5 / Maths / Fractions", text: "A fraction is part of a whole." } };
  assert.equal(brain.validateBrainRequest(good), null);
  assert.equal(brain.validateBrainRequest({ ...good, lesson: null }), "lesson");
  assert.equal(brain.validateBrainRequest({ ...good, question: "my phone is 03001234567" }), "safety");
  assert.equal(brain.validateBrainRequest({ ...good, lang: "xx" }), "lang");
  const msgs = brain.buildMessages(good);
  assert.match(msgs[0].content, /ONLY the supplied syllabus lesson/);
  assert.match(msgs[1].content, /part of a whole/);
  assert.equal(brain.cleanAnswer("A fraction is part of a whole."), "A fraction is part of a whole.");
  assert.equal(brain.cleanAnswer("see https://example.com now"), "see now");
  assert.equal(brain.cleanAnswer(""), "");
  // Mock Qwen: endpoint explains only, citation/example/check stay client-side.
  let seen = null;
  const env = { AI: { run: async (model, input) => { seen = { model, input };
    return { response: "A fraction means one part of a whole thing." }; } } };
  const req = new Request("https://teacher.msr4096.com/api/brain", {
    method: "POST", headers: { "content-type": "application/json",
      origin: "https://teacher.msr4096.com" },
    body: JSON.stringify(good) });
  const res = await brain.onRequestPost({ request: req, env });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.match(data.answer, /part of a whole/);
  assert.match(seen.model, /qwen/i);
  assert.equal(seen.input.max_tokens, 220);
  // No lesson = refused before any model call.
  seen = null;
  const req2 = new Request("https://teacher.msr4096.com/api/brain", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ question: "quantum football", lang: "en" }) });
  assert.equal((await brain.onRequestPost({ request: req2, env })).status, 400);
  assert.equal(seen, null);
  // Cross-origin refused; missing binding fails closed to lesson fallback.
  const req3 = new Request("https://teacher.msr4096.com/api/brain", {
    method: "POST", headers: { "content-type": "application/json",
      origin: "https://evil.example" }, body: JSON.stringify(good) });
  assert.equal((await brain.onRequestPost({ request: req3, env })).status, 403);
  const req4 = new Request("https://teacher.msr4096.com/api/brain", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify(good) });
  assert.equal((await brain.onRequestPost({ request: req4, env: {} })).status, 503);
});

test("website wires brain with fallback + refuse, no parent key", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /fetch\("api\/brain"/);
  assert.match(app, /explained \|\| lesson\[code\]/);
  assert.match(app, /notInSyllabus/);
  assert.equal((app.match(/notInSyllabus:/g) || []).length, 3);
  assert.doesNotMatch(app, /api[_-]?key/i);
  const wrangler = fs.readFileSync(path.join(root, "wrangler.toml"), "utf8");
  assert.match(wrangler, /\[ai\][\s\S]*binding = "AI"/);
});
