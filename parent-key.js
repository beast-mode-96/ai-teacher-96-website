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
  function b64(buf) { var a=new Uint8Array(buf),s=""; for(var i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192)); return btoa(s); }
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
          localStorage.setItem(KEY_STORE, b64(raw));
          if(localStorage.getItem(KEY_STORE)!==b64(raw))throw Error("key-storage-failed");
          return key; });
      });
  }
  function exportKeyBackup() {
    try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
  }
  function importKeyBackup(value) {
    var v = String(value || "").trim();
    try { if (!/^[A-Za-z0-9+/]{43}=$/.test(v) || unb64(v).length!==32 || b64(unb64(v))!==v) return false; } catch(e){return false;}
    try { localStorage.setItem(KEY_STORE, v); return true; }
    catch (e) { return false; }
  }
  var BACKUP_KIND="ai-teacher-96-protected-key", AAD=new TextEncoder().encode("ai-teacher-96:key-backup:v2");
  function checkedBytes(value, size) {
    if(typeof value!=="string"||value.length>512)throw Error("invalid-backup");
    var bytes=unb64(value);
    if(bytes.length!==size||b64(bytes)!==value)throw Error("invalid-backup");
    return bytes;
  }
  function parseProtectedBackup(value){
    if(typeof value!=="string"||value.length>2048)throw Error("invalid-backup");
    var p=JSON.parse(value);
    if(!p||p.kind!==BACKUP_KIND||p.version!==2||p.kdf!=="PBKDF2-SHA256"||p.iterations!==600000||Object.keys(p).sort().join(",")!=="data,iterations,iv,kdf,kind,salt,version")throw Error("invalid-backup");
    checkedBytes(p.salt,16);checkedBytes(p.iv,12);checkedBytes(p.data,48);return p;
  }
  async function wrapKey(phrase,salt){
    if(typeof phrase!=="string"||phrase.length<16||phrase.length>256)throw Error("recovery-phrase-length");
    var base=await subtle().importKey("raw",new TextEncoder().encode(phrase),"PBKDF2",false,["deriveKey"]);
    return subtle().deriveKey({name:"PBKDF2",salt,iterations:600000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  }
  async function createProtectedBackup(phrase){
    var key=await getOrCreateKey(), raw=await subtle().exportKey("raw",key),salt=root.crypto.getRandomValues(new Uint8Array(16)),iv=root.crypto.getRandomValues(new Uint8Array(12));
    var wrap=await wrapKey(phrase,salt),ct=await subtle().encrypt({name:"AES-GCM",iv,additionalData:AAD},wrap,raw);
    return JSON.stringify({kind:BACKUP_KIND,version:2,kdf:"PBKDF2-SHA256",iterations:600000,salt:b64(salt),iv:b64(iv),data:b64(ct)});
  }
  async function restoreProtectedBackup(value,phrase){
    var p=parseProtectedBackup(value),wrap=await wrapKey(phrase,checkedBytes(p.salt,16));
    var raw=await subtle().decrypt({name:"AES-GCM",iv:checkedBytes(p.iv,12),additionalData:AAD},wrap,checkedBytes(p.data,48));
    if(raw.byteLength!==32)throw Error("invalid-backup");
    return importKeyBackup(b64(raw));
  }
  function isProtectedBackup(value){try{parseProtectedBackup(value);return true;}catch(e){return false;}}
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
    createProtectedBackup: createProtectedBackup, restoreProtectedBackup: restoreProtectedBackup, isProtectedBackup: isProtectedBackup,
    encryptJson: encryptJson, decryptJson: decryptJson };
  root.AT96_SEALED = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
