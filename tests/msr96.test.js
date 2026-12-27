"use strict";
/* MSR 96 background fingerprint approval tests: never a gate. */
const assert = require("assert");
const fs = require("fs");
const path = require("path");

let store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
let mode = "ok";
global.PublicKeyCredential = function () {};
Object.defineProperty(global,"navigator",{value: { credentials: {
  create: async () => ({ rawId: new Uint8Array([1, 2, 3]).buffer }),
  get: async () => { if (mode === "cancel") throw new Error("cancelled");
    return { id: "x" }; }
} }});
const msr = require("../msr96.js");

(async () => {
  let n = 0; const ok = (c, m) => { assert(c, m); n++; };
  ok(msr.gate === false && msr.backgroundSecurity === true, "background not gate");
  ok(msr.sensitiveActions.length === 4, "4 sensitive actions");
  // not enrolled -> fallback, approved (not blocked)
  let r = await msr.requestApproval("delete-account");
  ok(r.approved && r.method === "fallback-not-enrolled", "not enrolled fallback");
  // enrol then fingerprint approval
  r = await msr.enrolFingerprint("parent1");
  ok(r.ok && msr.enrolled(), "enrolled");
  r = await msr.requestApproval("export-data");
  ok(r.approved && r.method === "fingerprint", "fingerprint approval");
  // cancelled -> fallback, still approved (never a gate)
  mode = "cancel";
  r = await msr.requestApproval("delete-child");
  ok(r.approved && r.method === "fallback-cancelled", "cancel fallback");
  // non-sensitive passes through
  r = await msr.requestApproval("open-lesson");
  ok(r.approved && r.method === "not-sensitive", "non-sensitive");
  // audit log capped entries, no personal data fields
  const log = msr.auditLog();
  ok(log.length >= 4 && log.every(e => e.action && e.method && e.at &&
    Object.keys(e).length === 3), "audit clean");
  // wiring present in app + parent page
  const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const parent = fs.readFileSync(path.join(__dirname, "..", "parent.html"), "utf8");
  for (const a of msr.sensitiveActions)
    ok(app.includes('msr96Approve("' + a + '")'), "wired " + a);
  ok(parent.includes("msr96.js") && parent.includes("addFingerprintBtn"), "parent page wired");
  console.log("msr96 tests " + n + "/" + n + " pass");
})().catch(e => { console.error(e); process.exit(1); });
