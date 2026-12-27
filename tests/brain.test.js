"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
test("Qwen brain disabled until verified book data exists", () => {
  assert.equal(fs.existsSync(path.join(root, "functions/api/brain.js")), false);
  assert.doesNotMatch(fs.readFileSync(path.join(root, "wrangler.toml"), "utf8"),
    /\[ai\]/);
});
