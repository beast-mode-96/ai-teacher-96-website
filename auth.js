"use strict";
/* AI Teacher 96 simple local parent account (Sultan, 2026-12-20).
   Public Teacher page shows Sign up / Sign in first. After sign in or
   sign up, go straight to the Teacher page (Sultan correction). A
   logged-in visit to login/signup also goes to Teacher. Core values are private
internal only, no page (Sultan). Every other page opens only
   after signup/login. No extra login system (Sultan removed it: zyada ho
   jayega). Account + session stay in this phone/browser only; no
   server memory, no money. PROTOTYPE local gate only, not verified identity/security boundary.
   Password: PBKDF2-HMAC-SHA256 (WebCrypto), CSPRNG salt, fail closed. */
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
  function csprng(bytes) {
    if (!root.crypto || !root.crypto.getRandomValues) throw new Error("secure-random-unavailable");
    var buf = new Uint8Array(bytes); root.crypto.getRandomValues(buf); return buf;
  }
  function hex(buf) { return Array.from(buf).map(function(b){return ("0"+b.toString(16)).slice(-2);}).join(""); }
  function unhex(h) { var a=new Uint8Array(h.length/2); for(var i=0;i<a.length;i++) a[i]=parseInt(h.substr(i*2,2),16); return a; }
  function makePhrase() { // CSPRNG only; display/recovery phrase, not identity proof
    var b=csprng(9), words=[];
    for (var j=0;j<4;j++) words.push(PHRASE_WORDS[b[j]%PHRASE_WORDS.length]);
    return words.join("-")+"-"+(100+(((b[4]<<8)|b[5])%900));
  }
  function randomSalt() { return hex(csprng(16)); }
  var PBKDF2_ITERATIONS = 210000;
  function subtle() {
    if (!root.crypto || !root.crypto.subtle || !root.TextEncoder) throw new Error("webcrypto-unavailable");
    return root.crypto.subtle;
  }
  function deriveBits(password, saltHex, iterations, bits) {
    return subtle().importKey("raw", new root.TextEncoder().encode(String(password||"")), "PBKDF2", false, ["deriveBits","deriveKey"])
      .then(function(key){ return subtle().deriveBits({name:"PBKDF2",salt:unhex(saltHex),iterations:iterations,hash:"SHA-256"},key,bits); });
  }
  function hashPassword(salt, password, iterations) {
    return deriveBits(password, salt, iterations||PBKDF2_ITERATIONS, 256)
      .then(function(buf){ return hex(new Uint8Array(buf)); });
  }
  function legacyHash(salt, password) { // migration check only, never for new accounts
    return subtle().digest("SHA-256", new root.TextEncoder().encode(salt+"|"+String(password||"")))
      .then(function(buf){ return hex(new Uint8Array(buf)); });
  }
  function timingSafeEqual(a,b){ a=String(a); b=String(b); var d=a.length^b.length;
    for(var i=0;i<Math.max(a.length,b.length);i++) d|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0); return d===0; }
  function b64(buf){ var bin=""; new Uint8Array(buf).forEach(function(x){bin+=String.fromCharCode(x);}); return root.btoa(bin); }
  function unb64(t){ var bin=root.atob(t), a=new Uint8Array(bin.length); for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i); return a; }
  /* Encryption-at-rest prototype for exports: AES-256-GCM, key from
     password via PBKDF2. Honest limit: in-app records still local. */
  function encryptText(password, text) {
    var salt=randomSalt(), iv=csprng(12);
    return subtle().importKey("raw",new root.TextEncoder().encode(String(password||"")),"PBKDF2",false,["deriveKey"])
    .then(function(k){return subtle().deriveKey({name:"PBKDF2",salt:unhex(salt),iterations:PBKDF2_ITERATIONS,hash:"SHA-256"},k,{name:"AES-GCM",length:256},false,["encrypt"]);})
    .then(function(key){return subtle().encrypt({name:"AES-GCM",iv:iv},key,new root.TextEncoder().encode(text));})
    .then(function(ct){return JSON.stringify({v:1,alg:"AES-256-GCM+PBKDF2-SHA256",iterations:PBKDF2_ITERATIONS,salt:salt,iv:b64(iv),data:b64(ct)});});
  }
  function decryptText(password, payload) {
    var o=JSON.parse(payload);
    return subtle().importKey("raw",new root.TextEncoder().encode(String(password||"")),"PBKDF2",false,["deriveKey"])
    .then(function(k){return subtle().deriveKey({name:"PBKDF2",salt:unhex(o.salt),iterations:o.iterations,hash:"SHA-256"},k,{name:"AES-GCM",length:256},false,["decrypt"]);})
    .then(function(key){return subtle().decrypt({name:"AES-GCM",iv:unb64(o.iv)},key,unb64(o.data));})
    .then(function(pt){return new root.TextDecoder().decode(pt);});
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
    var salt, phrase;
    try { salt = randomSalt(); phrase = makePhrase(); subtle(); }
    catch (e) { return Promise.resolve({ ok:false, status:"secure-crypto-unavailable" }); }
    return hashPassword(salt, input.password).then(function (hash) {
      var account = { name: v.name, username: v.username, salt: salt, hash: hash,
        kdf: "PBKDF2-SHA256", iterations: PBKDF2_ITERATIONS,
        phrase: phrase, createdAt: new Date().toISOString() };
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
    var check = account.kdf === "PBKDF2-SHA256"
      ? hashPassword(account.salt, input.password, account.iterations)
      : legacyHash(account.salt, input.password);
    return check.then(function (hash) {
      if (!timingSafeEqual(hash, account.hash)) return { ok: false, status: "wrong-login" };
      if (account.kdf !== "PBKDF2-SHA256") { // upgrade legacy hash
        var salt; try { salt = randomSalt(); } catch(e){ return {ok:false,status:"secure-crypto-unavailable"}; }
        return hashPassword(salt, input.password).then(function(h2){
          account.salt=salt; account.hash=h2; account.kdf="PBKDF2-SHA256";
          account.iterations=PBKDF2_ITERATIONS; write(ACCOUNT_KEY, account);
          startSession(account);
          return { ok:true, status:"logged-in", account: publicAccount(account) };
        });
      }
      startSession(account);
      return { ok: true, status: "logged-in", account: publicAccount(account) };
    }).catch(function(){ return { ok:false, status:"secure-crypto-unavailable" }; });
  }
  function logout() { remove(SESSION_KEY); return { ok: true, status: "logged-out" }; }
  function deleteAccount() { remove(SESSION_KEY); remove(ACCOUNT_KEY); return { ok:true, status:"account-deleted" }; }
  function publicAccount(a) {
    return a ? { name: a.name, username: a.username, phrase: a.phrase } : null;
  }
  function currentAccount() { return isLoggedIn() ? publicAccount(getAccount()) : null; }

  var api = { accountKey: ACCOUNT_KEY, sessionKey: SESSION_KEY,
    publicPages: PUBLIC_PAGES, protectedPages: PROTECTED_PAGES,
    getAccount: getAccount, getSession: getSession, isLoggedIn: isLoggedIn,
    currentPage: currentPage, pageAccess: pageAccess, safeNext: safeNext,
    validateSignup: validateSignup, signup: signup, login: login,
    logout: logout, deleteAccount: deleteAccount, currentAccount: currentAccount,
    makePhrase: makePhrase, encryptText: encryptText, decryptText: decryptText,
    prototype: true, securityBoundary: false };
  root.AT96Auth = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  /* Guard runs in <head> before the page body is shown: a protected
     page without login goes straight to login, keeping ?next=. */
  if (root.location && typeof root.location.replace === "function") {
    var access = pageAccess(currentPage(), isLoggedIn());
    if (!access.ok && access.redirect) root.location.replace(access.redirect);
  }
})(typeof window !== "undefined" ? window : globalThis);
