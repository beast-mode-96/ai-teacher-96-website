"use strict";
const $ = id => document.getElementById(id);
const KEY = "aiTeacher96.children.v1";
const LANG_KEY = "aiTeacher96.language.v1";
const blocked = ["adult", "porn", "sexual", "gambling", "betting", "nude"];
const I18N = {
  "en-US": { dir: "ltr", free: "Free for every child", parentSetup: "Parent setup",
    parentNote: "Only parents add children. Data stays in this phone/browser. No server memory.",
    parentName: "Parent name", childName: "Child name", className: "Class", childGender: "Child gender",
    male: "Male", female: "Female", subjects: "Subjects", maths: "Maths", science: "Science",
    english: "English", urdu: "Urdu", addChild: "Add child", student: "Student",
    selectStudent: "Select student", language: "Language", ask: "Ask the teacher",
    speak: "Speak question", listen: "Listen", answer: "Answer", whiteboard: "Whiteboard",
    clearBoard: "Clear whiteboard", scan: "Scan to learn",
    scanNote: "Scan becomes a lightweight compressed WebP. The original photo is not stored.", scanClass:"Class",scanSubject:"Subject",scanChapter:"Chapter",scanPage:"Page",scanText:"Extracted text",
    pageImage: "Page image", installApp: "Install app",
    installIos: "On iPhone Safari: tap Share, then Add to Home Screen.",
    installDesktop: "In Chrome/Edge: open the browser menu and choose Install app. On Android Chrome: menu, then Install app / Add to Home screen.",
    installed: "App installed.",
    coreValues: "Core values",
    value1: "Every child together, at their own pace — Canada",
    value2: "Truth, never a wrong answer — Finland",
    value3: "Respect, never shame a mistake — Japan",
    value4: "Understanding, not memorising — Singapore",
    value5: "Free education for every child — Finland",
    value6: "Privacy: data stays on the parent phone — Estonia",
    value7: "Own language first: Urdu, Punjabi, English — Finland",
    value8: "Every topic with an example, educational photos/videos only; adult content strictly filtered",
    value9: "Voice recognition only. No face or photo recognition.",
    parent96Account: "Parent 96 account (added to account)", weeklyRecap: "Weekly recap & tests",
    recapNote: "Each child has a separate weekly recap. Every child test requires one parent present with 96 verification at test time, so the child cannot cheat. At weekly test time one parent must also pass, verified by the 96 account added to the profile. Evaluation test every 2 weeks.",
    showRecap: "Show weekly recap", parentTest: "Parent weekly test", verify96: "Verify parent voice with 96", evalTest: "2-week evaluation test",
    topicsLearned: "Topics learned this week", weakAreas: "Weak / not covered yet", nextStep: "Next", lessonsWeek: "Lessons this week",
    noRecap: "No lessons recorded this week yet.", evalDue: "Next evaluation due", submitTest: "Submit test",
    testScore: "Score", parentPassPending: "Test passed. 96 verification is pending: real MSR 4096 verification is not connected yet, so no final pass is recorded.",
    testFailed: "Not passed yet. Please revise and try again.", no96Account: "Add a parent 96 account to the child profile first.",
    verifyPending: "Parent voice verification by 96 (like child voice recognition, local on the parent phone, no face/photo) is not connected yet. No pass is recorded.",
    evalSaved: "Evaluation saved on this device.", pickStudentFirst: "Select a student first.", phraseCheck: "Account phrase (test / parent-teacher meeting)", checkPhrase: "Check phrase + parent voice 96", accountPhrase: "Account phrase", phraseOriginal: "Phrase matched: original account. Parent voice verification by 96 is still pending, not connected yet.", phraseWrong: "Phrase did not match: not the original account.", speakPhrase: "Parent: speak the phrase", phraseHeard: "Heard", voiceEnrolNote: "Child voice is added only here in parent profile settings, verified by repeating the phrase. No face/photo, no audio stored.", enrolVoice: "Child: repeat phrase to enrol voice", voiceEnrolled: "Child voice enrolled on this device. No audio stored.",
    footer: "Local lesson prototype. Real AI engine and verified curriculum are not connected yet.",
    noStudent: "No student yet", maleTeacher: "Male teacher", femaleTeacher: "Female teacher",
    assignedFor: "assigned for", teacherRule: "No default teacher. Parents choose male or female teacher for each child and can change anytime.", chooseTeacher: "Choose teacher", chooseTeacherRequired: "Parent must choose male or female teacher.",
    teacherGender: "Teacher", parentTeacherSetting: "Parent setting: teacher for selected student",
    teacherChangeNote: "No default. Parents choose the teacher and can change anytime.", teacherChanged: "Teacher changed and saved on this device.",
    willAssignMale: "Male teacher will be assigned.", willAssignFemale: "Female teacher will be assigned.",
    required: "Parent, child, class and at least one subject are required.",
    saved: "Saved on this device only.", blockedMsg: "Blocked by the safety filter.",
    voiceMissing: "Voice for this language is not installed on this phone. Text is shown; install the language voice in phone settings to hear it.",
    listenMissing: "Voice recognition is not available in this browser.",
    askPlaceholder: "Teach me fractions", whatLearn: "What would you like to learn today?",
    webpDone: "WebP scan saved on this device. Original photo was not stored.",
    scanFail: "Could not read that image.", checkQ: "Now you try:" },
  "ur-PK": { dir: "rtl", free: "ہر بچے کے لیے مفت", parentSetup: "والدین کی ترتیب",
    parentNote: "صرف والدین بچے شامل کرتے ہیں۔ ڈیٹا اسی فون/براؤزر میں رہتا ہے۔ سرور میموری نہیں ہے۔",
    parentName: "والد/والدہ کا نام", childName: "بچے کا نام", className: "جماعت", childGender: "بچے کی جنس",
    male: "لڑکا", female: "لڑکی", subjects: "مضامین", maths: "ریاضی", science: "سائنس",
    english: "انگریزی", urdu: "اردو", addChild: "بچہ شامل کریں", student: "طالب علم",
    selectStudent: "طالب علم منتخب کریں", language: "زبان", ask: "استاد سے پوچھیں",
    speak: "سوال بولیں", listen: "سنیں", answer: "جواب", whiteboard: "وائٹ بورڈ",
    clearBoard: "وائٹ بورڈ صاف کریں", scan: "اسکین کر کے سیکھیں",
    scanNote: "اسکین ہلکی WebP تصویر بن جاتا ہے۔ اصل تصویر محفوظ نہیں ہوتی۔", scanClass:"کلاس",scanSubject:"مضمون",scanChapter:"باب",scanPage:"صفحہ",scanText:"نکالا گیا متن",
    pageImage: "صفحے کی تصویر", installApp: "ایپ لگائیں",
    installIos: "آئی فون سفاری میں: شیئر دبائیں، پھر ہوم اسکرین پر شامل کریں۔",
    installDesktop: "کروم/ایج میں: براؤزر مینو کھول کر ایپ انسٹال کریں۔ اینڈرائیڈ کروم میں: مینو، پھر ایپ انسٹال / ہوم اسکرین پر شامل کریں۔",
    installed: "ایپ لگ گئی۔",
    coreValues: "بنیادی اقدار",
    value1: "ہر بچہ ساتھ، اپنی رفتار سے — کینیڈا",
    value2: "سچ، کبھی غلط جواب نہیں — فن لینڈ",
    value3: "عزت، غلطی پر کبھی شرمندہ نہیں — جاپان",
    value4: "سمجھ، رٹا نہیں — سنگاپور",
    value5: "ہر بچے کے لیے مفت تعلیم — فن لینڈ",
    value6: "رازداری: ڈیٹا والدین کے فون میں — ایسٹونیا",
    value7: "پہلے اپنی زبان: اردو، پنجابی، انگریزی — فن لینڈ",
    value8: "ہر موضوع مثال کے ساتھ، صرف تعلیمی تصاویر/ویڈیوز؛ بالغ مواد سختی سے فلٹر",
    value9: "صرف آواز کی پہچان۔ چہرے یا تصویر کی پہچان نہیں۔",
    parent96Account: "والدین کا 96 اکاؤنٹ (اکاؤنٹ میں شامل)", weeklyRecap: "ہفتہ وار جائزہ اور ٹیسٹ",
    recapNote: "ہر بچے کا الگ ہفتہ وار جائزہ ہے۔ بچے کے ہر ٹیسٹ کے وقت والدین میں سے کسی ایک کا ساتھ ہونا اور 96 تصدیق ضروری ہے تاکہ بچہ نقل نہ کرے۔ ہفتہ وار ٹیسٹ میں والدین کا پاس ہونا بھی ضروری ہے، تصدیق پروفائل میں شامل 96 اکاؤنٹ سے ہوگی۔ ہر 2 ہفتے بعد تشخیصی ٹیسٹ۔",
    showRecap: "ہفتہ وار جائزہ دکھائیں", parentTest: "والدین کا ہفتہ وار ٹیسٹ", verify96: "96 سے والدین کی آواز کی تصدیق کریں", evalTest: "2 ہفتے کا تشخیصی ٹیسٹ",
    topicsLearned: "اس ہفتے سیکھے گئے موضوعات", weakAreas: "کمزور / ابھی باقی", nextStep: "اگلا قدم", lessonsWeek: "اس ہفتے کے اسباق",
    noRecap: "اس ہفتے ابھی کوئی سبق درج نہیں ہے۔", evalDue: "اگلا تشخیصی ٹیسٹ", submitTest: "ٹیسٹ جمع کریں",
    testScore: "نمبر", parentPassPending: "ٹیسٹ پاس ہو گیا۔ 96 تصدیق باقی ہے: اصل MSR 4096 تصدیق ابھی منسلک نہیں ہے، اس لیے حتمی پاس درج نہیں ہوا۔",
    testFailed: "ابھی پاس نہیں ہوا۔ دہرا کر دوبارہ کوشش کریں۔", no96Account: "پہلے بچے کے پروفائل میں والدین کا 96 اکاؤنٹ شامل کریں۔",
    verifyPending: "96 سے والدین کی آواز کی تصدیق (بچوں کی آواز کی پہچان کی طرح، والدین کے فون میں مقامی، چہرہ/تصویر نہیں) ابھی منسلک نہیں ہے۔ کوئی پاس درج نہیں ہوا۔",
    evalSaved: "تشخیص اسی آلے پر محفوظ ہو گئی۔", pickStudentFirst: "پہلے طالب علم منتخب کریں۔", phraseCheck: "اکاؤنٹ فقرہ (ٹیسٹ / والدین استاد ملاقات)", checkPhrase: "فقرہ + والدین آواز 96 جانچیں", accountPhrase: "اکاؤنٹ فقرہ", phraseOriginal: "فقرہ مل گیا: اصل اکاؤنٹ ہے۔ 96 سے والدین آواز تصدیق ابھی باقی ہے، منسلک نہیں ہے۔", phraseWrong: "فقرہ نہیں ملا: اصل اکاؤنٹ نہیں ہے۔", speakPhrase: "والدین: فقرہ بول کر دہرائیں", phraseHeard: "سنا گیا", voiceEnrolNote: "بچے کی آواز صرف یہاں والدین پروفائل سیٹنگز میں شامل ہوگی، فقرہ دہرا کر تصدیق ہوگی۔ چہرہ/تصویر نہیں، آواز محفوظ نہیں ہوتی۔", enrolVoice: "بچہ: فقرہ دہرا کر آواز شامل کریں", voiceEnrolled: "بچے کی آواز اسی آلے پر شامل ہو گئی۔ آواز محفوظ نہیں ہوئی۔",
    footer: "مقامی سبق کا نمونہ۔ اصل AI انجن اور تصدیق شدہ نصاب ابھی منسلک نہیں ہے۔",
    noStudent: "ابھی کوئی طالب علم نہیں", maleTeacher: "مرد استاد", femaleTeacher: "خاتون استاد",
    assignedFor: "کے لیے مقرر ہے", teacherRule: "کوئی پہلے سے مقرر استاد نہیں ہے۔ والدین ہر بچے کے لیے مرد یا خاتون استاد خود منتخب کریں اور کبھی بھی بدل سکتے ہیں۔", chooseTeacher: "استاد منتخب کریں", chooseTeacherRequired: "والدین کو مرد یا خاتون استاد منتخب کرنا ضروری ہے۔",
    teacherGender: "استاد", parentTeacherSetting: "والدین کی ترتیب: منتخب طالب علم کا استاد",
    teacherChangeNote: "کوئی پہلے سے مقرر نہیں ہے۔ والدین استاد خود منتخب کریں اور کبھی بھی بدل سکتے ہیں۔", teacherChanged: "استاد بدل گیا اور اسی آلے پر محفوظ ہو گیا۔",
    willAssignMale: "مرد استاد مقرر ہوگا۔", willAssignFemale: "خاتون استاد مقرر ہوگی۔",
    required: "والد/والدہ، بچہ، جماعت اور کم از کم ایک مضمون ضروری ہے۔",
    saved: "صرف اسی آلے پر محفوظ ہو گیا۔", blockedMsg: "حفاظتی فلٹر نے روک دیا۔",
    voiceMissing: "اس زبان کی آواز اس فون میں انسٹال نہیں ہے۔ متن دکھایا گیا ہے؛ سننے کے لیے فون سیٹنگز میں زبان کی آواز انسٹال کریں۔",
    listenMissing: "اس براؤزر میں آواز کی پہچان دستیاب نہیں ہے۔",
    askPlaceholder: "مجھے کسر سکھائیں", whatLearn: "آج آپ کیا سیکھنا چاہتے ہیں؟",
    webpDone: "WebP اسکین اسی آلے پر محفوظ ہو گیا۔ اصل تصویر محفوظ نہیں ہوئی۔",
    scanFail: "یہ تصویر پڑھی نہیں جا سکی۔", checkQ: "اب آپ کوشش کریں:" },
  "pa-PK": { dir: "rtl", free: "ہر بچے لئی مفت", parentSetup: "ماں پیو دی ترتیب",
    parentNote: "صرف ماں پیو بچے شامل کردے نیں۔ ڈیٹا ایسے فون/براؤزر وچ رہندا اے۔ سرور میموری نئیں اے۔",
    parentName: "ماں پیو دا ناں", childName: "بچے دا ناں", className: "جماعت", childGender: "بچے دی جنس",
    male: "منڈا", female: "کڑی", subjects: "مضمون", maths: "حساب", science: "سائنس",
    english: "انگریزی", urdu: "اردو", addChild: "بچہ شامل کرو", student: "طالب علم",
    selectStudent: "طالب علم چنو", language: "زبان", ask: "استاد نوں پچھو",
    speak: "سوال بولو", listen: "سنو", answer: "جواب", whiteboard: "وائٹ بورڈ",
    clearBoard: "وائٹ بورڈ صاف کرو", scan: "اسکین کر کے سکھو",
    scanNote: "اسکین ہلکی WebP تصویر بن جاندا اے۔ اصل تصویر محفوظ نئیں ہوندی۔", scanClass:"کلاس",scanSubject:"مضمون",scanChapter:"باب",scanPage:"صفحہ",scanText:"کڈھیا گیا متن",
    pageImage: "صفحے دی تصویر", installApp: "ایپ لگائیں",
    installIos: "آئی فون سفاری میں: شیئر دبائیں، پھر ہوم اسکرین پر شامل کریں۔",
    installDesktop: "کروم/ایج میں: براؤزر مینو کھول کر ایپ انسٹال کریں۔ اینڈرائیڈ کروم میں: مینو، پھر ایپ انسٹال / ہوم اسکرین پر شامل کریں۔",
    installed: "ایپ لگ گئی۔",
    coreValues: "بنیادی قدراں",
    value1: "ہر بچہ نال، اپنی رفتار نال — کینیڈا",
    value2: "سچ، کدے غلط جواب نئیں — فن لینڈ",
    value3: "عزت، غلطی تے کدے شرمندہ نئیں — جاپان",
    value4: "سمجھ، رٹا نئیں — سنگاپور",
    value5: "ہر بچے لئی مفت تعلیم — فن لینڈ",
    value6: "رازداری: ڈیٹا ماں پیو دے فون وچ — ایسٹونیا",
    value7: "پہلاں اپنی زبان: اردو، پنجابی، انگریزی — فن لینڈ",
    value8: "ہر موضوع مثال نال، صرف تعلیمی تصویراں/ویڈیوز؛ بالغ مواد سختی نال فلٹر",
    value9: "صرف آواز دی پہچان۔ چہرے یا تصویر دی پہچان نئیں۔",
    parent96Account: "ماں پیو دا 96 اکاؤنٹ (اکاؤنٹ وچ شامل)", weeklyRecap: "ہفتہ وار جائزہ تے ٹیسٹ",
    recapNote: "ہر بچے دا الگ ہفتہ وار جائزہ اے۔ بچے دے ہر ٹیسٹ ویلے ماں پیو وچوں کسے اک دا نال ہونا تے 96 تصدیق ضروری اے تاں کہ بچہ نقل نہ کرے۔ ہفتہ وار ٹیسٹ وچ ماں پیو دا پاس ہونا وی ضروری اے، تصدیق پروفائل وچ شامل 96 اکاؤنٹ نال ہووے گی۔ ہر 2 ہفتے بعد تشخیصی ٹیسٹ۔",
    showRecap: "ہفتہ وار جائزہ وکھاؤ", parentTest: "ماں پیو دا ہفتہ وار ٹیسٹ", verify96: "96 نال ماں پیو دی آواز دی تصدیق کرو", evalTest: "2 ہفتے دا تشخیصی ٹیسٹ",
    topicsLearned: "ایس ہفتے سکھے موضوع", weakAreas: "کمزور / ہالے باقی", nextStep: "اگلا قدم", lessonsWeek: "ایس ہفتے دے سبق",
    noRecap: "ایس ہفتے ہالے کوئی سبق درج نئیں اے۔", evalDue: "اگلا تشخیصی ٹیسٹ", submitTest: "ٹیسٹ جمع کرو",
    testScore: "نمبر", parentPassPending: "ٹیسٹ پاس ہو گیا۔ 96 تصدیق باقی اے: اصل MSR 4096 تصدیق ہالے منسلک نئیں اے، اس لئی حتمی پاس درج نئیں ہویا۔",
    testFailed: "ہالے پاس نئیں ہویا۔ دہرا کے دوبارہ کوشش کرو۔", no96Account: "پہلاں بچے دے پروفائل وچ ماں پیو دا 96 اکاؤنٹ شامل کرو۔",
    verifyPending: "96 نال ماں پیو دی آواز دی تصدیق (بچیاں دی آواز دی پہچان وانگ، ماں پیو دے فون وچ مقامی، چہرہ/تصویر نئیں) ہالے منسلک نئیں اے۔ کوئی پاس درج نئیں ہویا۔",
    evalSaved: "تشخیص ایسے آلے تے محفوظ ہو گئی۔", pickStudentFirst: "پہلاں طالب علم چنو۔", phraseCheck: "اکاؤنٹ فقرہ (ٹیسٹ / ماں پیو استاد ملاقات)", checkPhrase: "فقرہ + ماں پیو آواز 96 جانچو", accountPhrase: "اکاؤنٹ فقرہ", phraseOriginal: "فقرہ مل گیا: اصل اکاؤنٹ اے۔ 96 نال ماں پیو آواز تصدیق ہالے باقی اے، منسلک نئیں اے۔", phraseWrong: "فقرہ نئیں ملیا: اصل اکاؤنٹ نئیں اے۔", speakPhrase: "ماں پیو: فقرہ بول کے دہراؤ", phraseHeard: "سنیا گیا", voiceEnrolNote: "بچے دی آواز صرف ایتھے ماں پیو پروفائل سیٹنگز وچ شامل ہووے گی، فقرہ دہرا کے تصدیق ہووے گی۔ چہرہ/تصویر نئیں، آواز محفوظ نئیں ہوندی۔", enrolVoice: "بچہ: فقرہ دہرا کے آواز شامل کرو", voiceEnrolled: "بچے دی آواز ایسے آلے تے شامل ہو گئی۔ آواز محفوظ نئیں ہوئی۔",
    footer: "مقامی سبق دا نمونہ۔ اصل AI انجن تے تصدیق شدہ نصاب ہالے منسلک نئیں اے۔",
    noStudent: "ہالے کوئی طالب علم نئیں", maleTeacher: "مرد استاد", femaleTeacher: "خاتون استاد",
    assignedFor: "لئی مقرر اے", teacherRule: "کوئی پہلاں توں مقرر استاد نئیں اے۔ ماں پیو ہر بچے لئی مرد یا خاتون استاد خود چنن تے کدے وی بدل سکدے نیں۔", chooseTeacher: "استاد چنو", chooseTeacherRequired: "ماں پیو نوں مرد یا خاتون استاد چننا ضروری اے۔",
    teacherGender: "استاد", parentTeacherSetting: "ماں پیو دی ترتیب: چنے طالب علم دا استاد",
    teacherChangeNote: "کوئی پہلاں توں مقرر نئیں اے۔ ماں پیو استاد خود چنن تے کدے وی بدل سکدے نیں۔", teacherChanged: "استاد بدل گیا تے ایسے آلے تے محفوظ ہو گیا۔",
    willAssignMale: "مرد استاد مقرر ہووے گا۔", willAssignFemale: "خاتون استاد مقرر ہووے گی۔",
    required: "ماں پیو، بچہ، جماعت تے گھٹ توں گھٹ اک مضمون ضروری اے۔",
    saved: "صرف ایسے آلے تے محفوظ ہو گیا۔", blockedMsg: "حفاظتی فلٹر نے روک دتا۔",
    voiceMissing: "ایس زبان دی آواز ایس فون وچ انسٹال نئیں اے۔ متن وکھایا گیا اے؛ سنن لئی فون سیٹنگز وچ زبان دی آواز انسٹال کرو۔",
    listenMissing: "ایس براؤزر وچ آواز دی پہچان دستیاب نئیں اے۔",
    askPlaceholder: "مینوں کسر سکھاؤ", whatLearn: "اج تسیں کی سکھنا چاہندے او؟",
    webpDone: "WebP اسکین ایسے آلے تے محفوظ ہو گیا۔ اصل تصویر محفوظ نئیں ہوئی۔",
    scanFail: "ایہہ تصویر پڑھی نئیں جا سکی۔", checkQ: "ہن تسیں کوشش کرو:" }
};
// Free local lesson chunks (class/subject/chapter labelled). Prototype
// curriculum stub only; not a verified textbook or real AI engine.
const LESSONS = [
  { keys: ["fraction", "کسر"], label: "Class 5 / Maths / Fractions",
    en: "A fraction is a part of a whole. In 1/2, the bottom number 2 means the whole is divided into 2 equal parts, and the top number 1 means we take 1 part.",
    ur: "کسر پورے کا ایک حصہ ہوتا ہے۔ 1/2 میں نیچے والا عدد 2 بتاتا ہے کہ پورے کو 2 برابر حصوں میں بانٹا گیا ہے، اور اوپر والا عدد 1 بتاتا ہے کہ ہم نے 1 حصہ لیا ہے۔",
    pa: "کسر پورے دا اک حصہ ہوندا اے۔ 1/2 وچ تھلے والا عدد 2 دسدا اے کہ پورے نوں 2 برابر حصیاں وچ ونڈیا گیا اے، تے اتے والا عدد 1 دسدا اے کہ اساں 1 حصہ لیا اے۔",
    check: "3/4 mein neeche wala number kya batata hai?" },
  { keys: ["addition", "add", "جمع"], label: "Class 3 / Maths / Addition",
    en: "Addition means joining groups together. 7 + 5: start at 7, count 5 more: 8, 9, 10, 11, 12. So 7 + 5 = 12.",
    ur: "جمع کا مطلب ہے گروہوں کو ملانا۔ 7 + 5: سات سے شروع کریں، پانچ اور گنیں: 8، 9، 10، 11، 12۔ اس لیے 7 + 5 = 12۔",
    pa: "جمع دا مطلب اے گروہاں نوں ملانا۔ 7 + 5: ست توں شروع کرو، پنج ہور گنو: 8، 9، 10، 11، 12۔ اس لئی 7 + 5 = 12۔",
    check: "8 + 6 kitna hota hai?" },
  { keys: ["photosynthesis", "plant", "پودا"], label: "Class 6 / Science / Plants",
    en: "Photosynthesis is how green plants make food. Leaves use sunlight, water and air to make food and release oxygen.",
    ur: "ضیائی تالیف وہ عمل ہے جس سے سبز پودے خوراک بناتے ہیں۔ پتے سورج کی روشنی، پانی اور ہوا استعمال کر کے خوراک بناتے ہیں اور آکسیجن خارج کرتے ہیں۔",
    pa: "ضیائی تالیف اوہ عمل اے جس نال ہرے پودے خوراک بناندے نیں۔ پتے سورج دی روشنی، پانی تے ہوا ورت کے خوراک بناندے نیں تے آکسیجن کڈھدے نیں۔",
    check: "Poday ko khorak banane ke liye kya chahiye?" },
  { keys: ["noun", "grammar", "اسم"], label: "Class 4 / English / Grammar",
    en: "A noun is the name of a person, place or thing. Examples: Ali, Lahore, book, school.",
    ur: "اسم کسی شخص، جگہ یا چیز کا نام ہوتا ہے۔ مثالیں: علی، لاہور، کتاب، اسکول۔",
    pa: "اسم کسے بندے، تھاں یا چیز دا ناں ہوندا اے۔ مثالاں: علی، لاہور، کتاب، اسکول۔",
    check: "Apne sheher ka naam noun hai ya nahi?" }
];
let children = [];
try { children = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { children = []; }
function lang() { return $("language").value; }
function t() { return I18N[lang()] || I18N["en-US"]; }
function applyLanguage() {
  const dict = t();
  document.documentElement.lang = lang().slice(0, 2);
  document.documentElement.dir = dict.dir;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  $("question").placeholder = dict.askPlaceholder;
  try { localStorage.setItem(LANG_KEY, lang()); } catch (e) {}
  renderStudents(); showTeacher();
}
function save() { localStorage.setItem(KEY, JSON.stringify(children)); renderStudents(); }
function teacherFor(child) {
  // No default: only the parent's explicit male/female choice counts.
  // Child gender never decides the teacher (Sultan, 2026-12-20).
  const chosen = child && (child.teacherGender === "male" || child.teacherGender === "female")
    ? child.teacherGender : "";
  if (chosen === "female") return { gender: "female", label: t().femaleTeacher, avatar: "👩‍🏫", pitch: 1.1 };
  if (chosen === "male") return { gender: "male", label: t().maleTeacher, avatar: "👨‍🏫", pitch: 0.9 };
  return null;
}
function renderStudents() {
  const s = $("studentSelect"); const keep = s.value; s.innerHTML = "";
  children.forEach((c, i) => {
    const o = document.createElement("option"); o.value = i;
    o.textContent = c.name + " — " + c.className + " — " + (teacherFor(c) ? teacherFor(c).label : t().chooseTeacher);
    s.appendChild(o);
  });
  if (!children.length) {
    const o = document.createElement("option"); o.textContent = t().noStudent; s.appendChild(o);
  } else if (keep !== "") s.value = keep;
}
function selectedChild() { return children[Number($("studentSelect").value)] || null; }
function showTeacher() {
  const c = selectedChild(); const teach = teacherFor(c);
  $("teacherInfo").textContent = c && teach
    ? teach.avatar + " " + teach.label + " " + t().assignedFor + " " + c.name
    : c ? t().chooseTeacherRequired : t().teacherRule;
  $("teacherGenderChange").value = teach ? teach.gender : "";
  $("teacherGenderChange").disabled = !c;
}
$("addChild").addEventListener("click", () => {
  const subjects = [...document.querySelectorAll(".subject:checked")].map(x => x.value);
  const child = { parent: $("parentName").value.trim(), name: $("childName").value.trim(),
    className: $("className").value.trim(), gender: $("childGender").value,
    teacherGender: $("teacherGender").value, parent96Account: $("parent96Account").value.trim(), subjects, history: [], evaluations: [], parentTests: [], createdAt: new Date().toISOString(), accountPhrase: makePhrase($("parentName").value.trim() + "|" + $("childName").value.trim() + "|" + $("className").value.trim()) };
  if (!child.parent || !child.name || !child.className || !subjects.length) {
    $("setupMsg").textContent = t().required; return;
  }
  if (child.teacherGender !== "male" && child.teacherGender !== "female") {
    $("setupMsg").textContent = t().chooseTeacherRequired; return;
  }
  children.push(child); save(); showTeacher();
  $("setupMsg").textContent = t().saved;
});
function safe(text) { return !blocked.some(w => String(text).toLowerCase().includes(w)); }
function pickVoice(gender, language) {
  if (!("speechSynthesis" in window)) return null;
  const vs = speechSynthesis.getVoices().filter(v =>
    v.lang && v.lang.toLowerCase().startsWith(language.slice(0, 2)));
  const hints = gender === "female"
    ? ["female", "woman", "zira", "samantha", "aria", "jenny"]
    : ["male", "man", "david", "daniel", "alex", "guy"];
  return vs.find(v => hints.some(h => v.name.toLowerCase().includes(h))) || vs[0] || null;
}
function speak(text) {
  if (!safe(text)) { $("answer").textContent = t().blockedMsg; return; }
  $("voiceNote").textContent = "";
  const teach = teacherFor(selectedChild()) || { gender: "", pitch: 1 };
  // Android WebView bridge (phone TTS). It reports honestly via note if
  // the language voice is missing; English is never spoken as Urdu/Punjabi.
  if (window.AndroidTTS && window.AndroidTTS.speak) {
    if (window.AndroidTTS.speak(text, lang(), teach.pitch) === "missing") {
      $("voiceNote").textContent = t().voiceMissing;
    }
    return;
  }
  if (!("speechSynthesis" in window)) { $("voiceNote").textContent = t().voiceMissing; return; }
  const trySpeak = () => {
    const v = pickVoice(teach.gender, lang());
    if (!v && !lang().startsWith("en")) { $("voiceNote").textContent = t().voiceMissing; return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang(); u.pitch = teach.pitch; if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  };
  if (speechSynthesis.getVoices().length) trySpeak();
  else { speechSynthesis.onvoiceschanged = trySpeak; setTimeout(trySpeak, 600); }
}
function lessonFor(question) {
  const q = String(question || "").toLowerCase();
  return LESSONS.find(l => l.keys.some(k => q.includes(k.toLowerCase()))) || null;
}
$("speakBtn").addEventListener("click", () =>
  speak($("question").value.trim() || t().whatLearn));
$("answerBtn").addEventListener("click", () => {
  const q = $("question").value.trim();
  if (!safe(q)) { $("answer").textContent = t().blockedMsg; return; }
  const lesson = lessonFor(q);
  const code = lang().startsWith("ur") ? "ur" : lang().startsWith("pa") ? "pa" : "en";
  const msg = lesson
    ? lesson[code] + " " + t().checkQ + " " + lesson.check
    : t().whatLearn;
  $("answer").textContent = (lesson ? "[" + lesson.label + "] " : "") + msg;
  const sc = selectedChild();
  if (lesson && sc) { if (!Array.isArray(sc.history)) sc.history = [];
    sc.history.push({ date: new Date().toISOString(), topic: lesson.label, subject: lesson.label.split("/")[1] ? lesson.label.split("/")[1].trim() : "" }); save(); }
  drawBoard(lesson ? lesson.label : "AI Teacher 96");
  speak(msg);
});
$("listenBtn").addEventListener("click", () => {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("answer").textContent = t().listenMissing; return; }
  const r = new R(); r.lang = lang();
  r.onresult = e => { $("question").value = e.results[0][0].transcript; };
  r.start();
});
const board = $("board"), ctx = board.getContext("2d");
ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.strokeStyle = "#0b4f9c";
let drawing = false;
function drawBoard(text) {
  ctx.clearRect(0, 0, board.width, board.height);
  ctx.fillStyle = "#0b4f9c"; ctx.font = "bold 34px system-ui";
  ctx.fillText(text, 24, 60);
}
function pos(e) {
  const r = board.getBoundingClientRect();
  return { x: (e.clientX - r.left) * board.width / r.width,
           y: (e.clientY - r.top) * board.height / r.height };
}
board.addEventListener("pointerdown", e => {
  drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
});
board.addEventListener("pointermove", e => {
  if (!drawing) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke();
});
board.addEventListener("pointerup", () => drawing = false);
$("clearBoard").addEventListener("click", () =>
  ctx.clearRect(0, 0, board.width, board.height));
$("scanInput").addEventListener("change", e => {
  const file = e.target.files[0]; if (!file) return;
  const url = URL.createObjectURL(file); const img = new Image();
  img.onload = () => {
    // Lightweight compressed WebP (Sultan, 2026-12-20): max 1600px edge,
    // quality steps until <=300KB, readable zoom. Original never stored.
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const qualities = [0.82, 0.7, 0.58, 0.45]; let qi = 0;
    const finish = blob => {
      if (!blob) { $("scanMsg").textContent = t().scanFail; return; }
      const reader = new FileReader();
      reader.onload = () => {
        const record = { format: "webp", bytes: blob.size, webp: reader.result,
          extractedText: $("scanText").value, className: $("scanClass").value,
          subject: $("scanSubject").value, chapter: $("scanChapter").value,
          page: $("scanPage").value, originalStored: false };
        try { localStorage.setItem("aiteacher96-last-scan", JSON.stringify(record)); } catch (err) {}
        $("webpPreview").innerHTML = "";
        const preview = document.createElement("img");
        preview.src = reader.result; preview.alt = "Scanned page WebP";
        preview.title = Math.round(blob.size / 1024) + " KB WebP";
        preview.addEventListener("click", () => preview.classList.toggle("zoom"));
        $("webpPreview").appendChild(preview);
        $("scanMsg").textContent = t().webpDone + " (" + Math.round(blob.size / 1024) + " KB)";
        URL.revokeObjectURL(url); e.target.value = "";
      };
      reader.readAsDataURL(blob);
    };
    const attempt = () => c.toBlob(blob => {
      if (blob && blob.size > 300000 && qi < qualities.length - 1) { qi++; attempt(); }
      else finish(blob);
    }, "image/webp", qualities[qi]);
    attempt();
  };
  img.onerror = () => { $("scanMsg").textContent = t().scanFail; URL.revokeObjectURL(url); };
  img.src = url;
});
$("studentSelect").addEventListener("change", showTeacher);
// Child gender never sets the teacher: no default (Sultan, 2026-12-20).
// The parent explicitly chooses male or female teacher per child.
$("teacherGender").addEventListener("change", () => {
  $("teacherInfo").textContent = $("teacherGender").value === "female"
    ? "👩‍🏫 " + t().willAssignFemale : "👨‍🏫 " + t().willAssignMale;
});
$("teacherGenderChange").addEventListener("change", () => {
  const c = selectedChild(); if (!c) return;
  if ($("teacherGenderChange").value !== "male" && $("teacherGenderChange").value !== "female") return;
  c.teacherGender = $("teacherGenderChange").value;
  save(); showTeacher();
  $("setupMsg").textContent = t().teacherChanged;
});

// Weekly recap per child, parent weekly test gate, 2-week evaluation.
// All records stay local. 96 verification is an honest placeholder:
// real MSR 4096 wiring is pending and no pass is ever faked.
const QUIZ = [
  { q: "7 + 5 = ?", options: ["10", "12", "13"], answer: 1 },
  { q: "In 1/2, the bottom number means?", options: ["Equal parts", "Nothing", "Only colour"], answer: 0 },
  { q: "Plants make food using?", options: ["Sunlight and water", "Only night", "Plastic"], answer: 0 }
];
let quizMode = null;
const PHRASE_WORDS = ["sun","moon","book","star","river","garden","light","friend","school","hope","peace","brave"];
function makePhrase(seed) {
  let n = 0; const str = String(seed || "ai-teacher-96");
  for (let i = 0; i < str.length; i++) n = (n * 31 + str.charCodeAt(i)) >>> 0;
  const words = [];
  for (let j = 0; j < 4; j++) { n = (n * 1103515245 + 12345) >>> 0; words.push(PHRASE_WORDS[n % PHRASE_WORDS.length]); }
  return words.join("-") + "-" + (100 + (n % 900));
}
const PHRASE_BY_LANG = {
  en: PHRASE_WORDS,
  ur: ["سورج","چاند","کتاب","ستارہ","دریا","باغ","روشنی","دوست","اسکول","امید","امن","بہادر"],
  pa: ["سورج","چن","کتاب","تارا","دریا","باغ","چانن","بیلی","اسکول","آس","امن","بہادر"]
};
function phraseInLang(c, code) {
  const words = PHRASE_BY_LANG[code] || PHRASE_BY_LANG.en;
  const seed = c.parent + "|" + c.name + "|" + c.className + "|" + code;
  let n = 0; for (let i = 0; i < seed.length; i++) n = (n * 31 + seed.charCodeAt(i)) >>> 0;
  const out = [];
  for (let j = 0; j < 4; j++) { n = (n * 1103515245 + 12345) >>> 0; out.push(words[n % words.length]); }
  return out.join("-") + "-" + (100 + (n % 900));
}
function ensurePhrase(c) {
  if (c && !c.accountPhrase) { c.accountPhrase = makePhrase(c.parent + "|" + c.name + "|" + c.className); save(); }
  return c ? c.accountPhrase : "";
}
function showPhrase() {
  const c = selectedChild();
  $("accountPhraseBox").textContent = c ? t().accountPhrase + ": " + ensurePhrase(c) : "";
  $("phraseAllBox").textContent = c
    ? "English: " + phraseInLang(c, "en") + " | اردو: " + phraseInLang(c, "ur") + " | پنجابی: " + phraseInLang(c, "pa") : "";
}
function recapFor(c) {
  const now = Date.now();
  const week = (Array.isArray(c.history) ? c.history : []).filter(h => {
    const t = new Date(h.date).getTime(); return !isNaN(t) && t <= now && t > now - 7 * 86400000; });
  const topics = [...new Set(week.map(h => h.topic).filter(Boolean))];
  const covered = new Set(week.map(h => h.subject).filter(Boolean));
  const weak = (c.subjects || []).filter(x => !covered.has(x));
  return { lessons: week.length, topics, weak, next: weak[0] || (topics[0] ? "Revise: " + topics[0] : "-") };
}
function nextEvalDue(c) {
  let base = null;
  (Array.isArray(c.evaluations) ? c.evaluations : []).forEach(e => {
    const t = new Date(e.date).getTime(); if (!isNaN(t) && (!base || t > base)) base = t; });
  if (!base) { const t = new Date(c.createdAt).getTime(); base = isNaN(t) ? Date.now() : t; }
  return new Date(base + 14 * 86400000).toISOString().slice(0, 10);
}
function showRecap() { showPhrase();
  const c = selectedChild();
  if (!c) { $("testMsg").textContent = t().pickStudentFirst; return; }
  const r = recapFor(c);
  $("recapBox").innerHTML = "";
  const lines = [c.name + " — " + c.className,
    t().lessonsWeek + ": " + r.lessons,
    t().topicsLearned + ": " + (r.topics.join(", ") || t().noRecap),
    t().weakAreas + ": " + (r.weak.join(", ") || "-"),
    t().nextStep + ": " + r.next,
    t().evalDue + ": " + nextEvalDue(c)];
  lines.forEach(line => { const p = document.createElement("p"); p.textContent = line; $("recapBox").appendChild(p); });
}
function startQuiz(mode) {
  const c = selectedChild();
  if (!c) { $("testMsg").textContent = t().pickStudentFirst; return; }
  if (!c.parent96Account) { $("testMsg").textContent = t().no96Account; return; }
  quizMode = mode; $("quizBox").innerHTML = "";
  QUIZ.forEach((item, qi) => {
    const p = document.createElement("p"); p.textContent = (qi + 1) + ". " + item.q; $("quizBox").appendChild(p);
    item.options.forEach((opt, oi) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio"; input.name = "quiz" + qi; input.value = oi;
      label.appendChild(input); label.appendChild(document.createTextNode(" " + opt));
      $("quizBox").appendChild(label);
    });
  });
  const btn = document.createElement("button"); btn.type = "button"; btn.textContent = t().submitTest;
  btn.addEventListener("click", submitQuiz); $("quizBox").appendChild(btn);
}
function submitQuiz() {
  const c = selectedChild(); if (!c || !quizMode) return;
  let score = 0;
  QUIZ.forEach((item, qi) => {
    const picked = document.querySelector('input[name="quiz' + qi + '"]:checked');
    if (picked && Number(picked.value) === item.answer) score++;
  });
  const total = QUIZ.length, passed = score >= Math.ceil(total * 0.6);
  if (quizMode === "parent") {
    if (!Array.isArray(c.parentTests)) c.parentTests = [];
    c.parentTests.push({ date: new Date().toISOString(), score, total, testPassed: passed, verified96: false, status: passed ? "96-verification-pending" : "test-failed" });
    save();
    $("testMsg").textContent = t().testScore + ": " + score + "/" + total + ". " + (passed ? t().parentPassPending : t().testFailed);
  } else {
    if (!Array.isArray(c.evaluations)) c.evaluations = [];
    c.evaluations.push({ date: new Date().toISOString(), score, total, parentSupervised96: false, status: "96-verification-pending" }); save(); showRecap();
    $("testMsg").textContent = t().testScore + ": " + score + "/" + total + ". " + t().evalSaved + " " + t().evalDue + ": " + nextEvalDue(c);
  }
  quizMode = null; $("quizBox").innerHTML = "";
}
$("recapBtn").addEventListener("click", showRecap);
$("parentTestBtn").addEventListener("click", () => startQuiz("parent"));
$("evalBtn").addEventListener("click", () => startQuiz("eval"));
$("verify96Btn").addEventListener("click", () => {
  const c = selectedChild();
  $("testMsg").textContent = (!c || !c.parent96Account) ? t().no96Account : t().verifyPending;
});
$("studentSelect").addEventListener("change", () => { showRecap(); showPhrase(); });
$("phraseBtn").addEventListener("click", () => {
  const c = selectedChild();
  if (!c) { $("testMsg").textContent = t().pickStudentFirst; return; }
  const got = $("phraseInput").value.trim().toLowerCase().replace(/[\s_]+/g, "-");
  $("testMsg").textContent = got === ensurePhrase(c).toLowerCase() ? t().phraseOriginal : t().phraseWrong;
});
$("phraseSpeakBtn").addEventListener("click", () => {
  const c = selectedChild();
  if (!c) { $("testMsg").textContent = t().pickStudentFirst; return; }
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("testMsg").textContent = t().listenMissing; return; }
  const r = new R(); r.lang = "en-US";
  r.onresult = e => {
    const heard = e.results[0][0].transcript;
    $("phraseInput").value = heard;
    const got = heard.trim().toLowerCase().replace(/[\s_]+/g, "-");
    $("testMsg").textContent = t().phraseHeard + ": " + heard + ". " +
      (got === ensurePhrase(c).toLowerCase() ? t().phraseOriginal : t().phraseWrong);
  };
  r.onerror = () => { $("testMsg").textContent = t().listenMissing; };
  r.start();
});
$("enrolVoiceBtn").addEventListener("click", () => {
  const c = selectedChild();
  if (!c) { $("setupMsg").textContent = t().pickStudentFirst; return; }
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("setupMsg").textContent = t().listenMissing; return; }
  const code = lang().startsWith("ur") ? "ur" : lang().startsWith("pa") ? "pa" : "en";
  const r = new R(); r.lang = lang();
  r.onresult = e => {
    const heard = e.results[0][0].transcript;
    const got = heard.trim().toLowerCase().replace(/[\s_]+/g, "-");
    if (got === phraseInLang(c, code).toLowerCase()) {
      c.voiceEnrolled = { language: code, date: new Date().toISOString(), phraseMatched: true, audioStored: false };
      save(); $("setupMsg").textContent = t().voiceEnrolled;
    } else $("setupMsg").textContent = t().phraseHeard + ": " + heard + ". " + t().phraseWrong;
  };
  r.onerror = () => { $("setupMsg").textContent = t().listenMissing; };
  r.start();
});
$("language").addEventListener("change", applyLanguage);
// Restore saved language before first render: refresh must not reset to
// English until the user changes it.
try {
  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang && I18N[savedLang]) $("language").value = savedLang;
} catch (e) {}
applyLanguage();
let installPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); installPrompt = e;
});
window.addEventListener("appinstalled", () => {
  installPrompt = null; $("installMsg").textContent = t().installed;
  $("installApp").hidden = true;
});
if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) {
  $("installApp").hidden = true;
}
$("installApp").addEventListener("click", async () => {
  if (installPrompt) {
    installPrompt.prompt();
    const choice = await installPrompt.userChoice.catch(() => null);
    if (choice && choice.outcome === "accepted") $("installMsg").textContent = t().installed;
    installPrompt = null; return;
  }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  $("installMsg").textContent = ios ? t().installIos : t().installDesktop;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
