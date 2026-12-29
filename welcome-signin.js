"use strict";
/* AI Teacher 96 welcome sign-in (Sultan 2026-12-27: "Sign in with 96"
   no response). This handler lives in its own small script, loaded
   before app.js, so the button always answers even if the big app
   script fails. Every stage shows a message; nothing hangs silent. */
(function () {
  var form = document.getElementById("login96Form");
  if (!form) return;
  function $(id) { return document.getElementById(id); }
  function nextAfterAuth() {
    var next = new URLSearchParams(location.search).get("next");
    return window.AT96Auth ? window.AT96Auth.safeNext(next) : "index.html";
  }
  form.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var btn = $("login96Btn"), msg = $("login96Msg");
    function say(text) { if (msg) msg.textContent = text; }
    // Fingerprint sign-in only works on our own address; on any other
    // address send the parent to the right one instead of failing.
    if (location.hostname && !/(^|\.)msr4096\.com$/.test(location.hostname)) {
      say("Opening the right address for 96 sign-in…");
      var asked = new URLSearchParams(location.search).get("next");
      location.href = "https://teacher.msr4096.com/welcome.html" +
        (asked && window.AT96Auth
          ? "?next=" + encodeURIComponent(window.AT96Auth.safeNext(asked))
          : "");
      return;
    }
    if (!window.Auth96 || !window.AT96Auth) {
      say("Sign-in did not load. Refresh this page and try again.");
      return;
    }
    if (btn) btn.disabled = true;
    say("Connecting…");
    var watchdog = setTimeout(function () {
      say("Still waiting. If the fingerprint box is open, tap your " +
        "fingerprint. If nothing opened, refresh and try again.");
      if (btn) btn.disabled = false;
    }, 25000);
    try {
      // AT96Auth.signIn96 drives the verified Auth96 proof itself and
      // only then creates the local parent session (audit P1 #2): a
      // username alone can never create a trusted session.
      var r = await window.AT96Auth.signIn96($("login96Username").value,
        function (stage) {
          say(stage === "connecting" ? "Connecting…" :
            stage === "fingerprint"
              ? "Confirm it is you with your fingerprint…" :
              "Confirming…");
        });
      clearTimeout(watchdog);
      if (r.ok) { say("Signed in. Opening your Teacher…");
        location.href = nextAfterAuth(); }
      else {
        say(r.status === "account-exists-login"
          ? "This phone already has a different parent account. " +
            "Sign in with that account below."
          : "That did not confirm. Check your username, then try again.");
        if (btn) btn.disabled = false;
      }
    } catch (e) {
      clearTimeout(watchdog);
      if (btn) btn.disabled = false;
      var code = e && e.code;
      say(code === "bad_username"
          ? "Check your 96 username and try again." :
        code === "unreachable"
          ? "You are offline. Connect and try again." :
        code === "no_device_confirmation"
          ? "This phone cannot confirm with fingerprint here. " +
            "Use the account on this phone below, or create your free 96 account." :
        code === "confirmation_cancelled"
          ? "Fingerprint did not confirm. Tap Sign in with 96 and try again." :
          "That did not confirm. Check your username, then try again.");
    }
  });
  // Force the newest app shell: ask the service worker to update now,
  // so an old cached page cannot keep the old sign-in code.
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.getRegistration()
      .then(function (reg) { if (reg) return reg.update(); })
      .catch(function () {});
  }
})();
