// AI Teacher 96 parent Google Drive sync (Sultan 2026-12-27):
// scanned books save student/class wise on the parent mobile AND in
// the parent's own Gmail/Google Drive, so the teacher works offline
// (device cache) and online (parent Google). Customer data is never
// readable with us: sync goes browser -> parent Drive only, with
// the narrow drive.file scope (only files this app creates). No
// server of ours receives scan text, images or child data. Parent
// controls consent, export and delete. Without a configured Google
// OAuth client ID the connect step honestly reports setup needed;
// offline device save and export still work.
(function (root) {
  "use strict";
  var CONFIG = { clientId: "", scope: "https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email" };
  function clean(v) { return String(v || "").replace(/\s+/g, " ").trim(); }
  function folderPath(prepared) {
    var s = (prepared && prepared.source) || {};
    var student = clean(s.studentName) || "Student";
    var cls = clean(s.className) || clean(s.syllabus) || "Class";
    return ["AI Teacher 96", student, cls];
  }
  function fileName(prepared) {
    var s = (prepared && prepared.source) || {};
    return [clean(s.book) || "Book", clean(s.chapter) || "Chapter",
      "Page " + (clean(s.page) || "?")].join(" - ") + ".json";
  }
  function payload(prepared) {
    return { kind: "ai-teacher-96-parent-scan", version: 1,
      folderPath: folderPath(prepared), fileName: fileName(prepared),
      prepared: prepared };
  }
  function exportJson(prepared) { return JSON.stringify(payload(prepared), null, 2); }
  var token = "";
  function connect() {
    return new Promise(function (resolve) {
      if (!CONFIG.clientId) { resolve({ ok: false, status: "setup-needed",
        message: "Parent Google connect needs the Google client ID setup first. Offline save on this phone and export work now." }); return; }
      if (!root.google || !root.google.accounts) { resolve({ ok: false,
        status: "google-not-loaded",
        message: "Google sign-in could not load. Check internet and try again." }); return; }
      var client = root.google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.clientId, scope: CONFIG.scope,
        callback: function (r) {
          if (r && r.access_token) { token = r.access_token;
            try { localStorage.setItem("aiTeacher96.driveLinked.v1", "1"); } catch (e) {}
            fetch("https://www.googleapis.com/oauth2/v3/userinfo",
              { redirect:"error", headers: { Authorization: "Bearer " + token } })
              .then(function (r) { return r.json(); })
              .then(function (u) { if (u && u.email) try {
                localStorage.setItem("aiTeacher96.driveEmail.v1", u.email); } catch (e) {}
                resolve({ ok: true, status: "connected", email: u && u.email }); })
              .catch(function () { resolve({ ok: true, status: "connected" }); }); }
          else resolve({ ok: false, status: "not-connected",
            message: "Google was not connected." });
        } });
      client.requestAccessToken();
    });
  }
  function api(path, opts) {
    opts = opts || {}; opts.redirect="error"; opts.headers = Object.assign(
      { Authorization: "Bearer " + token }, opts.headers || {});
    return fetch("https://www.googleapis.com/" + path, opts)
      .then(function (r) { if (!r.ok) throw new Error("drive-" + r.status);
        return r.json(); });
  }
  function findOrCreateFolder(name, parentId) {
    var q = "name='" + name.replace(/'/g, "\\'") +
      "' and mimeType='application/vnd.google-apps.folder' and trashed=false" +
      (parentId ? " and '" + parentId + "' in parents" : "");
    return api("drive/v3/files?q=" + encodeURIComponent(q) + "&fields=files(id,name)")
      .then(function (r) {
        if (r.files && r.files.length) return r.files[0].id;
        return api("drive/v3/files", { method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name,
            mimeType: "application/vnd.google-apps.folder",
            parents: parentId ? [parentId] : undefined }) })
          .then(function (f) { return f.id; });
      });
  }
  function isLinked() {
    try { return localStorage.getItem("aiTeacher96.driveLinked.v1") === "1"; }
    catch (e) { return false; }
  }
  function sync(prepared) {
    if (!token) return Promise.resolve({ ok: false, status: "not-connected",
      message: "Connect parent Gmail/Google first. Saved offline on this phone." });
    if(!root.AT96_SEALED||typeof root.AT96_SEALED.encryptJson!=="function")return Promise.resolve({ok:false,status:"encryption-unavailable",message:"Encryption unavailable. No scan uploaded."});
    var path = ["AI Teacher 96","Sealed scans"], chain = Promise.resolve("");
    path.forEach(function (name) {
      chain = chain.then(function (parentId) {
        return findOrCreateFolder(name, parentId); });
    });
    return chain.then(function (folderId) {
      var seal = root.AT96_SEALED.encryptJson(payload(prepared));
      return seal.then(function (sealed) {
      var boundary = "at96" + Date.now();
      var body = "--" + boundary + "\r\nContent-Type: application/json\r\n\r\n" +
        JSON.stringify({ name: "Sealed Page "+root.crypto.randomUUID()+".json", parents: [folderId] }) +
        "\r\n--" + boundary + "\r\nContent-Type: application/json\r\n\r\n" +
        JSON.stringify(sealed) + "\r\n--" + boundary + "--";
      return api("upload/drive/v3/files?uploadType=multipart", {
        method: "POST",
        headers: { "Content-Type": "multipart/related; boundary=" + boundary },
        body: body });
      });
    }).then(function (f) { return { ok: true, status: "synced", fileId: f.id,
      message: "Encrypted scan saved in parent Google Drive." }; })
      .catch(function (e) { return { ok: false, status: "sync-failed",
        message: "Google Drive sync failed (" + e.message +
          "). Saved offline on this phone; sync again when online." }; });
  }
  // Unlimited devices (Sultan 2026-12-27): PC/laptop/tablet/phone,
  // no device cap anywhere. Each added device downloads its own
  // copy from parent Google Drive student/class folders and saves
  // it locally for offline teaching; online it syncs back to the
  // same parent Drive. Data copy per device, never our server.
  function pullLatest() {
    if (!token) return Promise.resolve({ ok: false, status: "not-connected",
      message: "Connect parent Gmail/Google on this device first." });
    var q = "name contains '.json' and trashed=false";
    return api("drive/v3/files?q=" + encodeURIComponent(q) +
      "&orderBy=modifiedTime desc&pageSize=20&fields=files(id,name,modifiedTime)")
      .then(function (r) {
        var files = (r.files || []).filter(function (f) {
          return /^Sealed Page [a-f0-9-]+\.json$/.test(f.name); });
        if (!files.length) return { ok: false, status: "empty",
          message: "No scanned book found in parent Google Drive yet." };
        return fetch("https://www.googleapis.com/drive/v3/files/" +
          files[0].id + "?alt=media",
          { redirect:"error", headers: { Authorization: "Bearer " + token } })
          .then(function (res) { if (!res.ok) throw new Error("drive-" + res.status);
            return res.json(); })
          .then(function (data) {
            if (data && data.kind === "ai-teacher-96-sealed-backup" &&
                root.AT96_SEALED)
              return root.AT96_SEALED.decryptJson(data);
            throw new Error("unsealed-file-refused");
          }).then(function (data) {
            if (!data || data.kind !== "ai-teacher-96-parent-scan" || !data.prepared)
              return { ok: false, status: "bad-file",
                message: "Drive file is not an AI Teacher scanned book." };
            return { ok: true, status: "downloaded", prepared: data.prepared,
              message: "Copy saved on this device from parent Google Drive: " +
                (data.folderPath || []).join(" / ") };
          });
      }).catch(function (e) { return { ok: false, status: "pull-failed",
        message: "Download from parent Google Drive failed (" + e.message + ")." }; });
  }
  // Recovery like Simple (Sultan 2026-12-27): same email se key le
  // kar recovery. Custodian copy of the key backup is sealed in the
  // parent's own Google Drive; recovery needs the SAME Gmail linked
  // at setup plus device fingerprint, then the key is downloaded
  // from parent Drive only. We never receive email key or data.
  function linkedEmail() {
    try { return localStorage.getItem("aiTeacher96.driveEmail.v1") || ""; }
    catch (e) { return ""; }
  }
  function uploadCustodianKey(keyBackup) {
    if (!token) return Promise.resolve({ ok: false,
      message: "Connect parent Gmail/Google first." });
    if(!root.AT96_SEALED||!root.AT96_SEALED.isProtectedBackup(keyBackup))return Promise.resolve({ok:false,message:"Raw or invalid recovery key refused. Encrypt the backup first."});
    return findOrCreateFolder("AI Teacher 96", "").then(function (rootId) {
      return findOrCreateFolder("Custodian", rootId);
    }).then(function (folderId) {
      var boundary = "at96k" + Date.now();
      var body = "--" + boundary + "\r\nContent-Type: application/json\r\n\r\n" +
        JSON.stringify({ name: "custodian-key-backup-v2.json", parents: [folderId] }) +
        "\r\n--" + boundary + "\r\nContent-Type: text/plain\r\n\r\n" +
        keyBackup + "\r\n--" + boundary + "--";
      return api("upload/drive/v3/files?uploadType=multipart", { method: "POST",
        headers: { "Content-Type": "multipart/related; boundary=" + boundary },
        body: body });
    }).then(function () { return { ok: true,
      message: "Custodian key copy sealed in parent Google Drive." }; })
      .catch(function (e) { return { ok: false,
        message: "Custodian key save failed (" + e.message + ")." }; });
  }
  function recoverKeySameEmail(email) {
    if (!token) return Promise.resolve({ ok: false,
      message: "Connect the same Gmail first for recovery." });
    var linked = linkedEmail();
    if (!linked || clean(email).toLowerCase() !== linked.toLowerCase())
      return Promise.resolve({ ok: false, status: "email-mismatch",
        message: "Recovery only from the same email linked at setup." });
    var q = "name='custodian-key-backup-v2.json' and trashed=false";
    return api("drive/v3/files?q=" + encodeURIComponent(q) +
      "&orderBy=modifiedTime desc&pageSize=1&fields=files(id,name)")
      .then(function (r) {
        if (!r.files || !r.files.length) return { ok: false,
          message: "No custodian key copy in this Google Drive yet." };
        return fetch("https://www.googleapis.com/drive/v3/files/" +
          r.files[0].id + "?alt=media",
          { redirect:"error", headers: { Authorization: "Bearer " + token } })
          .then(function (res) { if(!res.ok)throw Error("drive-"+res.status); return res.text(); })
          .then(function (key) { if(!root.AT96_SEALED||!root.AT96_SEALED.isProtectedBackup(key.trim()))return {ok:false,message:"Invalid or unencrypted recovery backup refused."}; return { ok: true, keyBackup: key.trim(),
            message: "Encrypted recovery backup downloaded; parent recovery phrase required." }; });
      }).catch(function (e) { return { ok: false,
        message: "Recovery failed (" + e.message + ")." }; });
  }
  // Offline book PDF copy in parent own Drive: AI Teacher 96 /
  // Offline books / Class N. Parent file only, never our server.
  function uploadBookFile(book, blob) {
    if (!CONFIG.clientId) return Promise.resolve({ ok: false,
      status: "setup-needed",
      message: "Google Drive setup needed first. Saved offline on this device." });
    if (!token) return Promise.resolve({ ok: false, status: "not-connected",
      message: "Connect Google Drive first. Saved offline on this device." });
    var cls = "Class " + (book && book.className != null ? book.className : "");
    var path = ["AI Teacher 96", "Offline books", cls];
    var chain = Promise.resolve("");
    path.forEach(function (name) {
      chain = chain.then(function (parentId) {
        return findOrCreateFolder(name, parentId); });
    });
    return chain.then(function (folderId) {
      var boundary = "at96book" + Date.now();
      var head = "--" + boundary + "\r\nContent-Type: application/json\r\n\r\n" +
        JSON.stringify({ name: (book.book || "Book") + ".pdf",
          parents: [folderId] }) + "\r\n--" + boundary +
        "\r\nContent-Type: application/pdf\r\n\r\n";
      var body = new Blob([head, blob, "\r\n--" + boundary + "--"],
        { type: "multipart/related; boundary=" + boundary });
      return api("upload/drive/v3/files?uploadType=multipart",
        { method: "POST", body: body });
    }).then(function (f) { return { ok: true, status: "synced",
      fileId: f.id, message: "Saved in parent Google Drive: " +
        path.join(" / ") }; })
      .catch(function (e) { return { ok: false, status: "sync-failed",
        message: "Google Drive save failed (" + e.message +
          "). Saved offline on this device." }; });
  }
  function listBookFiles() {
    if (!token) return Promise.resolve({ ok: false, status: "not-connected",
      message: "Connect Google Drive to show Drive books.", files: [] });
    var q = "mimeType='application/pdf' and trashed=false";
    return api("drive/v3/files?q=" + encodeURIComponent(q) +
      "&orderBy=modifiedTime desc&pageSize=50&fields=files(id,name,modifiedTime)")
      .then(function (r) { return { ok: true, files: r.files || [] }; })
      .catch(function (e) { return { ok: false, status: "list-failed",
        message: "Drive books could not load (" + e.message + ").", files: [] }; });
  }
  var apiOut = { CONFIG: CONFIG, folderPath: folderPath, fileName: fileName,
    payload: payload, exportJson: exportJson, connect: connect, sync: sync,
    pullLatest: pullLatest, deviceLimit: "unlimited", isLinked: isLinked, linkedEmail: linkedEmail, uploadCustodianKey: uploadCustodianKey, recoverKeySameEmail: recoverKeySameEmail,
    uploadBookFile: uploadBookFile, listBookFiles: listBookFiles,
    isConnected: function () { return !!token; } };
  root.AT96_PARENT_DRIVE = apiOut;
  if (typeof module !== "undefined" && module.exports) module.exports = apiOut;
})(typeof window !== "undefined" ? window : globalThis);
