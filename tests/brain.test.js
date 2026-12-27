"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
test("four-model brain Qwen DeepSeek Gemma Mistral, wording unchanged", () => {
  const brain = fs.readFileSync(path.join(root, "functions/api/brain.js"), "utf8");
  for (const m of ["@cf/qwen/qwen3.8-27b",
    "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
    "@cf/google/gemma-4-26b-a4b-it",
    "@cf/mistralai/mistral-small-3.1-24b-instruct"])
    assert.match(brain, new RegExp(m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(brain, /answer: lessonText/);
  assert.match(fs.readFileSync(path.join(root, "wrangler.toml"), "utf8"), /\[ai\]/);
});
