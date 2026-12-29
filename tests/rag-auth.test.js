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

function loadAuth(store, auth96) {
  global.localStorage = { getItem: k => store[k] ?? null,
    setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } };
  if (auth96) global.Auth96 = auth96; else delete global.Auth96;
  delete require.cache[require.resolve(path.join(root, "auth.js"))];
  return require(path.join(root, "auth.js"));
}

test("auth P1#2: signIn96 username alone cannot create trusted session; pilot stays open", async () => {
  // No Auth96 client loaded: direct call creates no account/session.
  let store = {};
  let auth = loadAuth(store, null);
  let r = await auth.signIn96("victim1");
  assert.equal(r.ok, false); assert.equal(r.status, "auth96-unavailable");
  assert.equal(store[auth.accountKey], undefined);
  assert.equal(store[auth.sessionKey], undefined);
  assert.equal(auth.isLoggedIn(), false);
  assert.equal(auth.currentAccount(), null);
  // Forged result object instead of a username creates nothing.
  r = await auth.signIn96({ ok: true, username: "victim1" });
  assert.equal(r.ok, false); assert.equal(auth.isLoggedIn(), false);
  // Pilot learning stays open without login; parent page stays protected.
  assert.deepEqual(auth.pageAccess("pilot.html", false), { ok: true, redirect: null });
  assert.deepEqual(auth.pageAccess("context-reader.html", false), { ok: true, redirect: null });
  assert.equal(auth.pageAccess("parent.html", false).ok, false);
  assert.equal(auth.pageAccess("index.html", false).ok, false);

  // Auth96 present but proof not verified (no live session): nothing created.
  store = {};
  auth = loadAuth(store, { createClient: () => ({
    signIn: async () => ({ ok: true, username: "victim1" }),
    isSignedIn: () => false, session: () => null }) });
  r = await auth.signIn96("victim1");
  assert.equal(r.ok, false); assert.equal(r.status, "proof-refused");
  assert.equal(store[auth.accountKey], undefined);
  assert.equal(auth.isLoggedIn(), false);

  // Auth96 proof refused (fingerprint/server): rejects, nothing created.
  store = {};
  auth = loadAuth(store, { createClient: () => ({
    signIn: async () => { const e = new Error("refused"); e.code = "proof_refused"; throw e; },
    isSignedIn: () => false, session: () => null }) });
  await assert.rejects(() => auth.signIn96("victim1"), /refused/);
  assert.equal(store[auth.accountKey], undefined);
  assert.equal(auth.isLoggedIn(), false);

  // Verified Auth96 state (auth96.js sets this only after server-verified
  // fingerprint proof): session is created and marked verified.
  store = {};
  const now = Date.now();
  auth = loadAuth(store, { createClient: () => ({
    signIn: async () => ({ ok: true, username: "parent96" }),
    isSignedIn: () => true,
    session: () => ({ username: "parent96", signedInAt: now,
      expiresAt: now + 3600000 }) }) });
  r = await auth.signIn96("parent96");
  assert.equal(r.ok, true); assert.equal(auth.isLoggedIn(), true);
  assert.equal(JSON.parse(store[auth.sessionKey]).verifiedVia, "auth96");
  assert.equal(auth.pageAccess("parent.html", auth.isLoggedIn()).ok, true);
  delete global.Auth96;
});

test("auth P1#2: legacy unverified 96 session is dropped, pilot still open", () => {
  const store = {};
  const auth = loadAuth(store, null);
  const now = new Date().toISOString();
  store[auth.accountKey] = JSON.stringify(
    { name: "victim1", username: "victim1", kdf: "96", phrase: "x" });
  store[auth.sessionKey] = JSON.stringify(
    { username: "victim1", loginAt: now, lastActiveAt: now });
  assert.equal(auth.isLoggedIn(), false);
  assert.equal(store[auth.sessionKey], undefined);
  assert.equal(auth.pageAccess("pilot.html", false).ok, true);
  assert.equal(auth.pageAccess("parent.html", false).ok, false);
});

test("safety gate: app categories on website, teaching not blocked", () => {
  const s = fs.readFileSync(path.join(root, "app.js"), "utf8");
  for (const code of ["self_harm", "personal_data", "contact_stranger",
      "violence", "drugs_gambling", "adult"])
    assert.match(s, new RegExp('code:"' + code + '"'), code);
  assert.equal((s.match(/tellParent: "/g) || []).length, 3, "tellParent en/ur/pa");
  assert.doesNotMatch(s, /const blocked =/, "old substring blocklist gone");
});
