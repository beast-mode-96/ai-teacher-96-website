"use strict";
/* AI Teacher 96 simple local parent account (Sultan, 2026-12-20).
   Adult login is mandatory (Sultan, 2026-12-27): without login only
   the welcome page is public; everything else, Teacher included,
   opens inside after an adult signs in. Old login/signup links land
   on the welcome page. After sign in, go straight to the Teacher
   page (or the page asked for). A logged-in visit to the welcome
   page also goes to Teacher. Core values are private
internal only, no page (Sultan).  No extra login system (Sultan removed it: zyada ho
   jayega). Account + session stay in this phone/browser only; no
   server memory, no money. PROTOTYPE local gate only, not verified identity/security boundary.
   Password: PBKDF2-HMAC-SHA256 (WebCrypto), CSPRNG salt, fail closed. */
(function (root) {
  var ACCOUNT_KEY = "aiTeacher96.account.v1";
  var SESSION_KEY = "aiTeacher96.session.v1";
  var PUBLIC_PAGES = ["welcome.html", "pilot.html", "context-reader.html"]; // pilot no-login (Sultan 2026-12-28, until 10M verified questions); Context Reader web page same pilot scope (Sultan 2026-12-28)
  var LEGACY_PAGES = ["login.html", "signup.html"];
  var PROTECTED_PAGES = ["index.html", "parent.html", "lessons.html", "scan.html",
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
    /* A 96 account session is trusted only when it was created by the
       verified Auth96 flow below (verifiedVia + verifiedAt recorded
       at creation). Sessions minted by the old username-only path
       carry neither and are dropped, never honoured. */
    if (a.kdf === "96" && (s.verifiedVia !== "auth96" ||
        !new Date(s.verifiedAt).getTime())) { remove(SESSION_KEY); return null; }
    var started = new Date(s.loginAt).getTime();
    var active = new Date(s.lastActiveAt || s.loginAt).getTime();
    if (!started || !active || Date.now() - started > 7 * 86400000 ||
        Date.now() - active > 30 * 60000) { remove(SESSION_KEY); return null; }
    return s;
  }
  function isLoggedIn() { return !!getSession(); }
  /* Cloudflare Pages serves clean addresses: /welcome.html redirects
     to /welcome, /lessons.html to /lessons, /index.html to /. The
     guard must recognise those names too, or the welcome page sends
     itself to welcome.html forever and the page never opens
     (Sultan report 2026-12-27, page not working). */
  function normalizePage(page) {
    var p = String(page || "").split("/").pop().split("?")[0].split("#")[0];
    if (!p) return "index.html";
    if (p.indexOf(".") === -1) p += ".html";
    return p;
  }
  function currentPage() {
    var p = String((root.location && root.location.pathname) || "");
    return normalizePage(p);
  }
  function pageAccess(page, loggedIn, next) {
    page = normalizePage(page);
    next = next ? normalizePage(next) : next;
    if (page === "pilot.html" || page === "context-reader.html") return { ok: true, redirect: null };
    if (loggedIn && (PUBLIC_PAGES.indexOf(page) !== -1 ||
        LEGACY_PAGES.indexOf(page) !== -1))
      return { ok: false, redirect: "index.html" };
    if (PUBLIC_PAGES.indexOf(page) !== -1) return { ok: true, redirect: null };
    if (LEGACY_PAGES.indexOf(page) !== -1) {
      var keep = PROTECTED_PAGES.indexOf(next) !== -1
        ? "?next=" + encodeURIComponent(next) : "";
      return { ok: false, redirect: "welcome.html" + keep };
    }
    if (PROTECTED_PAGES.indexOf(page) !== -1)
      return loggedIn ? { ok: true, redirect: null }
        : { ok: false, redirect: "welcome.html?next=" + encodeURIComponent(page) };
    // Anything else is inside too: no page opens without adult login.
    return loggedIn ? { ok: true, redirect: null }
      : { ok: false, redirect: "welcome.html" };
  }
  function safeNext(next) {
    // Only our own learning pages; never an outside address.
    next = normalizePage(next);
    return PROTECTED_PAGES.indexOf(next) !== -1 ? next : "index.html";
  }
  /* 96 sign-in (device + fingerprint) only works on our own address:
     the fingerprint is registered for msr4096.com, so a browser
     refuses it on any other site name (Sultan report 2026-12-27,
     github.io address). The old address therefore sends every page
     to teacher.msr4096.com, keeping only a safe ?next= page. */
  function canonicalRedirect(hostname, pathname, search) {
    if (String(hostname || "") !== "beast-mode-96.github.io") return null;
    var path = String(pathname || "");
    if (path.indexOf("/ai-teacher-96-website") !== 0) return null;
    var page = normalizePage(path);
    if (PUBLIC_PAGES.concat(LEGACY_PAGES, PROTECTED_PAGES).indexOf(page) === -1)
      page = "welcome.html";
    var next = null;
    try { next = new root.URLSearchParams(search || "").get("next"); }
    catch (e) { next = null; }
    var keep = PROTECTED_PAGES.indexOf(next) !== -1
      ? "?next=" + encodeURIComponent(next) : "";
    return "https://teacher.msr4096.com/" + page + keep;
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
  var PBKDF2_ITERATIONS = 600000; // OWASP PBKDF2-HMAC-SHA256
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
    if (!o || o.v !== 1 || !(o.iterations >= 100000 && o.iterations <= 2000000) ||
        !/^[0-9a-f]{32}$/.test(o.salt || "")) return Promise.reject(new Error("bad-export"));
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
  function startSession(account, proof) {
    var now = new Date().toISOString();
    var session = { username: account.username, loginAt: now, lastActiveAt: now };
    if (proof) { session.verifiedVia = proof.verifiedVia;
      session.verifiedAt = proof.verifiedAt; }
    write(SESSION_KEY, session);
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
  var ATTEMPT_KEY = "aiTeacher96.loginAttempts.v1";
  function lockState() { var a = read(ATTEMPT_KEY) || {};
    return { fails: a.fails || 0, until: a.until || 0 }; }
  function noteFail() { var a = lockState(); a.fails += 1;
    if (a.fails >= 5) a.until = Date.now() +
      Math.min(15 * 60000, 60000 * Math.pow(2, a.fails - 5));
    write(ATTEMPT_KEY, a); }
  function login(input) {
    input = input || {};
    var username = cleanUsername(input.username);
    var account = getAccount();
    if (!username || !String(input.password || ""))
      return Promise.resolve({ ok: false, status: "fill-all" });
    if (lockState().until > Date.now())
      return Promise.resolve({ ok: false, status: "locked-try-later" });
    if (!account || account.username !== username) {
      noteFail(); return Promise.resolve({ ok: false, status: "wrong-login" }); }
    if (account.kdf === "96") { noteFail();
      return Promise.resolve({ ok: false, status: "wrong-login" }); }
    var check = account.kdf === "PBKDF2-SHA256"
      ? hashPassword(account.salt, input.password, account.iterations)
      : legacyHash(account.salt, input.password);
    return check.then(function (hash) {
      if (!timingSafeEqual(hash, account.hash)) {
        noteFail(); return { ok: false, status: "wrong-login" }; }
      remove(ATTEMPT_KEY);
      if (account.kdf !== "PBKDF2-SHA256" ||
          (account.iterations || 0) < PBKDF2_ITERATIONS) { // upgrade hash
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
  /* One parent login (Sultan 2026-12-23): the shared 96 login is the
     only new account; the local record holds no password/hash.
     Legacy password accounts stay for migration only.
     SECURITY (audit P1 #2): this function must never mint a trusted
     account/session from a username alone. It therefore drives the
     verified Auth96 flow itself (registered device + fingerprint,
     server-verified inside auth96.js) and only creates the local
     account/session after that proof succeeds for this exact
     username. A direct call with just a username, a forged result
     object, or no Auth96 client creates nothing. Pilot learning
     (pilot.html) stays open without login (Sultan, until 10M
     verified questions); only parent/protected pages need this. */
  function signIn96(username, onStage) {
    var u = String(username || "").trim().toLowerCase().replace(/\s+/g, "");
    if (!u) return Promise.resolve({ ok: false, status: "fill-all" });
    if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(u))
      return Promise.resolve({ ok: false, status: "username-invalid" });
    var existing = getAccount();
    if (existing && existing.username !== u)
      return Promise.resolve({ ok: false, status: "account-exists-login" });
    if (!root.Auth96 || typeof root.Auth96.createClient !== "function")
      return Promise.resolve({ ok: false, status: "auth96-unavailable" });
    var client;
    try {
      client = root.Auth96.createClient({ app: "ai-teacher-96",
        username: u, storage: store() });
    } catch (e) { return Promise.reject(e); }
    return Promise.resolve()
      .then(function () { return client.signIn(null, onStage); })
      .then(function (res) {
        var live = client.session && client.session();
        var now = Date.now();
        var verified = res && res.ok === true && res.username === u &&
          client.isSignedIn && client.isSignedIn() && live &&
          live.username === u && live.expiresAt > now &&
          live.signedInAt <= now && now - live.signedInAt < 5 * 60000;
        if (!verified) return { ok: false, status: "proof-refused" };
        var account = existing;
        if (!account) {
          var phrase;
          try { phrase = makePhrase(); }
          catch (e) { return { ok: false, status: "secure-crypto-unavailable" }; }
          account = { name: u, username: u, kdf: "96", phrase: phrase };
          if (!write(ACCOUNT_KEY, account))
            return { ok: false, status: "storage-failed" };
        }
        startSession(account, { verifiedVia: "auth96",
          verifiedAt: new Date(live.signedInAt).toISOString() });
        if (!isLoggedIn()) return { ok: false, status: "proof-refused" };
        return { ok: true, status: "logged-in",
          account: publicAccount(account) };
      });
  }
  function logout() { remove(SESSION_KEY); return { ok: true, status: "logged-out" }; }
  function deleteAccount() { remove(SESSION_KEY); remove(ACCOUNT_KEY); remove(ATTEMPT_KEY); return { ok:true, status:"account-deleted" }; }
  function publicAccount(a) {
    return a ? { name: a.name, username: a.username, phrase: a.phrase } : null;
  }
  function currentAccount() { return isLoggedIn() ? publicAccount(getAccount()) : null; }

  var lastTouch = 0;
  function touchSession() { var now = Date.now();
    if (now - lastTouch < 60000) return; lastTouch = now;
    var s = read(SESSION_KEY); if (!s) return;
    s.lastActiveAt = new Date(now).toISOString(); write(SESSION_KEY, s); }
  function lockSession() { remove(SESSION_KEY); }
  var api = { accountKey: ACCOUNT_KEY, sessionKey: SESSION_KEY,
    publicPages: PUBLIC_PAGES, legacyPages: LEGACY_PAGES, protectedPages: PROTECTED_PAGES,
    getAccount: getAccount, getSession: getSession, isLoggedIn: isLoggedIn,
    currentPage: currentPage, normalizePage: normalizePage,
    pageAccess: pageAccess, safeNext: safeNext,
    canonicalRedirect: canonicalRedirect,
    validateSignup: validateSignup, signup: signup, login: login, signIn96: signIn96,
    logout: logout, deleteAccount: deleteAccount, currentAccount: currentAccount,
    makePhrase: makePhrase, touchSession: touchSession, lockSession: lockSession, encryptText: encryptText, decryptText: decryptText,
    prototype: true, securityBoundary: false };
  root.AT96Auth = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  /* Guard runs in <head> before the page body is shown: a protected
     page without login goes straight to welcome, keeping ?next=. */
  if (root.document && root.document.addEventListener) {
    var hiddenAt = 0;
    root.document.addEventListener("visibilitychange", function () {
      if (root.document.hidden) hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt > 5 * 60000) {
        lockSession(); // shared phone: background >5 min needs parent login again
        if (PROTECTED_PAGES.indexOf(currentPage()) !== -1 && root.location)
          root.location.replace("welcome.html?next=" + encodeURIComponent(currentPage()));
      } else touchSession();
    });
    ["pointerdown", "keydown"].forEach(function (ev) {
      root.document.addEventListener(ev, touchSession, { passive: true }); });
  }
  if (root.location && typeof root.location.replace === "function") {
    var canonical = canonicalRedirect(root.location.hostname,
      root.location.pathname, root.location.search);
    if (canonical) { root.location.replace(canonical); return; }
    var asked = null;
    try { asked = new root.URLSearchParams(root.location.search || "").get("next"); }
    catch (e) { asked = null; }
    var access = pageAccess(currentPage(), isLoggedIn(), asked);
    if (!access.ok && access.redirect) root.location.replace(access.redirect);
  }
})(typeof window !== "undefined" ? window : globalThis);
