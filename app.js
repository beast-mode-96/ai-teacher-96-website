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
    scanMode:"Storage mode", modeTextFirst:"Text first (WebP only for diagrams)", modeTextOnly:"Text only (smallest)", modeWebpAll:"WebP every page (largest)", scanDiagram:"This page has a diagram/picture (keep WebP)", neededChapters:"Scan only needed chapters (e.g. 1,3,5)", planClasses:"Children / different classes", planBooks:"Books per class", planPages:"Pages per book", perClassWord:"per class", textSaved:"Text page saved on this device. No WebP stored, so size stays small.", textNeeded:"Text-first mode needs extracted text for this page, or tick diagram to keep WebP. OCR is not connected yet.", archivePrompt:"Old class / over one year: archive or delete this book to free space.", chapterSkipped:"Chapter not in needed list, page skipped.", scanBookTitle:"Book title", batchPages:"Pages to scan (estimate first)", estimateBtn:"Estimate size before scanning", storageMeter:"Book storage on this phone", deleteBook:"Delete book", pagesWord:"pages", totalWord:"Total library", childWord:"Selected child", limitWord:"limit", storageWarn:"Warning: storage is near the limit. Delete an old book before scanning more.", storageBlocked:"Storage limit reached. This page was not saved. Delete an old book first.", duplicatePage:"This page is already saved. Siblings share the same copy, so 0 KB was added.", labelsRequired:"Write class, subject and page first, so duplicate pages can be stopped.", estimateText:"Estimate", perPageWord:"per page", maxWord:"maximum", remainingWord:"remaining", noBooks:"No scanned books yet.", bookDeleted:"Book deleted. Space freed", sharedNote:"Parents can scan books one by one. Data stays on this phone. Same class/subject/book/chapter/page is stored once for all siblings.", pageTooBig:"Page could not be compressed under 300 KB, so it was not saved.", scanHelp:"Scan help: poor camera or cannot scan?", scanHelpNote:"Use the guide box camera, gallery photo, or read the page aloud / type it. Poor photos are cleaned before WebP.", guideCamera:"Guide camera", hearGuide:"Hear scan help", galleryPhoto:"Gallery photo", readAloud:"Read page aloud", typeText:"Type page text", schoolLibrary:"School library", schoolLibraryNote:"School library: school gives books once, no home scanning. Needs Master Admin approved school books; not connected yet.", autoCapture:"Auto capture when page is steady", capturePage:"Capture page", stopCamera:"Stop camera", enhanceNote:"Clean poor photo automatically (brightness, contrast, sharpen)", cameraReady:"Keep the whole page inside the orange box, in good light. Hold still.", cameraFail:"Camera could not open in this browser. Use gallery photo, read aloud, or type the page.", captured:"Page captured. Cleaning and saving as WebP.", guideSpoken:"Put the page flat in good light. Keep the whole page inside the box. Hold the phone still. The photo is taken when the page is steady, or press Capture page. If scanning is hard, use gallery photo, or read the page aloud.", readAloudDone:"Heard and written in page text. Check it, then it saves as text.", schoolLibraryPending:"School library is not connected yet. It needs Master Admin approved school books, then no home scanning will be needed.", 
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
    value10: "No money from anyone: free for parents, students and schools. No fees, no ads.",
    freeNote: "Free for parents, students and schools. No fees, no ads, no paid API or server cost passed to users. Free tiers only; warning before any free limit.",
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
    willAssignMale: "Male teacher will be assigned.", willAssignFemale: "Female teacher will be assigned.", teacherTalking: "Teacher is speaking", teacherSilent: "Teacher is silent", talkingFaceNote: "Animated teacher face: mouth moves with the voice, stops when silent. No heavy video.",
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
    scanMode:"محفوظ کرنے کا طریقہ", modeTextFirst:"پہلے متن (WebP صرف خاکوں کے لیے)", modeTextOnly:"صرف متن (سب سے چھوٹا)", modeWebpAll:"ہر صفحہ WebP (سب سے بڑا)", scanDiagram:"اس صفحے پر خاکہ/تصویر ہے (WebP رکھیں)", neededChapters:"صرف ضروری ابواب اسکین کریں (مثلاً 1,3,5)", planClasses:"بچے / مختلف جماعتیں", planBooks:"فی جماعت کتابیں", planPages:"فی کتاب صفحات", perClassWord:"فی جماعت", textSaved:"متن والا صفحہ اسی آلے پر محفوظ ہو گیا۔ WebP محفوظ نہیں ہوا، سائز چھوٹا رہا۔", textNeeded:"متن والے طریقے کے لیے اس صفحے کا متن لکھیں، یا خاکہ منتخب کر کے WebP رکھیں۔ OCR ابھی منسلک نہیں ہے۔", archivePrompt:"پرانی جماعت / ایک سال سے زیادہ: جگہ خالی کرنے کے لیے یہ کتاب محفوظ خانے میں رکھیں یا حذف کریں۔", chapterSkipped:"باب ضروری فہرست میں نہیں ہے، صفحہ چھوڑ دیا گیا۔", scanBookTitle:"کتاب کا نام", batchPages:"اسکین کرنے والے صفحات (پہلے اندازہ)", estimateBtn:"اسکین سے پہلے سائز کا اندازہ", storageMeter:"اس فون میں کتابوں کی جگہ", deleteBook:"کتاب حذف کریں", pagesWord:"صفحات", totalWord:"کل لائبریری", childWord:"منتخب بچہ", limitWord:"حد", storageWarn:"انتباہ: جگہ حد کے قریب ہے۔ مزید اسکین سے پہلے پرانی کتاب حذف کریں۔", storageBlocked:"جگہ کی حد پوری ہو گئی۔ یہ صفحہ محفوظ نہیں ہوا۔ پہلے پرانی کتاب حذف کریں۔", duplicatePage:"یہ صفحہ پہلے سے محفوظ ہے۔ بہن بھائی ایک ہی نقل استعمال کریں گے، 0 KB شامل ہوا۔", labelsRequired:"پہلے کلاس، مضمون اور صفحہ لکھیں تاکہ دہرایا صفحہ روکا جا سکے۔", estimateText:"اندازہ", perPageWord:"فی صفحہ", maxWord:"زیادہ سے زیادہ", remainingWord:"باقی جگہ", noBooks:"ابھی کوئی اسکین شدہ کتاب نہیں ہے۔", bookDeleted:"کتاب حذف ہو گئی۔ جگہ خالی ہوئی", sharedNote:"والدین ایک ایک کر کے کتابیں اسکین کر سکتے ہیں۔ ڈیٹا اسی فون میں رہتا ہے۔ ایک جیسی کلاس/مضمون/کتاب/باب/صفحہ سب بہن بھائیوں کے لیے ایک ہی بار محفوظ ہوتا ہے۔", pageTooBig:"صفحہ 300 KB سے کم نہیں ہو سکا، اس لیے محفوظ نہیں ہوا۔", scanHelp:"اسکین مدد: کیمرہ خراب ہے یا اسکین نہیں آتا؟", scanHelpNote:"رہنما خانے والا کیمرہ، گیلری تصویر، یا صفحہ پڑھ کر سنائیں / لکھیں۔ خراب تصویر WebP سے پہلے صاف ہو جاتی ہے۔", guideCamera:"رہنما کیمرہ", hearGuide:"اسکین مدد سنیں", galleryPhoto:"گیلری تصویر", readAloud:"صفحہ پڑھ کر سنائیں", typeText:"صفحے کا متن لکھیں", schoolLibrary:"اسکول لائبریری", schoolLibraryNote:"اسکول لائبریری: اسکول ایک بار کتابیں دے دے، گھر اسکین نہیں کرنا پڑے گا۔ ماسٹر ایڈمن منظور شدہ اسکول کتابیں چاہئیں؛ ابھی منسلک نہیں ہے۔", autoCapture:"صفحہ ساکن ہو تو خود تصویر لیں", capturePage:"تصویر لیں", stopCamera:"کیمرہ بند کریں", enhanceNote:"خراب تصویر خود صاف کریں (روشنی، واضح پن، تیزی)", cameraReady:"پورا صفحہ نارنجی خانے کے اندر اچھی روشنی میں رکھیں۔ ساکن رکھیں۔", cameraFail:"اس براؤزر میں کیمرہ نہیں کھل سکا۔ گیلری تصویر استعمال کریں، صفحہ پڑھ کر سنائیں، یا لکھیں۔", captured:"صفحے کی تصویر لے لی گئی۔ صاف کر کے WebP محفوظ ہو رہا ہے۔", guideSpoken:"صفحہ اچھی روشنی میں سیدھا رکھیں۔ پورا صفحہ خانے کے اندر رکھیں۔ فون ساکن رکھیں۔ صفحہ ساکن ہو تو تصویر خود لی جائے گی، یا تصویر لیں دبائیں۔ اسکین مشکل ہو تو گیلری تصویر استعمال کریں، یا صفحہ پڑھ کر سنائیں۔", readAloudDone:"سن کر صفحے کے متن میں لکھ دیا گیا ہے۔ جانچ لیں، پھر متن محفوظ ہوگا۔", schoolLibraryPending:"اسکول لائبریری ابھی منسلک نہیں ہے۔ ماسٹر ایڈمن منظور شدہ اسکول کتابیں چاہئیں، پھر گھر اسکین نہیں کرنا پڑے گا۔", 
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
    value10: "کسی کا کوئی پیسہ نہیں لگے گا: والدین، طالب علموں اور اسکولوں کے لیے مفت۔ کوئی فیس نہیں، کوئی اشتہار نہیں۔",
    freeNote: "والدین، طالب علموں اور اسکولوں کے لیے مفت۔ کوئی فیس نہیں، کوئی اشتہار نہیں، کوئی ادا شدہ API یا سرور خرچ صارفین پر نہیں ڈالا جائے گا۔ صرف مفت حدیں؛ کسی مفت حد سے پہلے انتباہ دیا جائے گا۔",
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
    willAssignMale: "مرد استاد مقرر ہوگا۔", willAssignFemale: "خاتون استاد مقرر ہوگی۔", teacherTalking: "استاد بول رہے ہیں", teacherSilent: "استاد خاموش ہیں", talkingFaceNote: "متحرک استاد کا چہرہ: آواز کے ساتھ منہ ہلتا ہے، خاموشی پر رک جاتا ہے۔ بھاری ویڈیو نہیں ہے۔",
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
    scanMode:"محفوظ کرن دا طریقہ", modeTextFirst:"پہلاں متن (WebP صرف خاکیاں لئی)", modeTextOnly:"صرف متن (سب توں چھوٹا)", modeWebpAll:"ہر صفحہ WebP (سب توں وڈا)", scanDiagram:"ایس صفحے تے خاکہ/تصویر اے (WebP رکھو)", neededChapters:"صرف ضروری باب اسکین کرو (مثلاً 1,3,5)", planClasses:"بچے / وکھریاں جماعتاں", planBooks:"فی جماعت کتاباں", planPages:"فی کتاب صفحے", perClassWord:"فی جماعت", textSaved:"متن والا صفحہ ایسے آلے تے محفوظ ہو گیا۔ WebP محفوظ نئیں ہویا، سائز چھوٹا رہیا۔", textNeeded:"متن والے طریقے لئی ایس صفحے دا متن لکھو، یا خاکہ چن کے WebP رکھو۔ OCR ہالے منسلک نئیں اے۔", archivePrompt:"پرانی جماعت / اک سال توں ودھ: تھاں خالی کرن لئی ایہہ کتاب محفوظ خانے وچ رکھو یا حذف کرو۔", chapterSkipped:"باب ضروری فہرست وچ نئیں اے، صفحہ چھڈ دتا گیا۔", scanBookTitle:"کتاب دا ناں", batchPages:"اسکین کرن والے صفحے (پہلاں اندازہ)", estimateBtn:"اسکین توں پہلاں سائز دا اندازہ", storageMeter:"ایس فون وچ کتاباں دی تھاں", deleteBook:"کتاب حذف کرو", pagesWord:"صفحے", totalWord:"کل لائبریری", childWord:"چنیا بچہ", limitWord:"حد", storageWarn:"خبردار: تھاں حد دے نیڑے اے۔ ہور اسکین توں پہلاں پرانی کتاب حذف کرو۔", storageBlocked:"تھاں دی حد پوری ہو گئی۔ ایہہ صفحہ محفوظ نئیں ہویا۔ پہلاں پرانی کتاب حذف کرو۔", duplicatePage:"ایہہ صفحہ پہلاں توں محفوظ اے۔ بھین بھرا اک ہی نقل ورتن گے، 0 KB شامل ہویا۔", labelsRequired:"پہلاں کلاس، مضمون تے صفحہ لکھو تاں کہ دہرایا صفحہ روکیا جا سکے۔", estimateText:"اندازہ", perPageWord:"فی صفحہ", maxWord:"ودھ توں ودھ", remainingWord:"باقی تھاں", noBooks:"ہالے کوئی اسکین شدہ کتاب نئیں اے۔", bookDeleted:"کتاب حذف ہو گئی۔ تھاں خالی ہوئی", sharedNote:"ماں پیو اک اک کر کے کتاباں اسکین کر سکدے نیں۔ ڈیٹا ایسے فون وچ رہندا اے۔ اک جئی کلاس/مضمون/کتاب/باب/صفحہ سارے بھین بھراواں لئی اک ہی وار محفوظ ہوندا اے۔", pageTooBig:"صفحہ 300 KB توں گھٹ نئیں ہو سکیا، اس لئی محفوظ نئیں ہویا۔", scanHelp:"اسکین مدد: کیمرہ خراب اے یا اسکین نئیں آندا؟", scanHelpNote:"رہنما خانے والا کیمرہ، گیلری تصویر، یا صفحہ پڑھ کے سناؤ / لکھو۔ خراب تصویر WebP توں پہلاں صاف ہو جاندی اے۔", guideCamera:"رہنما کیمرہ", hearGuide:"اسکین مدد سنو", galleryPhoto:"گیلری تصویر", readAloud:"صفحہ پڑھ کے سناؤ", typeText:"صفحے دا متن لکھو", schoolLibrary:"اسکول لائبریری", schoolLibraryNote:"اسکول لائبریری: اسکول اک وار کتاباں دے دیوے، گھر اسکین نئیں کرنا پئے گا۔ ماسٹر ایڈمن منظور شدہ اسکول کتاباں چاہیدیاں نیں؛ ہالے منسلک نئیں اے۔", autoCapture:"صفحہ ساکن ہووے تے آپ تصویر لئو", capturePage:"تصویر لئو", stopCamera:"کیمرہ بند کرو", enhanceNote:"خراب تصویر آپ صاف کرو (چانن، واضح پن، تیزی)", cameraReady:"پورا صفحہ نارنجی خانے دے اندر چنگی روشنی وچ رکھو۔ ساکن رکھو۔", cameraFail:"ایس براؤزر وچ کیمرہ نئیں کھل سکیا۔ گیلری تصویر ورتو، صفحہ پڑھ کے سناؤ، یا لکھو۔", captured:"صفحے دی تصویر لے لئی گئی اے۔ صاف کر کے WebP محفوظ ہو رہیا اے۔", guideSpoken:"صفحہ چنگی روشنی وچ سیدھا رکھو۔ پورا صفحہ خانے دے اندر رکھو۔ فون ساکن رکھو۔ صفحہ ساکن ہووے تے تصویر آپ لئی جائے گی، یا تصویر لئو دباؤ۔ اسکین مشکل ہووے تے گیلری تصویر ورتو، یا صفحہ پڑھ کے سناؤ۔", readAloudDone:"سن کے صفحے دے متن وچ لکھ دتا گیا اے۔ جانچ لئو، فیر متن محفوظ ہووے گا۔", schoolLibraryPending:"اسکول لائبریری ہالے منسلک نئیں اے۔ ماسٹر ایڈمن منظور شدہ اسکول کتاباں چاہیدیاں نیں، فیر گھر اسکین نئیں کرنا پئے گا۔", 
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
    value10: "کسے دا کوئی پیسہ نئیں لگے گا: ماں پیو، طالب علماں تے اسکولاں لئی مفت۔ کوئی فیس نئیں، کوئی اشتہار نئیں۔",
    freeNote: "ماں پیو، طالب علماں تے اسکولاں لئی مفت۔ کوئی فیس نئیں، کوئی اشتہار نئیں، کوئی ادا شدہ API یا سرور خرچ صارفین تے نئیں پایا جائے گا۔ صرف مفت حداں؛ کسے مفت حد توں پہلاں خبردار کیتا جائے گا۔",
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
    willAssignMale: "مرد استاد مقرر ہووے گا۔", willAssignFemale: "خاتون استاد مقرر ہووے گی۔", teacherTalking: "استاد بول رہے نیں", teacherSilent: "استاد خاموش نیں", talkingFaceNote: "متحرک استاد دا چہرہ: آواز نال منہ ہلدا اے، خاموشی تے رک جاندا اے۔ بھاری ویڈیو نئیں اے۔",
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
  renderStudents(); showTeacher(); if (typeof renderStorage === "function") { renderStorage(); showEstimate(); }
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
  const face = $("teacherFace");
  if (face) {
    face.dataset.gender = teach ? teach.gender : "";
    $("teacherFaceLabel").textContent = teach ? teach.label : t().chooseTeacher;
    if (!face.classList.contains("talking")) $("teacherTalkState").textContent = t().teacherSilent;
  }
}
let talkTimer = null;
function setTalking(on) {
  const face = $("teacherFace"); if (!face) return;
  face.classList.toggle("talking", !!on);
  $("teacherTalkState").textContent = on ? t().teacherTalking : t().teacherSilent;
}
function talkForEstimatedTime(text) {
  // Android bridge has no end callback: estimate from text length so the
  // mouth moves with the voice and stops when speech should be finished.
  clearTimeout(talkTimer); setTalking(true);
  const ms = Math.min(30000, Math.max(1200, String(text || "").length * 75));
  talkTimer = setTimeout(() => setTalking(false), ms);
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
      $("voiceNote").textContent = t().voiceMissing; setTalking(false);
    } else talkForEstimatedTime(text);
    return;
  }
  if (!("speechSynthesis" in window)) { $("voiceNote").textContent = t().voiceMissing; setTalking(false); return; }
  const trySpeak = () => {
    const v = pickVoice(teach.gender, lang());
    if (!v && !lang().startsWith("en")) { $("voiceNote").textContent = t().voiceMissing; setTalking(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang(); u.pitch = teach.pitch; if (v) u.voice = v;
    // Mouth moves while the teacher speaks, stops when silent.
    u.onstart = () => { clearTimeout(talkTimer); setTalking(true); };
    u.onend = () => setTalking(false);
    u.onerror = () => setTalking(false);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    talkForEstimatedTime(text); // safety stop if end event never fires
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
// Book storage guard (Sultan, 2026-12-20): parents scan books one by
// one, data stays on this phone, size is guarded so five children in
// one home never grow into tens of GB. Page <=300KB, book <=75MB,
// child <=400MB, whole library <=1GB, warning at 80%. Duplicate page
// (same class/subject/book/chapter/page) is stored once and shared by
// siblings. Pages live in IndexedDB (localStorage is far too small).
const STORAGE_LIMITS = { pageMaxBytes: 300000, bookMaxBytes: 75000000,
  childMaxBytes: 400000000, totalMaxBytes: 1000000000, warnRatio: 0.8,
  typicalPageBytes: 150000 };
let bookPages = [];
function normPart(v) { return String(v || "").trim().toLowerCase().replace(/\s+/g, " "); }
function bookKeyOf(m) { return [normPart(m.className), normPart(m.subject),
  normPart(m.bookTitle || m.subject)].join("|"); }
function pageKeyOf(m) { return bookKeyOf(m) + "|" + normPart(m.chapter) + "|" + normPart(m.page); }
function formatBytes(n) { n = Math.max(0, Number(n) || 0);
  if (n < 1000) return n + " B";
  if (n < 1000000) return Math.round(n / 1000) + " KB";
  if (n < 1000000000) return (n / 1000000).toFixed(1) + " MB";
  return (n / 1000000000).toFixed(2) + " GB"; }
function storageUsage(pages) {
  const u = { totalBytes: 0, pageCount: pages.length, books: {}, children: {} };
  pages.forEach(pg => { const b = Number(pg.bytes) || 0, bk = pg.bookKey || bookKeyOf(pg);
    u.totalBytes += b;
    if (!u.books[bk]) u.books[bk] = { bookKey: bk, bytes: 0, pages: 0,
      className: pg.className || "", subject: pg.subject || "", bookTitle: pg.bookTitle || "" };
    u.books[bk].bytes += b; u.books[bk].pages += 1;
    (pg.childIds || []).forEach(id => {
      if (!u.children[id]) u.children[id] = { childId: id, bytes: 0, pages: 0 };
      u.children[id].bytes += b; u.children[id].pages += 1; });
  }); return u;
}
function estimateBatch(count, pages) {
  const u = storageUsage(pages);
  const avg = u.pageCount ? Math.round(u.totalBytes / u.pageCount) : STORAGE_LIMITS.typicalPageBytes;
  const perPage = Math.min(STORAGE_LIMITS.pageMaxBytes, Math.max(1, avg));
  const est = count * perPage;
  return { pages: count, perPageBytes: perPage, estimateBytes: est,
    maxBytes: count * STORAGE_LIMITS.pageMaxBytes,
    remainingBytes: Math.max(0, STORAGE_LIMITS.totalMaxBytes - u.totalBytes),
    fitsTotal: u.totalBytes + est <= STORAGE_LIMITS.totalMaxBytes,
    warning: u.totalBytes + est >= STORAGE_LIMITS.totalMaxBytes * STORAGE_LIMITS.warnRatio };
}

function estimateHousehold() {
  const classes = Math.max(1, Math.floor(Number($("planClasses").value) || 5));
  const books = Math.max(1, Math.floor(Number($("planBooks").value) || 6));
  const pages = Math.max(1, Math.floor(Number($("planPages").value) || 200));
  const mode = $("scanMode").value;
  const perPage = mode === "webp-every-page" ? STORAGE_LIMITS.typicalPageBytes
    : mode === "text-only" ? 4000 : Math.round(4000 + 0.2 * STORAGE_LIMITS.typicalPageBytes);
  const perClass = books * pages * perPage, total = classes * perClass;
  return { classes, books, pages, mode, perPage, perClass, total,
    totalPages: classes * books * pages,
    warning: total >= STORAGE_LIMITS.totalMaxBytes * STORAGE_LIMITS.warnRatio };
}
function archiveCandidates() {
  const current = new Set(children.map(c => normPart(c.className)));
  const u = storageUsage(bookPages), out = [];
  Object.values(u.books).forEach(book => {
    const pages = bookPages.filter(pg => (pg.bookKey || bookKeyOf(pg)) === book.bookKey);
    const oldest = Math.min(...pages.map(pg => new Date(pg.savedAt).getTime()).filter(t => !isNaN(t)), Date.now());
    if ((current.size && !current.has(normPart(book.className))) || Date.now() - oldest > 365 * 86400000)
      out.push(book.bookKey);
  });
  return out;
}
function guardAdd(pages, cand) {
  const bytes = Number(cand.bytes) || 0, key = cand.key || pageKeyOf(cand), bk = cand.bookKey || bookKeyOf(cand);
  if (!normPart(cand.className) || !normPart(cand.subject) || !normPart(cand.page))
    return { ok: false, status: "labels-required", addedBytes: 0 };
  if (bytes > STORAGE_LIMITS.pageMaxBytes) return { ok: false, status: "page-over-cap", addedBytes: 0 };
  const existing = pages.find(pg => (pg.key || pageKeyOf(pg)) === key);
  if (existing) return { ok: true, status: "duplicate-shared", duplicate: true, addedBytes: 0, existing };
  const u = storageUsage(pages);
  const bookBytes = u.books[bk] ? u.books[bk].bytes : 0;
  if (bookBytes + bytes > STORAGE_LIMITS.bookMaxBytes) return { ok: false, status: "book-over-cap", addedBytes: 0 };
  for (const id of (cand.childIds || [])) {
    const cb = u.children[id] ? u.children[id].bytes : 0;
    if (cb + bytes > STORAGE_LIMITS.childMaxBytes) return { ok: false, status: "child-over-cap", addedBytes: 0 };
  }
  if (u.totalBytes + bytes > STORAGE_LIMITS.totalMaxBytes) return { ok: false, status: "total-over-cap", addedBytes: 0 };
  const warnings = [];
  if (u.totalBytes + bytes >= STORAGE_LIMITS.totalMaxBytes * STORAGE_LIMITS.warnRatio) warnings.push("total");
  if (bookBytes + bytes >= STORAGE_LIMITS.bookMaxBytes * STORAGE_LIMITS.warnRatio) warnings.push("book");
  (cand.childIds || []).forEach(id => { const cb = u.children[id] ? u.children[id].bytes : 0;
    if (cb + bytes >= STORAGE_LIMITS.childMaxBytes * STORAGE_LIMITS.warnRatio) warnings.push("child"); });
  return { ok: true, status: warnings.length ? "saved-with-warning" : "ok", duplicate: false, addedBytes: bytes, warnings };
}
function childIdOf(c) { return c ? normPart(c.name) + "|" + normPart(c.className) : ""; }
function openBookDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error("no-indexeddb")); return; }
    const req = indexedDB.open("aiTeacher96.books.v1", 1);
    req.onupgradeneeded = () => { const db = req.result;
      if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
      if (!db.objectStoreNames.contains("blobs")) db.createObjectStore("blobs", { keyPath: "key" }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function idbAll(store) {
  return openBookDb().then(db => new Promise((resolve, reject) => {
    const req = db.transaction(store, "readonly").objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  }));
}
function idbPut(store, value) {
  return openBookDb().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).put(value);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  }));
}
function idbDeleteBook(bookKey) {
  const keys = bookPages.filter(pg => (pg.bookKey || bookKeyOf(pg)) === bookKey).map(pg => pg.key);
  return openBookDb().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(["meta", "blobs"], "readwrite");
    keys.forEach(k => { tx.objectStore("meta").delete(k); tx.objectStore("blobs").delete(k); });
    tx.oncomplete = () => resolve(keys.length);
    tx.onerror = () => reject(tx.error);
  }));
}
function renderStorage() {
  const u = storageUsage(bookPages), dict = t(), c = selectedChild();
  const pct = Math.min(100, Math.round(u.totalBytes / STORAGE_LIMITS.totalMaxBytes * 100));
  const childBytes = c && u.children[childIdOf(c)] ? u.children[childIdOf(c)].bytes : 0;
  const box = $("storageMeterBox"); box.innerHTML = "";
  const lines = [
    dict.totalWord + ": " + formatBytes(u.totalBytes) + " / " + formatBytes(STORAGE_LIMITS.totalMaxBytes) +
      " " + dict.limitWord + " (" + pct + "%, " + u.pageCount + " " + dict.pagesWord + ")",
    dict.childWord + (c ? " (" + c.name + ")" : "") + ": " + formatBytes(childBytes) + " / " +
      formatBytes(STORAGE_LIMITS.childMaxBytes) + " " + dict.limitWord,
    dict.remainingWord + ": " + formatBytes(Math.max(0, STORAGE_LIMITS.totalMaxBytes - u.totalBytes))];
  if (u.totalBytes >= STORAGE_LIMITS.totalMaxBytes * STORAGE_LIMITS.warnRatio) lines.push(dict.storageWarn);
  lines.forEach(line => { const p = document.createElement("p"); p.textContent = line; box.appendChild(p); });
  const bar = document.createElement("progress");
  bar.max = STORAGE_LIMITS.totalMaxBytes; bar.value = u.totalBytes; bar.style.width = "100%";
  box.appendChild(bar);
  const list = $("bookList"); list.innerHTML = "";
  const books = Object.values(u.books).sort((a, b) => b.bytes - a.bytes);
  if (!books.length) { const p = document.createElement("p"); p.textContent = dict.noBooks; list.appendChild(p); }
  books.forEach(book => {
    const row = document.createElement("div"); row.className = "row";
    const label = document.createElement("p");
    const archiveNote = archiveCandidates().includes(book.bookKey) ? " " + dict.archivePrompt : "";
    label.textContent = (book.bookTitle || book.subject) + " — " + book.className + " / " + book.subject +
      ": " + book.pages + " " + dict.pagesWord + ", " + formatBytes(book.bytes) + " / " +
      formatBytes(STORAGE_LIMITS.bookMaxBytes) + " " + dict.limitWord + archiveNote;
    const btn = document.createElement("button"); btn.type = "button"; btn.textContent = dict.deleteBook;
    btn.addEventListener("click", async () => {
      if (!window.confirm(dict.deleteBook + ": " + (book.bookTitle || book.subject) + "?")) return;
      try { await idbDeleteBook(book.bookKey); } catch (e) {}
      const freed = book.bytes;
      bookPages = bookPages.filter(pg => (pg.bookKey || bookKeyOf(pg)) !== book.bookKey);
      renderStorage(); showEstimate();
      $("scanMsg").textContent = dict.bookDeleted + ": " + formatBytes(freed);
    });
    row.appendChild(label); row.appendChild(btn); list.appendChild(row);
  });
}
function showEstimate() {
  const count = Math.max(0, Math.floor(Number($("batchPages").value) || 0));
  const e = estimateBatch(count, bookPages), dict = t();
  $("estimateMsg").textContent = dict.estimateText + ": " + e.pages + " " + dict.pagesWord + " × " +
    formatBytes(e.perPageBytes) + " " + dict.perPageWord + " = " + formatBytes(e.estimateBytes) +
    " (" + dict.maxWord + " " + formatBytes(e.maxBytes) + "). " + dict.remainingWord + ": " +
    formatBytes(e.remainingBytes) + "." + (e.warning ? " " + dict.storageWarn : "");
  const plan = estimateHousehold();
  $("planMsg").textContent = plan.classes + " × " + plan.books + " × " + plan.pages + " = " +
    plan.totalPages + " " + dict.pagesWord + " × " + formatBytes(plan.perPage) + " = " +
    formatBytes(plan.total) + " (" + formatBytes(plan.perClass) + " " + dict.perClassWord + ")." +
    (plan.warning ? " " + dict.storageWarn : "");
  return e;
}
$("estimateBtn").addEventListener("click", showEstimate);
$("batchPages").addEventListener("input", showEstimate);
["planClasses","planBooks","planPages","scanMode"].forEach(id => $(id).addEventListener("input", showEstimate));
async function loadBooks() {
  try { bookPages = await idbAll("meta"); } catch (e) { bookPages = []; }
  renderStorage(); showEstimate();
}

