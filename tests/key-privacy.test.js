const {test}=require("node:test"),assert=require("node:assert/strict");const {webcrypto}=require("node:crypto");
global.crypto=webcrypto;const mem=new Map();global.localStorage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)};
const key=require("../parent-key.js");
const phrase="sample parent recovery phrase (synthetic)";
test("encrypted recovery backups are authenticated and refuse plaintext",async()=>{
 await key.getOrCreateKey();const raw=key.exportKeyBackup();
 const wrapped=await key.createProtectedBackup(phrase);assert.ok(key.isProtectedBackup(wrapped));assert.ok(!wrapped.includes(raw));assert.equal(key.isProtectedBackup(raw),false);
 await assert.rejects(key.restoreProtectedBackup(wrapped,"wrong synthetic phrase"));
 const tampered=JSON.parse(wrapped);tampered.data=(tampered.data[0]==="A"?"B":"A")+tampered.data.slice(1);
 await assert.rejects(key.restoreProtectedBackup(JSON.stringify(tampered),phrase));
 assert.equal(key.importKeyBackup("not a key"),false);
 mem.clear();assert.equal(await key.restoreProtectedBackup(wrapped,phrase),true);assert.equal(key.exportKeyBackup(),raw);
 const sealed=await key.encryptJson({private:"sample"});assert.deepEqual(await key.decryptJson(sealed),{private:"sample"});
});
test("short recovery phrases and malformed backup rejected",async()=>{await assert.rejects(key.createProtectedBackup("small"));await assert.rejects(key.restoreProtectedBackup("not JSON",phrase));});

test("Drive rejects raw key and fails closed instead of uploading unencrypted scan",async()=>{
 const drive=require("../parent-drive.js");drive.CONFIG.clientId="synthetic-client";
 global.google={accounts:{oauth2:{initTokenClient:opts=>({requestAccessToken:()=>opts.callback({access_token:"synthetic-token"})})}}};
 let calls=[];global.fetch=async (url,opts={})=>{calls.push({url,body:opts.body});assert.equal(opts.redirect,"error");if(url.includes("userinfo"))return Response.json({email:"synthetic@example.invalid"});if(url.includes("uploadType=multipart"))return Response.json({id:"uploaded"});return Response.json({files:[{id:"folder"}]});};
 assert.equal((await drive.connect()).ok,true);calls=[];
 assert.equal((await drive.uploadCustodianKey(key.exportKeyBackup())).ok,false);assert.equal(calls.length,0);
 const original=global.AT96_SEALED;global.AT96_SEALED=undefined;assert.equal((await drive.sync({source:{studentName:"Private Child"}})).ok,false);assert.equal(calls.length,0);
 global.AT96_SEALED=original;
 assert.equal((await drive.sync({source:{studentName:"Private Child",className:"Private Class"},text:"private scan"})).ok,true);
 const upload=calls.find(c=>c.url.includes("uploadType=multipart"));assert.ok(upload);
 assert.ok(!JSON.stringify(calls).includes("Private Child")&&!upload.body.includes("private scan")&&!upload.body.includes("Private Class"));
 calls=[];const wrapped=await key.createProtectedBackup(phrase);assert.equal((await drive.uploadCustodianKey(wrapped)).ok,true);
 assert.ok(!JSON.stringify(calls).includes(key.exportKeyBackup())&&!JSON.stringify(calls).includes(phrase));
});
