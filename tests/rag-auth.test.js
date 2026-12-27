"use strict";
const test = require("node:test"), assert = require("node:assert"),
  fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const rag = require(path.join(root, "rag.js"));

function lessons() {
  const s = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const start = s.indexOf("const LESSONS = [");
  const end = s.indexOf("];", start);
  const raw=s.slice(start + "const LESSONS = ".length, end + 2); return JSON.parse(raw.replace(/;$/,""));
}

test("rag: invented lessons deleted, honest miss on empty", () => {
  const L = lessons(); assert.equal(L.length, 0);
  const idx = rag.buildIndex(L);
  assert.equal(rag.best(idx, "how do plants make food sunlight"), null);
  assert.equal(rag.best(idx, ""), null);
  assert.equal(rag.generative, false); assert.equal(rag.onDevice, true);
});

test("auth: session idle/background lock, lockout, PBKDF2 600k", async () => {
  const store = {};
  global.localStorage = { getItem: k => store[k] ?? null,
    setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } };
  delete require.cache[require.resolve(path.join(root, "auth.js"))];
  const auth = require(path.join(root, "auth.js"));
  const s = fs.readFileSync(path.join(root, "auth.js"), "utf8");
  assert.match(s, /600000/); assert.match(s, /visibilitychange/);
  assert.match(s, /5 \* 60000/); assert.match(s, /30 \* 60000/);
  const up = await auth.signup({ name: "Parent", username: "parent1",
    password: "correct horse", confirm: "correct horse" });
  assert.equal(up.ok, true); assert.equal(auth.isLoggedIn(), true);
  // Idle >30 min locks.
  const sess = JSON.parse(store[auth.sessionKey]);
  sess.lastActiveAt = new Date(Date.now() - 31 * 60000).toISOString();
  store[auth.sessionKey] = JSON.stringify(sess);
  assert.equal(auth.isLoggedIn(), false);
  // 5 wrong logins lock further tries.
  for (let i = 0; i < 5; i++)
    assert.equal((await auth.login({ username: "parent1", password: "wrong-pass" })).status, "wrong-login");
  assert.equal((await auth.login({ username: "parent1", password: "correct horse" })).status, "locked-try-later");
  // Export round trip + hostile iterations refused.
  const enc = await auth.encryptText("pw123456", "hello");
  assert.equal(await auth.decryptText("pw123456", enc), "hello");
  const bad = JSON.parse(enc); bad.iterations = 999999999;
  await assert.rejects(() => auth.decryptText("pw123456", JSON.stringify(bad)));
});

test("safety gate: app categories on website, teaching not blocked", () => {
  const s = fs.readFileSync(path.join(root, "app.js"), "utf8");
  for (const code of ["self_harm", "personal_data", "contact_stranger",
      "violence", "drugs_gambling", "adult"])
    assert.match(s, new RegExp('code:"' + code + '"'), code);
  assert.equal((s.match(/tellParent: "/g) || []).length, 3, "tellParent en/ur/pa");
  assert.doesNotMatch(s, /const blocked =/, "old substring blocklist gone");
});