// Mild sharpen for blurry/poor cameras. Skipped on very large canvases
// so weak phones do not hang; brightness/contrast already applied.
function sharpenCanvas(ctx, w, h) {
  if (!w || !h || w * h > 2600000) return;
  try {
    const src = ctx.getImageData(0, 0, w, h), out = ctx.createImageData(w, h);
    const d = src.data, o = out.data, k = 0.6;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
        o[i] = d[i]; o[i+1] = d[i+1]; o[i+2] = d[i+2]; o[i+3] = d[i+3]; continue;
      }
      for (let ch = 0; ch < 3; ch++) {
        const v = d[i+ch] * (1 + 4*k) - k * (d[i-4+ch] + d[i+4+ch] + d[i-w*4+ch] + d[i+w*4+ch]);
        o[i+ch] = v < 0 ? 0 : v > 255 ? 255 : v;
      }
      o[i+3] = d[i+3];
    }
    ctx.putImageData(out, 0, 0);
  } catch (e) {}
}
function encodeWebp(img) {
  return new Promise(resolve => {
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    let w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
    const qualities = [0.78, 0.66, 0.55, 0.45, 0.35, 0.28];
    const attempt = (width, height) => {
      const c = document.createElement("canvas"); c.width = width; c.height = height;
      const ctx = c.getContext("2d");
      // Auto enhance poor-camera photos before WebP (Sultan, 2026-12-20).
      if ($("enhanceScan") && $("enhanceScan").checked) {
        try { ctx.filter = "brightness(1.08) contrast(1.18) saturate(1.05)"; } catch (e) {}
      }
      ctx.drawImage(img, 0, 0, width, height);
      try { ctx.filter = "none"; } catch (e) {}
      if ($("enhanceScan") && $("enhanceScan").checked) sharpenCanvas(ctx, width, height);
      let qi = 0;
      const step = () => c.toBlob(blob => {
        if (blob && blob.size > 180000 && qi < qualities.length - 1) { qi++; step(); return; }
        if (blob && blob.size > STORAGE_LIMITS.pageMaxBytes && Math.max(width, height) > 800) {
          attempt(Math.round(width * 0.8), Math.round(height * 0.8)); return;
        }
        resolve(blob && blob.size <= STORAGE_LIMITS.pageMaxBytes ? blob : null);
      }, "image/webp", qualities[qi]);
      step();
    };
    attempt(w, h);
  });
}
function scanMeta(pageValue) {
  const c = selectedChild();
  const meta = { className: $("scanClass").value.trim() || (c ? c.className : ""),
    subject: $("scanSubject").value.trim(), bookTitle: $("scanBookTitle").value.trim(),
    chapter: $("scanChapter").value.trim(), page: String(pageValue),
    extractedText: $("scanText").value, childIds: c ? [childIdOf(c)] : [] };
  meta.bookKey = bookKeyOf(meta); meta.key = pageKeyOf(meta);
  return meta;
}
async function saveScanFile(file, pageValue) {
  const meta = scanMeta(pageValue);
  if (!normPart(meta.className) || !normPart(meta.subject) || !normPart(meta.page))
    return { ok: false, message: t().labelsRequired };
  const needed = $("neededChapters").value.split(/[,,\s]+/).map(x => normPart(x)).filter(Boolean);
  if (needed.length && meta.chapter && !needed.includes(normPart(meta.chapter)))
    return { ok: true, skipped: true, message: t().chapterSkipped };
  const mode = $("scanMode").value;
  const keepWebp = mode === "webp-every-page" || (mode === "text-first" && $("scanDiagram").checked);
  if (!keepWebp) {
    if (!meta.extractedText.trim()) return { ok: false, message: t().textNeeded };
    const dupText = guardAdd(bookPages, { ...meta, bytes: 1 });
    if (dupText.duplicate) {
      const existing = dupText.existing;
      existing.childIds = [...new Set([...(existing.childIds || []), ...meta.childIds])];
      try { await idbPut("meta", existing); } catch (e) {}
      renderStorage(); return { ok: true, duplicate: true, message: t().duplicatePage };
    }
    const textBytes = new Blob([meta.extractedText]).size;
    const record = { ...meta, format: "text", bytes: textBytes, originalStored: false,
      savedAt: new Date().toISOString() };
    const guard = guardAdd(bookPages, record);
    if (!guard.ok) return { ok: false, message: t().storageBlocked + " (" + guard.status + ")" };
    try { await idbPut("meta", record); } catch (e) { return { ok: false, message: t().storageBlocked }; }
    bookPages.push(record); renderStorage(); showEstimate();
    return { ok: true, message: t().textSaved + " (" + formatBytes(textBytes) + ")" };
  }
  const dup = guardAdd(bookPages, { ...meta, bytes: 1 });
  if (dup.duplicate) {
    const existing = dup.existing;
    const before = (existing.childIds || []).length;
    existing.childIds = [...new Set([...(existing.childIds || []), ...meta.childIds])];
    if (existing.childIds.length !== before) { try { await idbPut("meta", existing); } catch (e) {} }
    renderStorage();
    return { ok: true, duplicate: true, message: t().duplicatePage };
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const im = new Image(); im.onload = () => resolve(im); im.onerror = reject; im.src = url;
    });
    const blob = await encodeWebp(img);
    if (!blob) return { ok: false, message: t().pageTooBig };
    const record = { ...meta, format: "webp", bytes: blob.size, originalStored: false,
      savedAt: new Date().toISOString() };
    const guard = guardAdd(bookPages, record);
    if (!guard.ok) return { ok: false, message: t().storageBlocked + " (" + guard.status + ")" };
    try {
      await idbPut("blobs", { key: record.key, blob });
      await idbPut("meta", record);
    } catch (e) { return { ok: false, message: t().storageBlocked }; }
    bookPages.push(record);
    const previewUrl = URL.createObjectURL(blob);
    $("webpPreview").innerHTML = "";
    const preview = document.createElement("img");
    preview.src = previewUrl; preview.alt = "Scanned page WebP";
    preview.title = formatBytes(blob.size) + " WebP";
    preview.addEventListener("click", () => preview.classList.toggle("zoom"));
    $("webpPreview").appendChild(preview);
    renderStorage(); showEstimate();
    return { ok: true, message: t().webpDone + " (" + formatBytes(blob.size) + ")" +
      (guard.warnings && guard.warnings.length ? " " + t().storageWarn : "") };
  } catch (e) {
    return { ok: false, message: t().scanFail };
  } finally { URL.revokeObjectURL(url); }
}
$("scanInput").addEventListener("change", async e => {
  const files = [...e.target.files].sort((a, b) => a.name.localeCompare(b.name));
  if (!files.length) return;
  $("batchPages").value = files.length; showEstimate();
  const startPage = Number($("scanPage").value);
  let saved = 0, duplicates = 0; const messages = [];
  for (let i = 0; i < files.length; i++) {
    const pageValue = Number.isFinite(startPage) && $("scanPage").value !== "" ? startPage + i : $("scanPage").value;
    const result = await saveScanFile(files[i], pageValue);
    if (result.ok && result.duplicate) duplicates++;
    else if (result.ok) saved++;
    if (result.message) messages.push(result.message);
    if (!result.ok) break;
  }
  $("scanMsg").textContent = messages[messages.length - 1] || "";
  if (files.length > 1) $("scanMsg").textContent += " [" + saved + "/" + files.length + ", duplicate " + duplicates + "]";
  e.target.value = "";
});

