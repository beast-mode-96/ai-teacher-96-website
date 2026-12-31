// Customer questions and scanned textbook content must remain on-device.
// The local saved-lesson path is the teaching flow. Do not parse an
// incoming question or invoke a remote AI model, even as a fallback.
// Keep this endpoint as an explicit, non-reading rejection for old clients.
function json(body,status=200){
  return new Response(JSON.stringify(body),{status,headers:{
    "content-type":"application/json","cache-control":"no-store",
    "x-content-type-options":"nosniff",
  }});
}
export async function onRequestPost(){
  return json({error:"local_teaching_only"},410);
}
export async function onRequestGet(){
  return json({ok:true,mode:"local-only",serverAI:false,wording:"unchanged"});
}
