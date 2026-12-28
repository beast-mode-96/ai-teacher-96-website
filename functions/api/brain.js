// AI Teacher 96 brain: Gemma + Qwen + DeepSeek only.
// Mistral removed 2026-12-28 by Sultan: lowest trilingual test
// result (39/72). Llama was already removed earlier.
// Workers AI free allocation only. Roles:
//   Qwen     - word recognition / classification (Board..Paragraph)
//   DeepSeek - reasoning check: question matches the lesson or not
//   Gemma    - safety verify: child-safe, education only
// HARD RULE (Sultan): book wording never changes. Models only
// recognise/check; the answer is always the lesson text unchanged.
// No child name/history/account/audio. Question + lesson text only.
const MODELS = {
  qwen: "@cf/qwen/qwen3.8-27b",
  deepseek: "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
  gemma: "@cf/google/gemma-4-26b-a4b-it",
};
const hits = new Map();
function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
async function ask(env, model, system, user) {
  const out = await env.AI.run(model, {
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    max_tokens: 800,
    temperature: 0,
  });
  const choice = out && out.choices && out.choices[0] && out.choices[0].message;
  const raw = (choice && choice.content) ||
    (out && (out.response !== undefined ? out.response : out.result));
  if (raw && typeof raw === "object") return JSON.stringify(raw);
  return String(raw || "").trim();
}
export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get("origin") || "";
  if (origin && !/^https:\/\/([a-z0-9-]+\.)?msr4096\.com$/.test(origin) &&
      !/\.pages\.dev$/.test(new URL(origin).hostname))
    return json({ error: "origin" }, 403);
  const ip = request.headers.get("cf-connecting-ip") || "local";
  const today = new Date().toISOString().slice(0, 10);
  const key = ip + "|" + today;
  const n = (hits.get(key) || 0) + 1;
  hits.set(key, n);
  if (n > 60) return json({ error: "daily limit" }, 429);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: "bad json" }, 400); }
  const question = String(body.question || "").slice(0, 500);
  const lesson = body.lesson || {};
  const lessonText = String(lesson.text || "").slice(0, 4000);
  const label = String(lesson.label || "").slice(0, 300);
  if (!question || !lessonText) return json({ error: "no lesson" }, 400);
  if (!env.AI) return json({ answer: lessonText, models: {}, note: "AI binding missing" });
  const ctx = "Lesson label: " + label + "\nLesson text:\n" + lessonText +
    "\n\nChild question: " + question;
  const jobs = {
    qwen: ask(env, MODELS.qwen,
      "You classify Urdu/English school questions. Reply ONLY JSON {\"match\":true/false,\"topic\":\"short\"}. match=true only if the question is answered by the lesson text.",
      ctx),
    deepseek: ask(env, MODELS.deepseek,
      "Check carefully: is the child question answered by the lesson text only? Reply ONLY JSON {\"match\":true/false}. No outside knowledge.",
      ctx),
    gemma: ask(env, MODELS.gemma,
      "Child safety check for a school teacher. Reply ONLY JSON {\"safe\":true/false}. safe=false if the question asks anything non-educational, personal, or unsafe.",
      "Child question: " + question),
  };
  const settled = await Promise.allSettled(Object.values(jobs));
  const names = Object.keys(jobs);
  const models = {};
  settled.forEach((r, i) => {
    models[names[i]] = r.status === "fulfilled"
      ? { ok: true, reply: r.value.slice(0, 200) }
      : { ok: false, error: String(r.reason && r.reason.message || r.reason).slice(0, 200) };
  });
  const matchOf = (m) => m && m.ok && /"match"\s*:\s*true/.test(m.reply || "");
  const safeOf = (m) => m && m.ok && /"safe"\s*:\s*true/.test(m.reply || "");
  const votes = [models.qwen, models.deepseek]
    .filter((m) => m && m.ok);
  const matchVotes = votes.filter(matchOf).length;
  const matched = votes.length > 0 && matchVotes * 2 > votes.length;
  const safe = safeOf(models.gemma);
  if (!safe) return json({ answer: "", matched: false, safe: false, models });
  if (!matched) return json({ answer: "", matched: false, safe: true, models });
  // Wording unchanged: lesson text as-is, models only checked.
  return json({ answer: lessonText, matched: true, safe: true, models,
    modelNames: MODELS });
}
export async function onRequestGet() {
  return json({ ok: true, models: MODELS, wording: "unchanged" });
}
