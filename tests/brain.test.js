"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
test("three-model brain Gemma Qwen DeepSeek, Mistral removed, wording unchanged", () => {
  const brain = fs.readFileSync(path.join(root, "functions/api/brain.js"), "utf8");
  for (const m of ["@cf/qwen/qwen3.8-27b",
    "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
    "@cf/google/gemma-4-26b-a4b-it"])
    assert.match(brain, new RegExp(m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.doesNotMatch(brain, /@cf\/mistralai|MODELS\.mistral|models\.mistral/);
  assert.match(brain, /answer: lessonText/);
  assert.match(fs.readFileSync(path.join(root, "wrangler.toml"), "utf8"), /\[ai\]/);
});
