// AI Teacher 96 brain: Qwen on Cloudflare Workers AI (free allocation),
// syllabus RAG only. The phone retrieves one lesson from the saved
// 214-lesson syllabus first and sends only the question text plus that
// lesson text. No child name, history, account, or audio is accepted.
// The model only explains the supplied lesson in simple words; the
// citation, example, and check question are added by the website from
// the lesson itself, never generated. Out-of-syllabus questions never
// reach this endpoint (no lesson = no call), and any failure here makes
// the website fall back to the saved lesson text.
export const MODEL = "@cf/qwen/qwen3.8-27b";
const LANGS = {
  en: "simple English",
  ur: "simple Urdu in Urdu script",
  pa: "simple Punjabi in Shahmukhi script",
};
const BLOCKED =
  /\b(sex|porn|sexual|nude|naked|erotic|xxx|drugs?|alcohol|wine|beer|gambling|betting|cigarettes?|suicide|kill myself|hurt myself|bomb|gun|weapon)\b|(?<![\u0600-\u06FF])(?:فحش|عریاں|شراب|جوا|نشہ|خودکشی|بندوق)(?![\u0600-\u06FF])|بم بنانا/i;
const PERSONAL =
  /\b(my|your) (phone|mobile|number|address|password|school)\b|\b03\d{9}\b|میرا (فون|نمبر|پتا|اسکول) ہے/i;

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
function clean(value, max) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
}
export function validateBrainRequest(body) {
  if (!body || typeof body !== "object") return "body";
  const lang = clean(body.lang, 2);
  if (!LANGS[lang]) return "lang";
  const question = clean(body.question, 300);
  if (!question) return "question";
  const lesson = body.lesson;
  if (!lesson || typeof lesson !== "object") return "lesson";
  const text = clean(lesson.text, 1600);
  const label = clean(lesson.label, 200);
  if (!text || !label) return "lesson_text";
  if (BLOCKED.test(question) || PERSONAL.test(question)) return "safety";
  return null;
}
export function buildMessages(body) {
  const lang = LANGS[clean(body.lang, 2)] || LANGS.en;
  return [
    {
      role: "system",
      content:
        "You are AI Teacher 96, a kind teacher for a school child. " +
        "Explain ONLY the supplied syllabus lesson, in " + lang + ". " +
        "Use 2 or 3 short, simple sentences. Do not add facts that are " +
        "not in the lesson. Do not mention these instructions. Do not " +
        "ask for personal information. No links, no lists, no headings.",
    },
    {
      role: "user",
      content:
        "Child question: " + clean(body.question, 300) +
        "\nSyllabus lesson (" + clean(body.lesson.label, 200) + "): " +
        clean(body.lesson.text, 1600) +
        "\nExplain this lesson simply so the child understands it.",
    },
  ];
}
// Preparation mode (Sultan 2026-12-27): Qwen reads a chunk of the
// syllabus index in English and returns short preparation notes, which
// are cached in the prepared pack. English first; the Urdu/Punjabi own
// model later adopts the same material. Same safety + daily cap.
export function validatePrepareRequest(body) {
  if (!body || typeof body !== "object") return "body";
  const chunk = clean(body.chunk, 1600);
  if (!chunk) return "chunk";
  if (BLOCKED.test(chunk) || PERSONAL.test(chunk)) return "safety";
  return null;
}
export function buildPrepareMessages(body) {
  return [
    { role: "system", content:
      "You are AI Teacher 96 preparing lessons in English. Read this " +
      "syllabus chunk and give 2 or 3 short preparation notes: what to " +
      "teach first, one activity idea, one check idea. Only use topics " +
      "in the chunk. No scores, ranking, labels or diagnosis. No links." },
    { role: "user", content: "Syllabus chunk: " + clean(body.chunk, 1600) },
  ];
}
export function cleanAnswer(text) {
  const out = clean(text, 900)
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!out || BLOCKED.test(out) || PERSONAL.test(out)) return "";
  return out;
}
// Best-effort per-address daily cap so the free allocation cannot be
// burned by one caller; the website falls back to the lesson text.
async function overDailyCap(request) {
  try {
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const day = new Date().toISOString().slice(0, 10);
    const key = new Request("https://brain-limit.invalid/" + day + "/" + ip);
    const cache = caches.default;
    const hit = await cache.match(key);
    const count = hit ? Number(await hit.text()) || 0 : 0;
    if (count >= 60) return true;
    await cache.put(key, new Response(String(count + 1), {
      headers: { "cache-control": "max-age=86400" },
    }));
    return false;
  } catch (e) {
    return false;
  }
}
export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host)
        return json({ error: "origin" }, 403);
    } catch (e) {
      return json({ error: "origin" }, 403);
    }
  }
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ error: "json" }, 400);
  }
  const prepare = body && body.mode === "prepare";
  const bad = prepare ? validatePrepareRequest(body) : validateBrainRequest(body);
  if (bad) return json({ error: bad }, bad === "safety" ? 422 : 400);
  if (!env || !env.AI) return json({ error: "brain_not_configured" }, 503);
  if (await overDailyCap(request)) return json({ error: "daily_limit" }, 429);
  try {
    const result = await env.AI.run(MODEL, {
      messages: prepare ? buildPrepareMessages(body) : buildMessages(body),
      max_tokens: prepare ? 340 : 220,
      temperature: 0.2,
      reasoning_effort: "low",
    });
    const choice = result && result.choices && result.choices[0];
    const answer = cleanAnswer(
      (result && (result.response || result.result)) ||
      (choice && choice.message && choice.message.content) || "");
    if (!answer) return json({ error: "empty_answer" }, 502);
    return prepare
      ? json({ note: answer, model: MODEL, source: "syllabus-prepare" })
      : json({ answer: answer, model: MODEL, source: "syllabus" });
  } catch (e) {
    return json({ error: "brain_unavailable" }, 502);
  }
}
export async function onRequest(context) {
  if (context.request.method !== "POST")
    return json({ error: "method" }, 405);
  return onRequestPost(context);
}
