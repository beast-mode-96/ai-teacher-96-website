// AI Teacher 96 — Context Reader 96 on the web (Sultan 2026-12-28:
// "Isky web per bhi lagana process pura krna"). Pilot scope only:
// book photo + context + text, free without login until 10 million
// verified questions. Everything runs on this device: the photo is
// analysed in the browser, OCR uses the free on-device TextDetector
// where the browser provides it (same route as scan.html), and
// nothing is uploaded or saved. The own Context Reader model is
// still training and is NOT deployed here; this page never claims
// it is live. Questions are made only from the page text shown, the
// answer evidence must sit inside the same concept segment, and a
// question with no evidence is marked not verified — no answer is
// invented. Wording from the book page stays unchanged.
(function (root) {
  "use strict";
  var STOP_EN = ("the a an and or of to in is are for with on by as at " +
    "from this that it be will can chapter unit lesson page").split(" ");
  var HEADING_KW = /^(chapter|unit|lesson|topic)\s+(\d+|[ivx]+)\b[:.\-]?\s*(.*)$/i;
  var UR_HEADING = /^(باب|سبق|یونٹ|درس|ڀاڱو)\s*[:\-]?\s*([0-9۰-۹]+|پهريون|ٻيو|ٽيون|چوٿون|پنجون|ڇهون|ستون|اٺون|نائون|ڏهون|پہلا|دوسرا|تیسرا|چوتھا|پانچواں)?\s*[:\-]\s*(.*)$/;
  var EXERCISE = /\b(exercise|activity|questions?|mcqs?|fill in|choose the|true or false)\b|مشق|سوالات|سرگرمی|سرگرمي|سرگرميون/i;
  var MARKERS = {
    what: [" is ", " are ", " means ", "called", "ہے", "ہیں", "مطلب", "یعنی", "کہلاتا", "آهي"],
    why: ["because", "important", "helps", "therefore", "کیونکہ", "اہم", "فائدہ", "اس لیے", "ڇو", "اهم", "فائدو"],
    how: ["through", "process", "steps", "first", "طریقہ", "مرحلہ", "پہلے", "پھر", "ذریعے", "ڪيئن", "طريقو", "پهريون"],
    example: ["for example", "example", "such as", "مثال", "جیسے", "مثلاً", "مثال طور", "جيئن"],
    difference: ["different", "difference", "whereas", "compared", "فرق", "مختلف", "جبکہ", "فرق", "مختلف"]
  };
  var QTEXT = {
    what: "What is {c}?",
    why: "Why is {c} important to learn?",
    how: "How does {c} work, step by step?",
    example: "Give an example of {c}.",
    difference: "How is {c} different from related ideas?"
  };
  var TYPES = ["what", "why", "how", "example", "difference"];

  // Photo side, same reading as the offline reader: ink, colour and
  // picture cells on an 8x8 grid. pixels = RGBA array (canvas data).
  function photoAnalysis(pixels, width, height) {
    var n = width * height;
    if (!pixels || !n) return { width: width || 0, height: height || 0,
      inkRatio: 0, colourRatio: 0, pictureCells: 0, hasPicture: false,
      blank: true };
    var ink = new Uint8Array(n), colour = new Uint8Array(n);
    var inkCount = 0, colourCount = 0;
    for (var i = 0; i < n; i++) {
      var r = pixels[i * 4], g = pixels[i * 4 + 1], b = pixels[i * 4 + 2];
      var gray = (r + g + b) / 3;
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (gray < 180) { ink[i] = 1; inkCount++; }
      if (mx - mn > 40) { colour[i] = 1; colourCount++; }
    }
    var gh = Math.floor(height / 8), gw = Math.floor(width / 8);
    var pictureCells = 0;
    if (gh > 0 && gw > 0) {
      for (var row = 0; row < 8; row++) for (var col = 0; col < 8; col++) {
        var cellInk = 0, cellColour = 0, cellN = gh * gw;
        for (var y = row * gh; y < (row + 1) * gh; y++)
          for (var x = col * gw; x < (col + 1) * gw; x++) {
            cellInk += ink[y * width + x];
            cellColour += colour[y * width + x];
          }
        if (cellInk / cellN > 0.45 || cellColour / cellN > 0.35)
          pictureCells++;
      }
    }
    var inkRatio = inkCount / n;
    return { width: width, height: height,
      inkRatio: Math.round(inkRatio * 10000) / 10000,
      colourRatio: Math.round(colourCount / n * 10000) / 10000,
      pictureCells: pictureCells, hasPicture: pictureCells >= 2,
      blank: inkRatio < 0.001 };
  }

  function linesOf(text) {
    return String(text || "").split(/\r?\n/)
      .map(function (l) { return l.replace(/\s+/g, " ").trim(); })
      .filter(Boolean);
  }
  function alphaRatio(t){t=t.replace(/\s/g,"");var a=(t.match(/\p{L}/gu)||[]).length;return a/Math.max(t.length,1);}
  function qualityTitle(t){var w=t.split(/\s+/);return t.length>=3&&t.length<=70&&w.length<=8&&alphaRatio(t)>=0.7&&!/\d{3,}/.test(t)&&!/[.!?۔؟]$/.test(t)&&!EXERCISE.test(t);}
  function isHeading(line) {
    if ((HEADING_KW.test(line) || UR_HEADING.test(line)) && qualityTitle(line.replace(/^(chapter|unit|lesson|topic|باب|سبق|یونٹ|درس|ڀاڱو)\s*[:\-]?\s*(\d+|[۰-۹]+)?\s*[:\-]?\s*/i,"")||line)) return true;
    var words = line.split(/\s+/);
    // Short line, no sentence ending, not an exercise line.
    return qualityTitle(line) && words.length >= 1 && words.length <= 8 && line.length <= 70 &&
      !/[.!?۔]$/.test(line) && !EXERCISE.test(line) &&
      /[\p{L}]/u.test(line);
  }
  function headingsOf(text) {
    return linesOf(text).filter(isHeading);
  }
  function conceptOf(heading, paraText) {
    var m = HEADING_KW.exec(heading || "") || UR_HEADING.exec(heading || "");
    var title = (m && m[3] ? m[3].replace(/^[\s:.\-]+|[\s:.\-]+$/g, "")
      : String(heading || "")).trim();
    if (qualityTitle(title)) return title.slice(0, 80); return null;
    var words = (String(paraText || "").toLowerCase()
      .match(/[a-z]{4,}/g) || [])
      .filter(function (w) { return STOP_EN.indexOf(w) === -1; });
    var freq = {}, best = null;
    words.forEach(function (w) {
      freq[w] = (freq[w] || 0) + 1;
      if (!best || freq[w] > freq[best]) best = w;
    });
    return best && freq[best] >= 3 ? best : null;
  }
  function sentencesOf(text) {
    return String(text || "").replace(/\s+/g, " ").trim()
      .split(/(?<=[.!?۔])\s+/)
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length >= 40 && s.length <= 320; });
  }
  function clean(v) { return String(v || "").replace(/\s+/g, " ").trim(); }

  // Source line: full book identity, parent-confirmed fields. Reuses
  // the parent-scan source line when that script is loaded.
  function sourceLine(ctx) {
    ctx = ctx || {};
    if (root.AT96_PARENT_SCAN && root.AT96_PARENT_SCAN.sourceLine)
      return root.AT96_PARENT_SCAN.sourceLine(ctx);
    var f = ["board", "syllabus", "publisher", "book", "chapter",
      "lesson", "page", "paragraph"];
    return f.map(function (k) {
      return k[0].toUpperCase() + k.slice(1) + ": " +
        (clean(ctx[k]) || "parent to confirm");
    }).join(" | ") +
      " | Wording: parent's own book, unchanged, private use on this device" +
      " | Status: parent-provided, not verified";
  }

  // Generator: five question types from this page segment only.
  // Verified only when the evidence sentence, unchanged, sits inside
  // the same segment and names the concept. No evidence = the
  // question is shown as not verified with no invented answer.
  function generate(text, ctx) {
    ctx = ctx || {};
    var headings = headingsOf(text);
    var concept = clean(ctx.concept) ||
      conceptOf(headings[0] || "", text);
    if (!concept)
      return { ok: false, concept: null, headings: headings,
        questions: [],
        message: "No clear heading or concept found on this page yet. " +
          "Add the chapter or concept above, or scan a fuller page." };
    if (String(text || "").trim().length < 120)
      return { ok: false, concept: concept, headings: headings,
        questions: [],
        message: "This page text is too short to make questions. " +
          "Scan or type the full page first." };
    var sents = sentencesOf(text);
    var cwords = (concept.toLowerCase()
      .match(/[a-z]{4,}|[\u0600-\u06ff]{3,}/g) || [])
      .filter(function (w) { return STOP_EN.indexOf(w) === -1; });
    if (!cwords.length) cwords = [concept.toLowerCase()];
    var line = sourceLine(ctx);
    var questions = TYPES.map(function (type) {
      var evidence = null;
      for (var i = 0; i < sents.length; i++) {
        var s = sents[i], low = s.toLowerCase();
        if (/[?؟]$/.test(s.trim()) || EXERCISE.test(s) || /شاگرد|learning objective/i.test(s)) continue;
        var namesConcept = cwords.some(function (w) {
          return low.indexOf(w) !== -1 || s.indexOf(w) !== -1; });
        var hasMarker = MARKERS[type].some(function (mk) {
          return low.indexOf(mk) !== -1 || s.indexOf(mk) !== -1; });
        if (namesConcept && hasMarker) { evidence = s; break; }
      }
      return { type: type,
        question: QTEXT[type].replace("{c}", concept),
        concept: concept, subject: clean(ctx.subject) || "Your book",
        className: clean(ctx.className), chapter: clean(ctx.chapter),
        answer: evidence, verified: !!evidence,
        verification: evidence
          ? "Answer evidence inside the same concept segment of this page."
          : "No evidence in this page segment — not verified, no answer invented.",
        sourceLine: line };
    });
    questions = questions.filter(function(q){return q.verified;});
    return { ok: true, concept: concept, headings: headings,
      questions: questions,
      verifiedCount: questions.filter(function (q) {
        return q.verified; }).length,
      sourceLine: line };
  }

  var api = { photoAnalysis: photoAnalysis, headingsOf: headingsOf,
    isHeading: isHeading, conceptOf: conceptOf,
    sentencesOf: sentencesOf, qualityTitle: qualityTitle, sourceLine: sourceLine,
    generate: generate, TYPES: TYPES };
  root.AT96_CONTEXT_READER = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  // --- Page wiring (context-reader.html, public pilot, no login) ---
  if (typeof document === "undefined") return;
  function $(id) { return document.getElementById(id); }
  function wire() {
    if (!$("crPhotoInput")) return;
    var photoFile = null, previewUrl = null, answersShown = false;
    var fields = ["subject", "className", "board", "syllabus",
      "publisher", "book", "chapter", "lesson", "page", "paragraph",
      "concept"];
    function ctx() {
      var out = {};
      fields.forEach(function (f) {
        var el = $("cr_" + f);
        out[f] = el ? el.value : "";
      });
      return out;
    }
    function setPhoto(file) {
      photoFile = file || null;
      var img = $("crPreviewImg");
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = null;
      if (photoFile) {
        previewUrl = URL.createObjectURL(photoFile);
        img.src = previewUrl;
        img.alt = "Book page photo preview";
        $("crPreview").hidden = false;
        $("crPhotoMsg").textContent =
          "Photo ready. Now press Read page.";
      } else {
        img.removeAttribute("src");
        $("crPreview").hidden = true;
        $("crPhotoMsg").textContent = "";
      }
      $("crAnalysis").textContent = "";
    }
    $("crCameraBtn").addEventListener("click", function () {
      $("crCameraInput").click(); });
    $("crGalleryBtn").addEventListener("click", function () {
      $("crPhotoInput").click(); });
    $("crCameraInput").addEventListener("change", function (e) {
      setPhoto(e.target.files && e.target.files[0]); });
    $("crPhotoInput").addEventListener("change", function (e) {
      setPhoto(e.target.files && e.target.files[0]); });

    function analysePhoto(file) {
      return new Promise(function (resolve) {
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          try {
            var scale = Math.min(1, 480 / Math.max(img.width, img.height));
            var w = Math.max(8, Math.round(img.width * scale));
            var h = Math.max(8, Math.round(img.height * scale));
            var canvas = $("crCanvas");
            canvas.width = w; canvas.height = h;
            var g = canvas.getContext("2d", { willReadFrequently: true });
            g.drawImage(img, 0, 0, w, h);
            var data = g.getImageData(0, 0, w, h).data;
            URL.revokeObjectURL(url);
            resolve(photoAnalysis(data, w, h));
          } catch (err) { URL.revokeObjectURL(url); resolve(null); }
        };
        img.onerror = function () {
          URL.revokeObjectURL(url); resolve(null); };
        img.src = url;
      });
    }
    function tryLocalOcr(file) {
      // Free on-device OCR only, same route as scan.html. Printed
      // English mainly; Urdu/Sindhi pages stay type/paste until the
      // own model is deployed. Honest empty on failure.
      if (!("TextDetector" in window) || !window.createImageBitmap)
        return Promise.resolve("");
      return createImageBitmap(file).then(function (bitmap) {
        return new window.TextDetector().detect(bitmap)
          .then(function (blocks) {
            var out = blocks.map(function (b) {
              return b.rawValue || ""; }).join("\n").trim();
            if (bitmap.close) bitmap.close();
            return out;
          });
      }).catch(function () { return ""; });
    }
    function refreshGate() {
      var text = $("crText").value;
      var gateEl = $("crGate");
      if (!text.trim()) {
        gateEl.textContent = "";
        $("crParentConfirmRow").hidden = true;
        return null;
      }
      var pilot = root.AT96_PILOT;
      if (!pilot || !pilot.ocrGate) { gateEl.textContent = ""; return null; }
      var gate = pilot.ocrGate(text);
      gateEl.textContent = gate.state === "ready"
        ? "Page text looks clear (" +
          Math.round(gate.confidence * 100) + "%)."
        : gate.state === "parent-confirm"
          ? "Page text is partly clear (" +
            Math.round(gate.confidence * 100) +
            "%). Parent, please check it against the book page."
          : "Page text is hard to read (" +
            Math.round(gate.confidence * 100) +
            "%). Please scan again in good light, or type the text.";
      $("crParentConfirmRow").hidden = gate.state !== "parent-confirm";
      return gate;
    }
    $("crText").addEventListener("input", refreshGate);

    $("crReadBtn").addEventListener("click", function () {
      if (!photoFile) {
        $("crPhotoMsg").textContent =
          "Take or choose a book page photo first — or type the page text below.";
        return;
      }
      $("crPhotoMsg").textContent = "Reading the page on this device…";
      Promise.all([analysePhoto(photoFile), tryLocalOcr(photoFile)])
        .then(function (parts) {
          var photo = parts[0], ocrText = parts[1];
          if (photo) {
            $("crAnalysis").textContent = photo.blank
              ? "Photo check: this page looks blank. Please retake the photo."
              : "Photo check: ink " + Math.round(photo.inkRatio * 100) +
                "%, colour " + Math.round(photo.colourRatio * 100) +
                "%, picture areas " + photo.pictureCells + "/64" +
                (photo.hasPicture ? " — this page has a picture/diagram." :
                  " — no large picture found.");
          }
          if (ocrText) {
            $("crText").value = ocrText;
            $("crPhotoMsg").textContent =
              "Text read on this device. Please check it against the book page, then make questions.";
          } else {
            $("crPhotoMsg").textContent =
              "This browser could not read the text on the device. " +
              "Please type or paste the page text below — nothing was uploaded.";
          }
          refreshGate();
        });
    });

    $("crMakeBtn").addEventListener("click", function () {
      var text = $("crText").value;
      var pilot = root.AT96_PILOT;
      var box = $("crQuestions");
      box.textContent = "";
      answersShown = false;
      $("crAnswersBtn").disabled = true;
      $("crAnswersBtn").textContent = "Show answers";
      if (pilot && pilot.safetyCheck &&
          !pilot.safetyCheck(text).allowed) {
        $("crResultMsg").textContent =
          "Blocked by the safety filter. Please tell your parent or a trusted grown-up.";
        return;
      }
      var gate = refreshGate();
      if (gate && gate.state === "blocked") {
        $("crResultMsg").textContent =
          "This page is hard to read. Please scan again in good light, or type the page text.";
        return;
      }
      if (gate && gate.state === "parent-confirm" &&
          !$("crParentConfirm").checked) {
        $("crResultMsg").textContent =
          "Parent, please check this text matches the book page, then tick the box.";
        return;
      }
      var result = generate(text, ctx());
      if (!result.ok) {
        $("crResultMsg").textContent = result.message;
        $("crSourceLine").textContent = "";
        return;
      }
      $("crResultMsg").textContent = "Concept: " + result.concept +
        " — " + result.questions.length + " questions made, " +
        result.verifiedCount + " verified from this same page.";
      $("crSourceLine").textContent = result.sourceLine;
      result.questions.forEach(function (q, i) {
        var item = document.createElement("div");
        item.className = "crQuestion";
        var head = document.createElement("p");
        head.textContent = (i + 1) + ". " + q.question;
        var badge = document.createElement("p");
        badge.className = q.verified ? "crVerified" : "crNotVerified";
        badge.textContent = (q.verified ? "Verified — " : "Not verified — ") +
          q.verification;
        var answer = document.createElement("p");
        answer.className = "crAnswer";
        answer.hidden = true;
        answer.textContent = q.verified
          ? "Answer from your book page: " + q.answer
          : "No answer shown: this page segment has no evidence for it.";
        item.appendChild(head);
        item.appendChild(badge);
        item.appendChild(answer);
        box.appendChild(item);
      });
      $("crAnswersBtn").disabled = false;
    });

    $("crAnswersBtn").addEventListener("click", function () {
      answersShown = !answersShown;
      var answers = document.querySelectorAll(".crAnswer");
      answers.forEach(function (a) { a.hidden = !answersShown; });
      $("crAnswersBtn").textContent =
        answersShown ? "Hide answers" : "Show answers";
    });

    $("crClearBtn").addEventListener("click", function () {
      setPhoto(null);
      $("crCameraInput").value = "";
      $("crPhotoInput").value = "";
      $("crText").value = "";
      $("crParentConfirm").checked = false;
      $("crQuestions").textContent = "";
      $("crResultMsg").textContent = "";
      $("crSourceLine").textContent = "";
      $("crAnswersBtn").disabled = true;
      $("crAnswersBtn").textContent = "Show answers";
      refreshGate();
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", wire);
  else wire();
})(typeof window !== "undefined" ? window : globalThis);
