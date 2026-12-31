"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "functions/api/brain.js"), "utf8");
const modulePromise = import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"));
test("cloud brain rejects raw customer questions without reading the body or running a model", async () => {
  const brain=await modulePromise;
  let reads=0,calls=0;
  const request = { headers: new Headers({origin:"https://teacher.msr4096.com"}), async json(){ reads++; return {question:"synthetic private question",lesson:{text:"synthetic private book text"}}; }, async text(){reads++;return "private";} };
  const r=await brain.onRequestPost({request,env:{AI:{run:async()=>{calls++;return {response:'{"safe":true,"match":true}'};}}}});
  assert.equal(r.status,410);
  assert.equal(reads,0);assert.equal(calls,0);
  assert.equal(JSON.stringify(await r.json()).includes("private"),false);
});
test("cloud brain advertises local-only mode and no server AI", async () => {
  const brain=await modulePromise;
  const r=await brain.onRequestGet();
  assert.equal(r.status,200);
  assert.deepEqual(await r.json(),{ok:true,mode:"local-only",serverAI:false,wording:"unchanged"});
});
test("teaching UI has no cloud brain request and retains local lesson wording", () => {
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  assert.doesNotMatch(app,/api\/brain|brainExplain/);
  assert.match(app,/const lesson = lessonFor\(q\)/);
  assert.match(app,/safetyVerdict\(q\)/);
  assert.match(app,/explained \|\| lesson\[code\]/);
  assert.doesNotMatch(fs.readFileSync(path.join(root,"wrangler.toml"),"utf8"),/^\[ai\]/m);
});
