// AI Teacher 96 key / backup / custodian (Sultan 2026-12-27):
// one login only (same parent 96 login), Google Drive link is
// mandatory, scanned-book backup is encrypted with a key made on
// the parent device. Custodian copy = the encrypted key backup in
// the parent's own Google Drive; the key itself is exported by the
// parent and never sent to any server of ours. Customer data stays
// parent Drive/device only, never readable with us.
(function (root) {
  "use strict";
  var KEY_STORE = "aiTeacher96.parentKey.v1";
  function b64(buf) { return btoa(String.fromCharCode.apply(null,
    new Uint8Array(buf))); }
  function unb64(s) { var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out; }
  function subtle() { return root.crypto && root.crypto.subtle; }
  function getOrCreateKey() {
    var saved = null;
    try { saved = localStorage.getItem(KEY_STORE); } catch (e) {}
    if (saved) return subtle().importKey("raw", unb64(saved),
      "AES-GCM", true, ["encrypt", "decrypt"]);
    return subtle().generateKey({ name: "AES-GCM", length: 256 },
      true, ["encrypt", "decrypt"]).then(function (key) {
        return subtle().exportKey("raw", key).then(function (raw) {
          try { localStorage.setItem(KEY_STORE, b64(raw)); } catch (e) {}
          return key; });
      });
  }
  function exportKeyBackup() {
    try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
  }
  function importKeyBackup(value) {
    var v = String(value || "").trim();
    if (!v) return false;
    try { localStorage.setItem(KEY_STORE, v); return true; }
    catch (e) { return false; }
  }
  function encryptJson(obj) {
    return getOrCreateKey().then(function (key) {
      var iv = root.crypto.getRandomValues(new Uint8Array(12));
      return subtle().encrypt({ name: "AES-GCM", iv: iv }, key,
        new TextEncoder().encode(JSON.stringify(obj)))
        .then(function (ct) { return { kind: "ai-teacher-96-sealed-backup",
          version: 1, iv: b64(iv), data: b64(ct),
          custodian: "parent Google Drive sealed copy + parent key backup",
          note: "Encrypted on parent device. We cannot read this." }; });
    });
  }
  function decryptJson(envelope) {
    if (!envelope || envelope.kind !== "ai-teacher-96-sealed-backup")
      return Promise.reject(new Error("not-sealed-backup"));
    return getOrCreateKey().then(function (key) {
      return subtle().decrypt({ name: "AES-GCM", iv: unb64(envelope.iv) },
        key, unb64(envelope.data));
    }).then(function (pt) {
      return JSON.parse(new TextDecoder().decode(pt)); });
  }
  var api = { getOrCreateKey: getOrCreateKey,
    exportKeyBackup: exportKeyBackup, importKeyBackup: importKeyBackup,
    encryptJson: encryptJson, decryptJson: decryptJson };
  root.AT96_SEALED = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