// Scan help (Sultan, 2026-12-20): guide camera with overlay box and
// steady-page auto capture where the browser allows camera access,
// voice guidance, gallery, read-aloud/type, school library note.
// Honest limits: camera needs browser permission + secure page; OCR
// is not connected, read-aloud/type fills page text; school library
// needs Master Admin approved school books, not connected yet.
let guideStream = null, guideTimer = null, lastFrame = null, steadyCount = 0;
function stopGuideCamera() {
  if (guideTimer) { clearInterval(guideTimer); guideTimer = null; }
  if (guideStream) { guideStream.getTracks().forEach(tr => tr.stop()); guideStream = null; }
  $("guideBox").hidden = true; lastFrame = null; steadyCount = 0;
}
async function captureGuidePage() {
  const v = $("guideVideo");
  if (!v.videoWidth) return;
  const c = document.createElement("canvas");
  c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext("2d").drawImage(v, 0, 0);
  stopGuideCamera();
  $("scanHelpMsg").textContent = t().captured;
  const blob = await new Promise(r => c.toBlob(r, "image/jpeg", 0.92));
  if (!blob) { $("scanHelpMsg").textContent = t().scanFail; return; }
  const file = new File([blob], "guide-page.jpg", { type: "image/jpeg" });
  const result = await saveScanFile(file, $("scanPage").value);
  $("scanMsg").textContent = result.message || "";
  $("scanHelpMsg").textContent = result.message || "";
}
function watchSteadyPage() {
  const v = $("guideVideo"), c = document.createElement("canvas");
  c.width = 48; c.height = 36;
  guideTimer = setInterval(() => {
    if (!guideStream || !$("autoCapture").checked || !v.videoWidth) return;
    const ctx = c.getContext("2d"); ctx.drawImage(v, 0, 0, 48, 36);
    let data; try { data = ctx.getImageData(0, 0, 48, 36).data; } catch (e) { return; }
    if (lastFrame) {
      let diff = 0;
      for (let i = 0; i < data.length; i += 16) diff += Math.abs(data[i] - lastFrame[i]);
      diff /= (data.length / 16);
      steadyCount = diff < 4 ? steadyCount + 1 : 0;
      if (steadyCount >= 5) captureGuidePage(); // steady about 1.5s
    }
    lastFrame = new Uint8ClampedArray(data);
  }, 300);
}
$("guideCameraBtn").addEventListener("click", async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    $("scanHelpMsg").textContent = t().cameraFail; $("cameraFallback").click(); return;
  }
  try {
    guideStream = await navigator.mediaDevices.getUserMedia(
      { video: { facingMode: { ideal: "environment" } }, audio: false });
    $("guideBox").hidden = false;
    $("guideVideo").srcObject = guideStream;
    await $("guideVideo").play().catch(() => {});
    $("scanHelpMsg").textContent = t().cameraReady;
    speak(t().guideSpoken);
    watchSteadyPage();
  } catch (e) {
    $("scanHelpMsg").textContent = t().cameraFail;
    $("cameraFallback").click();
  }
});
$("captureBtn").addEventListener("click", captureGuidePage);
$("stopCameraBtn").addEventListener("click", stopGuideCamera);
$("cameraFallback").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  const result = await saveScanFile(f, $("scanPage").value);
  $("scanMsg").textContent = result.message || ""; e.target.value = "";
});
$("hearGuideBtn").addEventListener("click", () => {
  $("scanHelpMsg").textContent = t().guideSpoken; speak(t().guideSpoken);
});
$("galleryBtn").addEventListener("click", () => $("scanInput").click());
$("typeTextBtn").addEventListener("click", () => $("scanText").focus());
$("schoolLibraryBtn").addEventListener("click", () => {
  $("scanHelpMsg").textContent = t().schoolLibraryPending;
});
$("readAloudBtn").addEventListener("click", () => {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("scanHelpMsg").textContent = t().listenMissing; $("scanText").focus(); return; }
  const r = new R(); r.lang = lang(); r.interimResults = false;
  r.onresult = e => {
    const heard = e.results[0][0].transcript;
    $("scanText").value = ($("scanText").value + " " + heard).trim();
    $("scanHelpMsg").textContent = t().readAloudDone;
  };
  r.onerror = () => { $("scanHelpMsg").textContent = t().listenMissing; };
  r.start();
});
loadBooks();
$("studentSelect").addEventListener("change", showTeacher);
// Child gender never sets the teacher: no default (Sultan, 2026-12-20).
// The parent explicitly chooses male or female teacher per child.
$("teacherGender").addEventListener("change", () => {
  const g = $("teacherGender").value;
  $("teacherInfo").textContent = g === "female" ? "👩‍🏫 " + t().willAssignFemale
    : g === "male" ? "👨‍🏫 " + t().willAssignMale : t().chooseTeacherRequired;
  const face = $("teacherFace");
  if (face && !selectedChild()) {
    face.dataset.gender = (g === "male" || g === "female") ? g : "";
    $("teacherFaceLabel").textContent = g === "female" ? t().femaleTeacher
      : g === "male" ? t().maleTeacher : t().chooseTeacher;
  }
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
$("studentSelect").addEventListener("change", () => { showRecap(); showPhrase(); renderStorage(); showEstimate(); });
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
