"use strict";
/* AI Teacher 96 simple local parent account (Sultan, 2026-12-20).
   Public Teacher page shows Sign up / Sign in first. After sign in or
   sign up, go straight to the Teacher page (Sultan correction). A
   logged-in visit to login/signup also goes to Teacher. Core values are private
internal only, no page (Sultan). Every other page opens only
   after signup/login. No extra login system (Sultan removed it: zyada ho
   jayega). Account + session stay in this phone/browser only; no
   server memory, no money. Password is stored only as a salted
   SHA-256 hash, never as plain text. */
(function (root) {
  var ACCOUNT_KEY = "aiTeacher96.account.v1";
  var SESSION_KEY = "aiTeacher96.session.v1";
  var PUBLIC_PAGES = ["index.html", "login.html", "signup.html", ""];
  var PROTECTED_PAGES = ["parent.html", "lessons.html", "scan.html",
    "tests.html", "library.html"];
  var PHRASE_WORDS = ["sun", "moon", "book", "star", "river", "garden",
    "light", "friend", "school", "hope", "peace", "brave"];

  function store() { try { return root.localStorage; } catch (e) { return null; } }
  function read(key) {
    try { var s = store(); return s ? JSON.parse(s.getItem(key) || "null") : null; }
    catch (e) { return null; }
  }
  function write(key, value) {
    var s = store(); if (!s) return false;
    try { s.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function remove(key) { var s = store(); if (s) try { s.removeItem(key); } catch (e) {} }

  function cleanUsername(u) { return String(u || "").trim().toLowerCase(); }
  function getAccount() { var a = read(ACCOUNT_KEY); return a && a.username ? a : null; }
  function getSession() {
    var s = read(SESSION_KEY), a = getAccount();
    if (!s || !a || s.username !== a.username) return null;
    var started = new Date(s.loginAt).getTime();
    if (!started || Date.now() - started > 30 * 86400000) { remove(SESSION_KEY); return null; }
    return s;
  }
  function isLoggedIn() { return !!getSession(); }
  function currentPage() {
    var p = String((root.location && root.location.pathname) || "");
    return p.split("/").pop() || "index.html";
  }
  function pageAccess(page, loggedIn) {
    if (loggedIn && (page === "login.html" || page === "signup.html"))
      return { ok: false, redirect: "index.html" };
    if (PUBLIC_PAGES.indexOf(page) !== -1) return { ok: true, redirect: null };
    if (PROTECTED_PAGES.indexOf(page) !== -1)
      return loggedIn ? { ok: true, redirect: null }
        : { ok: false, redirect: "login.html?next=" + encodeURIComponent(page) };
    return { ok: true, redirect: null };
  }
  function safeNext(next) {
    return "index.html";
  }
  function makePhrase(seed) {
    var n = 0, str = String(seed || "ai-teacher-96");
    for (var i = 0; i < str.length; i++) n = (n * 31 + str.charCodeAt(i)) >>> 0;
    var words = [];
    for (var j = 0; j < 4; j++) {
      n = (n * 1103515245 + 12345) >>> 0;
      words.push(PHRASE_WORDS[n % PHRASE_WORDS.length]);
    }
    return words.join("-") + "-" + (100 + (n % 900));
  }
  function randomSalt() {
    var out = "";
    try {
      var buf = new Uint8Array(12);
      root.crypto.getRandomValues(buf);
      buf.forEach(function (b) { out += ("0" + b.toString(16)).slice(-2); });
    } catch (e) { out = String(Date.now()) + Math.random(); }
    return out;
  }
  function fallbackHash(text) {
    var h1 = 0x811c9dc5, h2 = 0x01000193;
    for (var r = 0; r < 500; r++)
      for (var i = 0; i < text.length; i++) {
        h1 = Math.imul(h1 ^ text.charCodeAt(i), 0x01000193) >>> 0;
        h2 = Math.imul(h2 + text.charCodeAt(i) + r, 0x85ebca6b) >>> 0;
      }
    return "local-" + h1.toString(16) + "-" + h2.toString(16);
  }
  function hashPassword(salt, password) {
    var text = salt + "|" + String(password || "");
    if (root.crypto && root.crypto.subtle && root.TextEncoder) {
      return root.crypto.subtle.digest("SHA-256", new root.TextEncoder().encode(text))
        .then(function (buf) {
          return Array.from(new Uint8Array(buf)).map(function (b) {
            return ("0" + b.toString(16)).slice(-2);
          }).join("");
        }).catch(function () { return fallbackHash(text); });
    }
    return Promise.resolve(fallbackHash(text));
  }
  function validateSignup(input) {
    input = input || {};
    var name = String(input.name || "").trim();
    var username = cleanUsername(input.username);
    var password = String(input.password || "");
    if (!name || !username || !password) return { ok: false, status: "fill-all" };
    if (!/^[a-z0-9._-]{3,30}$/.test(username)) return { ok: false, status: "username-invalid" };
    if (password.length < 8) return { ok: false, status: "password-short" };
    if (input.confirm !== undefined && String(input.confirm) !== password)
      return { ok: false, status: "password-mismatch" };
    return { ok: true, name: name, username: username };
  }
  function startSession(account) {
    write(SESSION_KEY, { username: account.username, loginAt: new Date().toISOString() });
    return getSession();
  }
  function signup(input) {
    var v = validateSignup(input);
    if (!v.ok) return Promise.resolve(v);
    var existing = getAccount();
    if (existing && existing.username === v.username)
      return Promise.resolve({ ok: false, status: "user-exists" });
    if (existing) return Promise.resolve({ ok: false, status: "account-exists-login" });
    var salt = randomSalt();
    return hashPassword(salt, input.password).then(function (hash) {
      var account = { name: v.name, username: v.username, salt: salt, hash: hash,
        phrase: makePhrase(v.username + "|" + salt), createdAt: new Date().toISOString() };
      if (!write(ACCOUNT_KEY, account)) return { ok: false, status: "storage-failed" };
      startSession(account);
      return { ok: true, status: "signed-up", account: publicAccount(account) };
    });
  }
  function login(input) {
    input = input || {};
    var username = cleanUsername(input.username);
    var account = getAccount();
    if (!username || !String(input.password || ""))
      return Promise.resolve({ ok: false, status: "fill-all" });
    if (!account || account.username !== username)
      return Promise.resolve({ ok: false, status: "wrong-login" });
    return hashPassword(account.salt, input.password).then(function (hash) {
      if (hash !== account.hash) return { ok: false, status: "wrong-login" };
      startSession(account);
      return { ok: true, status: "logged-in", account: publicAccount(account) };
    });
  }
  function logout() { remove(SESSION_KEY); return { ok: true, status: "logged-out" }; }
  function publicAccount(a) {
    return a ? { name: a.name, username: a.username, phrase: a.phrase } : null;
  }
  function currentAccount() { return isLoggedIn() ? publicAccount(getAccount()) : null; }

  var api = { accountKey: ACCOUNT_KEY, sessionKey: SESSION_KEY,
    publicPages: PUBLIC_PAGES, protectedPages: PROTECTED_PAGES,
    getAccount: getAccount, getSession: getSession, isLoggedIn: isLoggedIn,
    currentPage: currentPage, pageAccess: pageAccess, safeNext: safeNext,
    validateSignup: validateSignup, signup: signup, login: login,
    logout: logout, currentAccount: currentAccount, makePhrase: makePhrase };
  root.AT96Auth = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  /* Guard runs in <head> before the page body is shown: a protected
     page without login goes straight to login, keeping ?next=. */
  if (root.location && typeof root.location.replace === "function") {
    var access = pageAccess(currentPage(), isLoggedIn());
    if (!access.ok && access.redirect) root.location.replace(access.redirect);
  }
})(typeof window !== "undefined" ? window : globalThis);
