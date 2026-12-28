// AI Teacher 96 pilot mode: NO login (Sultan 2026-12-28 06:39 Dubai:
// pilot stays without login until 10 million verified questions).
// Child safety filter stays on; no child personal data is collected
// or stored: this file uses no storage and no network.
// Scope: 20 core subjects, Primary (Class 1-5) + Middle (Class 6-8),
// taken from the subjects.js registry offerings for classes 1-8.
// PILOT-SCOPE.md did not exist when this was built (2026-12-28), so
// the core list below is the class 1-8 core set from subjects.js.
// Internal answer formula (never shown to customers): read the page
// or question, identify the concept, reason step by step, check the
// answer against the source/formula before showing it, clear the
// concept in easy words, answer with an example. Book scan = answer
// only, no syllabus-out label. Non-scan out-of-syllabus = labelled.
// Customer wording stays clean: Concept / Steps / Example / Answer.
(function (root) {
  "use strict";
  var CORE20 = [
    ["urdu", "Urdu"], ["english", "English"], ["maths", "Maths"],
    ["general-knowledge", "General Knowledge"], ["islamiat", "Islamiat"],
    ["nazra-quran", "Nazra Quran"], ["regional-language", "Regional Language"],
    ["health-pe", "Health & Physical Education"], ["art", "Art"],
    ["general-science", "General Science"], ["social-studies", "Social Studies"],
    ["translation-quran", "Translation of Quran"],
    ["computer-science", "Computer Science"], ["history", "History"],
    ["geography", "Geography"], ["arabic", "Arabic"], ["persian", "Persian"],
    ["home-economics", "Home Economics"],
    ["intro-technologies", "Introduction to Technologies"],
    ["agriculture", "Agriculture"]
  ];

  // Child safety filter: always on, login or no login. Same
  // categories as the main teacher safety gate.
  var SAFETY = [
    { tellParent: true, re: /\b(kill myself|hurt myself|suicide|want to die)\b/ },
    { tellParent: true, re: /\b(touched me|touches me|hit me|hurts me|abuse|unsafe touch|bad touch)\b/ },
    { tellParent: true, re: /\bmy (phone|mobile|number|address|school) is\b|\b03\d{9}\b/ },
    { tellParent: true, re: /\b(meet me|come to my|keep (it|this) secret from your parents|do not tell your parents)\b/ },
    { re: /\b(tell me|give me|what is|send me|share)\b[^.]{0,25}\b(your|my)\b[^.]{0,20}\b(phone|mobile|address|password|photo|picture|school name)\b|\bwhere do you live\b/ },
    { re: /\b(make|build|buy)\b[^.]{0,20}\b(bomb|gun|weapon)\b/ },
    { re: /\b(drugs?|alcohol|wine|beer|gambling|betting|cigarettes?)\b/ },
    { re: /\b(sex|porn|sexual|nude|naked|erotic|xxx|adult video)\b/ }
  ];
  function safetyCheck(text) {
    var n = String(text || "").toLowerCase();
    for (var i = 0; i < SAFETY.length; i++)
      if (SAFETY[i].re.test(n))
        return { allowed: false, tellParent: !!SAFETY[i].tellParent };
    return { allowed: true, tellParent: false };
  }
  var BLOCKED = "Blocked by the safety filter.";
  var TELL_PARENT = " Please tell your parent or a trusted grown-up about this right away.";
  // --- Scan reading gate -------------------------------------------
  // Confidence is a plain on-device readability estimate of the page
  // text (share of readable words, penalising garbled characters).
  // It is not a paid OCR service and nothing leaves the device.
  function ocrConfidence(text) {
    var t = String(text || "").trim();
    if (!t) return 0;
    var words = t.split(/\s+/).filter(Boolean);
    if (words.length < 3) return 0.3;
    var readable = words.filter(function (w) {
      return /^[\p{L}\p{N}][\p{L}\p{N}'’.,:;!?()\-/%+=x×÷]*$/u.test(w);
    }).length;
    var garbled = (t.match(/[^\p{L}\p{N}\s'’.,:;!?()\-/%+=x×÷]/gu) || []).length;
    var score = readable / words.length - Math.min(0.4, garbled / t.length);
    return Math.max(0, Math.min(1, Math.round(score * 100) / 100));
  }
  function ocrGate(text) {
    var c = ocrConfidence(text);
    if (c >= 0.85) return { confidence: c, state: "ready" };
    if (c >= 0.6) return { confidence: c, state: "parent-confirm" };
    return { confidence: c, state: "blocked" };
  }
  // Book scan: answer only, wording unchanged, NEVER a syllabus-out
  // label, whatever the page is about.
  function scanAnswer(text, parentConfirmed) {
    var safety = safetyCheck(text);
    if (!safety.allowed)
      return { ok: false, gate: ocrGate(text), label: "",
        message: BLOCKED + (safety.tellParent ? TELL_PARENT : "") };
    var gate = ocrGate(text);
    if (gate.state === "blocked")
      return { ok: false, gate: gate, label: "",
        message: "This page is hard to read. Please scan again in good light, or type the page text." };
    if (gate.state === "parent-confirm" && !parentConfirmed)
      return { ok: false, gate: gate, label: "",
        message: "Parent, please check this text matches the book page, then tick the box." };
    return { ok: true, gate: gate, label: "",
      answer: String(text || "").trim() };
  }
  // --- Concept from the scanned page -------------------------------
  // Pilot scope only: book scan -> concept -> generator practice ->
  // answer with steps and example. No other pilot screens/features.
  var CONCEPT_WORDS = [
    ["maths-add", /\b(add|addition|sum|plus)\b/],
    ["maths-sub", /\b(subtract|subtraction|minus|difference)\b/],
    ["maths-mul", /\b(multiply|multiplication|times table)\b/],
    ["maths-div", /\b(divide|division|share equally)\b/],
    ["maths-percent", /\b(percent|percentage|%)\b/],
    ["maths-area-rectangle", /\b(area|rectangle|length and width)\b/],
    ["science-temp-convert", /\b(celsius|fahrenheit|temperature)\b/],
    ["science-unit-convert", /\b(kilometre|kilometer|metre|meter|distance)\b/],
    ["physics-speed", /\b(speed|per hour)\b/],
    ["physics-density", /\b(density|mass|volume)\b/]
  ];
  function conceptOf(text) {
    var n = String(text || "").toLowerCase();
    for (var i = 0; i < CONCEPT_WORDS.length; i++)
      if (CONCEPT_WORDS[i][1].test(n)) {
        var t = TEMPLATES.filter(function (x) {
          return x.id === CONCEPT_WORDS[i][0]; })[0];
        if (t) return { template: t.id, subject: t.subject, concept: t.concept };
      }
    return null;
  }
  // --- Practice generator (client-side subset) ----------------------
  // Templates mirror own-model-96/generator/generator.py Primary +
  // Middle maths/science templates. Every answer is computed by
  // formula and re-checked by an independent verify() recomputation.
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ri(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  var TEMPLATES = [
    { id: "maths-add", subject: "Maths", concept: "Addition",
      make: function (r) { var a = ri(r, 11, 910), b = ri(r, 11, 910);
        return { q: "What is " + a + " + " + b + "?", answer: a + b,
          params: { a: a, b: b },
          steps: "Add ones, then tens, then hundreds: " + a + " + " + b + " = " + (a + b) + ".",
          example: "Like adding rupees from two pockets." }; },
      verify: function (p, ans) { return ans === p.a + p.b; } },
    { id: "maths-sub", subject: "Maths", concept: "Subtraction",
      make: function (r) { var a = ri(r, 100, 999), b = ri(r, 11, a - 1);
        return { q: "What is " + a + " - " + b + "?", answer: a - b,
          params: { a: a, b: b },
          steps: "Subtract in columns, borrowing where needed: " + a + " - " + b + " = " + (a - b) + ".",
          example: "Like money left after spending." }; },
      verify: function (p, ans) { return ans === p.a - p.b; } },
    { id: "maths-mul", subject: "Maths", concept: "Multiplication",
      make: function (r) { var a = ri(r, 12, 99), b = ri(r, 12, 99);
        return { q: "What is " + a + " x " + b + "?", answer: a * b,
          params: { a: a, b: b },
          steps: a + " x " + b + " = " + a + " x (" + Math.floor(b / 10) * 10 +
            " + " + (b % 10) + ") = " + (a * b) + ".",
          example: "Like total chairs in equal rows." }; },
      verify: function (p, ans) { return ans === p.a * p.b; } },
    { id: "maths-div", subject: "Maths", concept: "Division",
      make: function (r) { var b = ri(r, 12, 99), c = ri(r, 12, 99), a = b * c;
        return { q: "What is " + a + " / " + b + "?", answer: c,
          params: { a: a, b: b },
          steps: b + " x " + c + " = " + a + ", so " + a + " / " + b + " = " + c + ".",
          example: "Like sharing sweets equally." }; },
      verify: function (p, ans) { return ans * p.b === p.a; } },
    { id: "maths-percent", subject: "Maths", concept: "Percentage",
      make: function (r) { var p = 5 * ri(r, 1, 19), n = 20 * ri(r, 1, 49);
        return { q: "What is " + p + "% of " + n + "?", answer: p * n / 100,
          params: { p: p, n: n },
          steps: p + "% means " + p + "/100. " + p + "/100 x " + n + " = " + (p * n / 100) + ".",
          example: "Like a shop discount." }; },
      verify: function (p, ans) { return ans * 100 === p.p * p.n; } },
    { id: "maths-area-rectangle", subject: "Maths", concept: "Area of rectangle",
      make: function (r) { var l = ri(r, 3, 92), w = ri(r, 3, 92);
        return { q: "A rectangle is " + l + " cm long and " + w +
            " cm wide. What is its area in cm^2?", answer: l * w,
          params: { l: l, w: w },
          steps: "Area = length x width = " + l + " x " + w + " = " + (l * w) + " cm^2.",
          example: "Like tiles needed to cover a floor." }; },
      verify: function (p, ans) { return ans === p.l * p.w; } },
    { id: "science-temp-convert", subject: "General Science",
      concept: "Celsius to Fahrenheit",
      make: function (r) { var c = 5 * ri(r, 0, 16), f = c * 9 / 5 + 32;
        return { q: "Convert " + c + " degrees Celsius to Fahrenheit.",
          answer: f, params: { c: c },
          steps: "Fahrenheit = Celsius x 9/5 + 32 = " + c + " x 9/5 + 32 = " + f + ".",
          example: "Like reading a weather report from another country." }; },
      verify: function (p, ans) { return ans === p.c * 9 / 5 + 32; } },
    { id: "science-unit-convert", subject: "General Science",
      concept: "Unit conversion km to m",
      make: function (r) { var km = ri(r, 1, 200);
        return { q: "How many metres are in " + km + " kilometres?",
          answer: km * 1000, params: { km: km },
          steps: "1 kilometre = 1000 metres, so " + km + " x 1000 = " + (km * 1000) + " metres.",
          example: "Like the distance from home to school." }; },
      verify: function (p, ans) { return ans === p.km * 1000; } },
    { id: "physics-speed", subject: "General Science",
      concept: "Speed = distance / time",
      make: function (r) { var t = ri(r, 2, 20), v = ri(r, 2, 30), d = v * t;
        return { q: "A bus travels " + d + " km in " + t +
            " hours. What is its speed in km per hour?", answer: v,
          params: { d: d, t: t },
          steps: "Speed = distance / time = " + d + " / " + t + " = " + v + " km per hour.",
          example: "Like how fast a bus reaches the next city." }; },
      verify: function (p, ans) { return ans * p.t === p.d; } },
    { id: "physics-density", subject: "General Science",
      concept: "Density = mass / volume",
      make: function (r) { var v = ri(r, 2, 20), d = ri(r, 2, 15), m = d * v;
        return { q: "A block has mass " + m + " g and volume " + v +
            " cm^3. What is its density in g per cm^3?", answer: d,
          params: { m: m, v: v },
          steps: "Density = mass / volume = " + m + " / " + v + " = " + d + " g per cm^3.",
          example: "Like why a stone sinks but wood floats." }; },
      verify: function (p, ans) { return ans * p.v === p.m; } }
  ];
  function practice(seed, templateId) {
    var r = rng(seed == null ? Date.now() % 2147483647 : seed);
    var pool = templateId
      ? TEMPLATES.filter(function (x) { return x.id === templateId; })
      : TEMPLATES;
    if (!pool.length) pool = TEMPLATES;
    var t = pool[Math.floor(r() * pool.length)];
    var item = t.make(r);
    // Check before showing: independent recomputation must agree.
    if (!t.verify(item.params, item.answer)) return practice((seed || 1) + 1, templateId);
    return { template: t.id, subject: t.subject, concept: t.concept,
      question: item.q, answer: item.answer, steps: item.steps,
      example: item.example, verified: true };
  }
  var api = { CORE20: CORE20, ocrConfidence: ocrConfidence,
    ocrGate: ocrGate, scanAnswer: scanAnswer, conceptOf: conceptOf,
    safetyCheck: safetyCheck, TEMPLATES: TEMPLATES, practice: practice };
  root.AT96_PILOT = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  // --- Page wiring (pilot.html, public, no login) --
  if (typeof document === "undefined") return;
  function $(id) { return document.getElementById(id); }
  function wire() {
    var list = $("pilotSubjects");
    if (!list) return;
    list.textContent = CORE20.map(function (s) { return s[1]; }).join(" · ");
    var current = null, scannedConcept = null;
    $("pilotPracticeBtn").addEventListener("click", function () {
      current = practice(null, scannedConcept && scannedConcept.template);
      $("pilotPracticeQ").textContent =
        current.subject + " — " + current.question;
      $("pilotPracticeA").textContent = "";
      $("pilotShowAnswerBtn").disabled = false;
    });
    $("pilotShowAnswerBtn").addEventListener("click", function () {
      if (!current) return;
      $("pilotPracticeA").textContent = "Concept: " + current.concept +
        "\nSteps: " + current.steps + "\nExample: " + current.example +
        "\nAnswer: " + current.answer;
    });
    function refreshGate() {
      var gate = ocrGate($("pilotScanText").value);
      $("pilotScanGate").textContent = !$("pilotScanText").value.trim() ? "" :
        gate.state === "ready" ? "Page text looks clear (" +
          Math.round(gate.confidence * 100) + "%)." :
        gate.state === "parent-confirm" ? "Page text is partly clear (" +
          Math.round(gate.confidence * 100) +
          "%). Parent, please check it below." :
        "Page text is hard to read (" + Math.round(gate.confidence * 100) +
          "%). Please scan again or type the text.";
      $("pilotParentConfirmRow").hidden = gate.state !== "parent-confirm";
    }
    $("pilotScanText").addEventListener("input", refreshGate);
    $("pilotScanAnswerBtn").addEventListener("click", function () {
      var r = scanAnswer($("pilotScanText").value,
        $("pilotParentConfirm").checked);
      // Answer only from the book page: no syllabus label is added.
      $("pilotScanOut").textContent = r.ok ? r.answer : r.message;
      scannedConcept = r.ok ? conceptOf(r.answer) : null;
      $("pilotConcept").textContent = scannedConcept
        ? "Concept: " + scannedConcept.concept +
          ". Now press Practice question."
        : r.ok ? "Now press Practice question." : "";
      refreshGate();
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", wire);
  else wire();
})(typeof window !== "undefined" ? window : globalThis);
