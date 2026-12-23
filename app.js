"use strict";
const $ = id => document.getElementById(id);
const on = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };
const KEY = "aiTeacher96.children.v1";
const LANG_KEY = "aiTeacher96.language.v1";
const blocked = ["adult","porn","sexual","gambling","betting","nude","naked","erotic","xxx","فحش","عریاں","جوا"];
const I18N = {
  "en-US": { dir: "ltr", free: "Free to start for every child", teacherPage:"Teacher", lessons:"Student lessons", lessonsNote:"Choose a topic. Start lesson opens the Teacher page.", startLesson:"Start lesson", allSubjects:"All subjects", doneTopic:"Done", progressTopics:"Topics done", myClass:"My class", testsPage:"Tests & recap", libraryPage:"Library", choosePage:"Choose a page", pageNote:"One easy page for each job. Pick where you want to go.", login:"Sign in", authFirstTitle:"Parents, start here", signup:"Sign up", logout:"Logout", username:"Username", password:"Password", confirmPassword:"Confirm password", noAccount:"No account yet?", haveAccount:"Already have an account?", loginNote:"Parents login here. Teacher page is open for everyone; Parent setup, Lessons, Scan, Tests and Library open after login. Account stays in this phone/browser only.", signupNote:"Parents sign up free to start. No payment needed to start, no ads. Account and children data stay in this phone/browser only, no server memory.", loginFirstNote:"Teacher page is open for everyone. Parent setup, Lessons, Scan, Tests and Library open after parent signup/login.", welcome:"Welcome", authFillAll:"Write name, username and password first.", authUsernameInvalid:"Username: 3-30 letters, numbers, dot, dash or underscore.", authPasswordShort:"Password must be at least 8 characters.", authPasswordMismatch:"Passwords do not match.", authUserExists:"This username already exists on this device. Login instead.", authAccountExists:"An account already exists on this device. Login with that account.", authWrongLogin:"Wrong username or password. If you have no account, sign up first.", authStorageFailed:"Could not save the account on this device.", parentSetup: "Parent setup",
    parentNote: "Only parents add children. Data stays in this phone/browser. No server memory.",
    parentName: "Parent name", childName: "Child name", className: "Class", childGender: "Child gender",
    male: "Male", female: "Female", subjects: "Subjects", chooseGroup: "Choose your group", comingSoon: "Lessons coming soon", lessonsWord: "lessons", classWord: "Class", maths: "Maths", science: "Science",
    english: "English", urdu: "Urdu", computer: "Computer", social: "Social Studies", islamiat: "Islamiat", addChild: "Add child", student: "Student",
    selectStudent: "Select student", language: "Language", ask: "Ask the teacher",
    speak: "Speak question", listen: "Listen", answer: "Answer", whiteboard: "Whiteboard",
    clearBoard: "Clear whiteboard", scan: "Scan to learn",
    scanNote: "Scan becomes a lightweight compressed WebP. The original photo is not stored.", scanClass:"Class",scanSubject:"Subject",scanChapter:"Chapter",scanPage:"Page",scanText:"Extracted text",
    scanMode:"Storage mode", modeTextFirst:"Text first (WebP only for diagrams)", modeTextOnly:"Text only (smallest)", modeWebpAll:"WebP every page (largest)", scanDiagram:"This page has a diagram/picture (keep WebP)", neededChapters:"Scan only needed chapters (e.g. 1,3,5)", planClasses:"Children / different classes", planBooks:"Books per class", planPages:"Pages per book", perClassWord:"per class", textSaved:"Text page saved on this device. No WebP stored, so size stays small.", textNeeded:"Text-first mode needs extracted text for this page, or tick diagram to keep WebP. Free local OCR is used where this browser supports it; otherwise read aloud or type.", archivePrompt:"Old class / over one year: archive or delete this book to free space.", chapterSkipped:"Chapter not in needed list, page skipped.", scanBookTitle:"Book title", batchPages:"Pages to scan (estimate first)", estimateBtn:"Estimate size before scanning", storageMeter:"Book storage on this phone", deleteBook:"Delete book", pagesWord:"pages", totalWord:"Total library", childWord:"Selected child", limitWord:"limit", storageWarn:"Warning: storage is near the limit. Delete an old book before scanning more.", storageBlocked:"Storage limit reached. This page was not saved. Delete an old book first.", duplicatePage:"This page is already saved. Siblings share the same copy, so 0 KB was added.", labelsRequired:"Write class, subject and page first, so duplicate pages can be stopped.", estimateText:"Estimate", perPageWord:"per page", maxWord:"maximum", remainingWord:"remaining", noBooks:"No scanned books yet.", bookDeleted:"Book deleted. Space freed", sharedNote:"Parents can scan books one by one. Data stays on this phone. Same class/subject/book/chapter/page is stored once for all siblings.", pageTooBig:"Page could not be compressed under 300 KB, so it was not saved.", scanHelp:"Scan help: poor camera or cannot scan?", scanHelpNote:"Use the guide box camera, gallery photo, or read the page aloud / type it. Poor photos are cleaned before WebP.", guideCamera:"Guide camera", hearGuide:"Hear scan help", galleryPhoto:"Gallery photo", readAloud:"Read page aloud", typeText:"Type page text", schoolLibrary:"School library", schoolLibraryNote:"School library: school gives books once, no home scanning. Needs Master Admin approved school books; not connected yet.", autoCapture:"Auto capture when page is steady", capturePage:"Capture page", stopCamera:"Stop camera", enhanceNote:"Clean poor photo automatically (brightness, contrast, sharpen)", cameraReady:"Keep the whole page inside the orange box, in good light. Hold still.", cameraFail:"Camera could not open in this browser. Use gallery photo, read aloud, or type the page.", captured:"Page captured. Cleaning and saving as WebP.", guideSpoken:"Put the page flat in good light. Keep the whole page inside the box. Hold the phone still. The photo is taken when the page is steady, or press Capture page. If scanning is hard, use gallery photo, or read the page aloud.", readAloudDone:"Heard and written in page text. Check it, then it saves as text.", schoolLibraryPending:"School library is not connected yet. It needs Master Admin approved school books, then no home scanning will be needed.", 
    pageImage: "Page image", installApp: "Install app",
    installIos: "On iPhone Safari: tap Share, then Add to Home Screen.",
    installDesktop: "In Chrome/Edge: open the browser menu and choose Install app. On Android Chrome: menu, then Install app / Add to Home screen.",
    installed: "App installed.", weeklyRecap: "Weekly recap & tests",
    recapNote: "Each child has a separate weekly recap. One parent must be present at test time and enter or speak the account phrase, so the child cannot cheat. Evaluation test every 2 weeks.",
    showRecap: "Show weekly recap", parentTest: "Parent weekly test", evalTest: "2-week evaluation test",
    topicsLearned: "Topics learned this week", weakAreas: "Weak / not covered yet", nextStep: "Next", lessonsWeek: "Lessons this week",
    noRecap: "No lessons recorded this week yet.", evalDue: "Next evaluation due", submitTest: "Submit test",
    testScore: "Score", parentPassPending: "Parent present phrase recorded.",
    testFailed: "Not passed yet. Please revise and try again.",
    evalSaved: "Evaluation saved on this device.", pickStudentFirst: "Select a student first.", phraseCheck: "Parent present: account phrase for the test", accountPhrase: "Account phrase", phraseOriginal: "Phrase matched: original account. Parent voice verification by 96 is still pending, not connected yet.", phraseWrong: "Phrase did not match: not the original account.", speakPhrase: "Parent: speak the phrase", phraseHeard: "Heard", voiceEnrolNote: "Child voice is added only here in parent profile settings, verified by repeating the phrase. No face/photo, no audio stored.", enrolVoice: "Child: repeat phrase to enrol voice", voiceEnrolled: "Child voice enrolled on this device. No audio stored.",
    moreTools:"Library, report, exam & pairing", moreNote:"Educational library is strictly filtered. Reports and exams stay on this device. Pairing and school library are honest prototypes, not connected yet.", showLibrary:"Show educational library", progressReport:"Progress report", startExam:"Start exam", pairPhone:"Parent-phone pairing code", schoolName:"School name", schoolBook:"School book title", schoolSubmit:"Submit school book for Master Admin approval", libraryPending:"Submitted. Pending Master Admin approval; not usable yet.", pairingNote:"Pairing code (5 minutes). Real peer connection is not connected yet; no server memory.", voicePhraseOnly:"Phrase matched. Speaker recognition is still pending; no audio stored, no face/photo.", voiceNotEnrolled:"Child voice is not enrolled yet. Enrol only in parent profile settings by repeating the phrase.", examNote:"Exam questions from labelled curriculum. One parent must be present.", reportNote:"Progress report (this device only)", exportData:"Export my data (encrypted)", deleteAccount:"Delete account and my data", dataExported:"Encrypted export downloaded. Keep its password safe; without it the file cannot be opened.", accountDeleted:"Account and your data on this device deleted.", footer: "Prototype only: local login is not verified identity. Real AI engine, verified curriculum and voice recognition are not connected yet.",
    noStudent: "No student yet", maleTeacher: "Male teacher", femaleTeacher: "Female teacher",
    assignedFor: "assigned for", teacherRule: "No default teacher. Parents choose male or female teacher for each child and can change anytime.", chooseTeacher: "Choose teacher", chooseTeacherRequired: "Parent must choose male or female teacher.",
    teacherGender: "Teacher", parentTeacherSetting: "Parent setting: teacher for selected student",
    teacherChangeNote: "No default. Parents choose the teacher and can change anytime.", teacherChanged: "Teacher changed and saved on this device.",
    willAssignMale: "Male teacher will be assigned.", willAssignFemale: "Female teacher will be assigned.", teacherTalking: "Teacher is speaking", teacherSilent: "Teacher is silent", talkingFaceNote: "Animated teacher face: mouth moves with the voice, stops when silent. No heavy video.",
    required: "Parent, child, class and at least one subject are required.", deleteChild:"Delete selected child", duplicateChild:"This child is already added.", invalidClass:"Class must be 1 to 12.", answerAll:"Answer every question first.", parentPhraseFirst:"Parent: write or speak the account phrase first, then start the test.", fileTooBig:"Photo is too large or not an image. Choose a smaller image.",
    saved: "Saved on this device only.", blockedMsg: "Blocked by the safety filter.",
    voiceMissing: "Voice for this language is not installed on this phone. Text is shown; install the language voice in phone settings to hear it.", voiceGenderFallback: "This phone has no matching male/female voice for this language, so pitch is adjusted instead. Install a matching voice in phone settings for a real male/female teacher voice.",
    listenMissing: "Voice recognition is not available in this browser.", listening: "Listening… speak now.",
    askPlaceholder: "Teach me fractions", whatLearn: "What would you like to learn today?", bigListen: "▶ Listen and learn", micAsk: "🎤 Ask by voice", easyNote: "Easy: press the big button. The teacher will speak.", urduRecorded: "Urdu recorded voice is playing.",
    webpDone: "WebP scan saved on this device. Original photo was not stored.",
    scanFail: "Could not read that image.", checkQ: "Now you try:", ocrDone: "Free local OCR read the page on this device. Check the text, then it saves." },
  "ur-PK": { dir: "rtl", free: "ہر بچے کے لیے شروع میں مفت", teacherPage:"استاد", lessons:"طالب علم کے اسباق", lessonsNote:"موضوع منتخب کریں۔ سبق شروع کرنے سے استاد والا صفحہ کھلے گا۔", startLesson:"سبق شروع کریں", allSubjects:"تمام مضامین", doneTopic:"ہو گیا", progressTopics:"مکمل موضوعات", myClass:"میری جماعت", testsPage:"ٹیسٹ اور جائزہ", libraryPage:"لائبریری", choosePage:"صفحہ منتخب کریں", pageNote:"ہر کام کے لیے ایک آسان صفحہ۔ منتخب کریں کہاں جانا ہے۔", login:"سائن ان", authFirstTitle:"والدین، یہاں سے شروع کریں", signup:"سائن اپ", logout:"لاگ آؤٹ", username:"صارف نام", password:"پاس ورڈ", confirmPassword:"پاس ورڈ دوبارہ لکھیں", noAccount:"ابھی اکاؤنٹ نہیں ہے؟", haveAccount:"پہلے سے اکاؤنٹ ہے؟", loginNote:"والدین یہاں لاگ ان کریں۔ استاد والا صفحہ سب کے لیے کھلا ہے؛ والدین کی ترتیب، اسباق، اسکین، ٹیسٹ اور لائبریری لاگ ان کے بعد کھلیں گے۔ اکاؤنٹ صرف اسی فون/براؤزر میں رہتا ہے۔", signupNote:"والدین شروع میں مفت سائن اپ کریں۔ شروع میں کوئی ادائیگی نہیں، کوئی اشتہار نہیں۔ اکاؤنٹ اور بچوں کا ڈیٹا صرف اسی فون/براؤزر میں رہتا ہے، سرور میموری نہیں۔", loginFirstNote:"استاد والا صفحہ سب کے لیے کھلا ہے۔ والدین کی ترتیب، اسباق، اسکین، ٹیسٹ اور لائبریری والدین کے سائن اپ/لاگ ان کے بعد کھلیں گے۔", welcome:"خوش آمدید", authFillAll:"پہلے نام، صارف نام اور پاس ورڈ لکھیں۔", authUsernameInvalid:"صارف نام: 3 سے 30 حروف، نمبر، نقطہ، ڈیش یا انڈر اسکور۔", authPasswordShort:"پاس ورڈ کم از کم 8 حروف کا ہو۔", authPasswordMismatch:"پاس ورڈ ایک جیسے نہیں ہیں۔", authUserExists:"یہ صارف نام اس آلے پر پہلے سے ہے۔ لاگ ان کریں۔", authAccountExists:"اس آلے پر پہلے سے اکاؤنٹ ہے۔ اسی اکاؤنٹ سے لاگ ان کریں۔", authWrongLogin:"صارف نام یا پاس ورڈ غلط ہے۔ اکاؤنٹ نہیں ہے تو پہلے سائن اپ کریں۔", authStorageFailed:"اکاؤنٹ اس آلے پر محفوظ نہیں ہو سکا۔", parentSetup: "والدین کی ترتیب",
    parentNote: "صرف والدین بچے شامل کرتے ہیں۔ ڈیٹا اسی فون/براؤزر میں رہتا ہے۔ سرور میموری نہیں ہے۔",
    parentName: "والد/والدہ کا نام", childName: "بچے کا نام", className: "جماعت", childGender: "بچے کی جنس",
    male: "لڑکا", female: "لڑکی", subjects: "مضامین", chooseGroup: "اپنا گروپ چنیں", comingSoon: "اسباق جلد آ رہے ہیں", lessonsWord: "اسباق", classWord: "جماعت", maths: "ریاضی", science: "سائنس",
    english: "انگریزی", urdu: "اردو", computer: "کمپیوٹر", social: "معاشرتی علوم", islamiat: "اسلامیات", addChild: "بچہ شامل کریں", student: "طالب علم",
    selectStudent: "طالب علم منتخب کریں", language: "زبان", ask: "استاد سے پوچھیں",
    speak: "سوال بولیں", listen: "سنیں", answer: "جواب", whiteboard: "وائٹ بورڈ",
    clearBoard: "وائٹ بورڈ صاف کریں", scan: "اسکین کر کے سیکھیں",
    scanNote: "اسکین ہلکی WebP تصویر بن جاتا ہے۔ اصل تصویر محفوظ نہیں ہوتی۔", scanClass:"کلاس",scanSubject:"مضمون",scanChapter:"باب",scanPage:"صفحہ",scanText:"نکالا گیا متن",
    scanMode:"محفوظ کرنے کا طریقہ", modeTextFirst:"پہلے متن (WebP صرف خاکوں کے لیے)", modeTextOnly:"صرف متن (سب سے چھوٹا)", modeWebpAll:"ہر صفحہ WebP (سب سے بڑا)", scanDiagram:"اس صفحے پر خاکہ/تصویر ہے (WebP رکھیں)", neededChapters:"صرف ضروری ابواب اسکین کریں (مثلاً 1,3,5)", planClasses:"بچے / مختلف جماعتیں", planBooks:"فی جماعت کتابیں", planPages:"فی کتاب صفحات", perClassWord:"فی جماعت", textSaved:"متن والا صفحہ اسی آلے پر محفوظ ہو گیا۔ WebP محفوظ نہیں ہوا، سائز چھوٹا رہا۔", textNeeded:"متن والے طریقے کے لیے اس صفحے کا متن لکھیں، یا خاکہ منتخب کر کے WebP رکھیں۔ OCR ابھی منسلک نہیں ہے۔", archivePrompt:"پرانی جماعت / ایک سال سے زیادہ: جگہ خالی کرنے کے لیے یہ کتاب محفوظ خانے میں رکھیں یا حذف کریں۔", chapterSkipped:"باب ضروری فہرست میں نہیں ہے، صفحہ چھوڑ دیا گیا۔", scanBookTitle:"کتاب کا نام", batchPages:"اسکین کرنے والے صفحات (پہلے اندازہ)", estimateBtn:"اسکین سے پہلے سائز کا اندازہ", storageMeter:"اس فون میں کتابوں کی جگہ", deleteBook:"کتاب حذف کریں", pagesWord:"صفحات", totalWord:"کل لائبریری", childWord:"منتخب بچہ", limitWord:"حد", storageWarn:"انتباہ: جگہ حد کے قریب ہے۔ مزید اسکین سے پہلے پرانی کتاب حذف کریں۔", storageBlocked:"جگہ کی حد پوری ہو گئی۔ یہ صفحہ محفوظ نہیں ہوا۔ پہلے پرانی کتاب حذف کریں۔", duplicatePage:"یہ صفحہ پہلے سے محفوظ ہے۔ بہن بھائی ایک ہی نقل استعمال کریں گے، 0 KB شامل ہوا۔", labelsRequired:"پہلے کلاس، مضمون اور صفحہ لکھیں تاکہ دہرایا صفحہ روکا جا سکے۔", estimateText:"اندازہ", perPageWord:"فی صفحہ", maxWord:"زیادہ سے زیادہ", remainingWord:"باقی جگہ", noBooks:"ابھی کوئی اسکین شدہ کتاب نہیں ہے۔", bookDeleted:"کتاب حذف ہو گئی۔ جگہ خالی ہوئی", sharedNote:"والدین ایک ایک کر کے کتابیں اسکین کر سکتے ہیں۔ ڈیٹا اسی فون میں رہتا ہے۔ ایک جیسی کلاس/مضمون/کتاب/باب/صفحہ سب بہن بھائیوں کے لیے ایک ہی بار محفوظ ہوتا ہے۔", pageTooBig:"صفحہ 300 KB سے کم نہیں ہو سکا، اس لیے محفوظ نہیں ہوا۔", scanHelp:"اسکین مدد: کیمرہ خراب ہے یا اسکین نہیں آتا؟", scanHelpNote:"رہنما خانے والا کیمرہ، گیلری تصویر، یا صفحہ پڑھ کر سنائیں / لکھیں۔ خراب تصویر WebP سے پہلے صاف ہو جاتی ہے۔", guideCamera:"رہنما کیمرہ", hearGuide:"اسکین مدد سنیں", galleryPhoto:"گیلری تصویر", readAloud:"صفحہ پڑھ کر سنائیں", typeText:"صفحے کا متن لکھیں", schoolLibrary:"اسکول لائبریری", schoolLibraryNote:"اسکول لائبریری: اسکول ایک بار کتابیں دے دے، گھر اسکین نہیں کرنا پڑے گا۔ ماسٹر ایڈمن منظور شدہ اسکول کتابیں چاہئیں؛ ابھی منسلک نہیں ہے۔", autoCapture:"صفحہ ساکن ہو تو خود تصویر لیں", capturePage:"تصویر لیں", stopCamera:"کیمرہ بند کریں", enhanceNote:"خراب تصویر خود صاف کریں (روشنی، واضح پن، تیزی)", cameraReady:"پورا صفحہ نارنجی خانے کے اندر اچھی روشنی میں رکھیں۔ ساکن رکھیں۔", cameraFail:"اس براؤزر میں کیمرہ نہیں کھل سکا۔ گیلری تصویر استعمال کریں، صفحہ پڑھ کر سنائیں، یا لکھیں۔", captured:"صفحے کی تصویر لے لی گئی۔ صاف کر کے WebP محفوظ ہو رہا ہے۔", guideSpoken:"صفحہ اچھی روشنی میں سیدھا رکھیں۔ پورا صفحہ خانے کے اندر رکھیں۔ فون ساکن رکھیں۔ صفحہ ساکن ہو تو تصویر خود لی جائے گی، یا تصویر لیں دبائیں۔ اسکین مشکل ہو تو گیلری تصویر استعمال کریں، یا صفحہ پڑھ کر سنائیں۔", readAloudDone:"سن کر صفحے کے متن میں لکھ دیا گیا ہے۔ جانچ لیں، پھر متن محفوظ ہوگا۔", schoolLibraryPending:"اسکول لائبریری ابھی منسلک نہیں ہے۔ ماسٹر ایڈمن منظور شدہ اسکول کتابیں چاہئیں، پھر گھر اسکین نہیں کرنا پڑے گا۔", 
    pageImage: "صفحے کی تصویر", installApp: "ایپ لگائیں",
    installIos: "آئی فون سفاری میں: شیئر دبائیں، پھر ہوم اسکرین پر شامل کریں۔",
    installDesktop: "کروم/ایج میں: براؤزر مینو کھول کر ایپ انسٹال کریں۔ اینڈرائیڈ کروم میں: مینو، پھر ایپ انسٹال / ہوم اسکرین پر شامل کریں۔",
    installed: "ایپ لگ گئی۔", weeklyRecap: "ہفتہ وار جائزہ اور ٹیسٹ",
    recapNote: "ہر بچے کا الگ ہفتہ وار جائزہ ہے۔ بچے کے ہر ٹیسٹ کے وقت والدین میں سے کسی ایک کا ساتھ ہونا اور 96 تصدیق ضروری ہے تاکہ بچہ نقل نہ کرے۔ ہفتہ وار ٹیسٹ میں والدین کا پاس ہونا بھی ضروری ہے، تصدیق پروفائل میں شامل 96 اکاؤنٹ سے ہوگی۔ ہر 2 ہفتے بعد تشخیصی ٹیسٹ۔",
    showRecap: "ہفتہ وار جائزہ دکھائیں", parentTest: "والدین کا ہفتہ وار ٹیسٹ", evalTest: "2 ہفتے کا تشخیصی ٹیسٹ",
    topicsLearned: "اس ہفتے سیکھے گئے موضوعات", weakAreas: "کمزور / ابھی باقی", nextStep: "اگلا قدم", lessonsWeek: "اس ہفتے کے اسباق",
    noRecap: "اس ہفتے ابھی کوئی سبق درج نہیں ہے۔", evalDue: "اگلا تشخیصی ٹیسٹ", submitTest: "ٹیسٹ جمع کریں",
    testScore: "نمبر", parentPassPending: "ٹیسٹ پاس ہو گیا۔ 96 تصدیق باقی ہے: اصل 96 تصدیق ابھی منسلک نہیں ہے، اس لیے حتمی پاس درج نہیں ہوا۔",
    testFailed: "ابھی پاس نہیں ہوا۔ دہرا کر دوبارہ کوشش کریں۔",
    evalSaved: "تشخیص اسی آلے پر محفوظ ہو گئی۔", pickStudentFirst: "پہلے طالب علم منتخب کریں۔", phraseCheck: "اکاؤنٹ فقرہ (ٹیسٹ / والدین استاد ملاقات)", accountPhrase: "اکاؤنٹ فقرہ", phraseOriginal: "فقرہ مل گیا: اصل اکاؤنٹ ہے۔ 96 سے والدین آواز تصدیق ابھی باقی ہے، منسلک نہیں ہے۔", phraseWrong: "فقرہ نہیں ملا: اصل اکاؤنٹ نہیں ہے۔", speakPhrase: "والدین: فقرہ بول کر دہرائیں", phraseHeard: "سنا گیا", voiceEnrolNote: "بچے کی آواز صرف یہاں والدین پروفائل سیٹنگز میں شامل ہوگی، فقرہ دہرا کر تصدیق ہوگی۔ چہرہ/تصویر نہیں، آواز محفوظ نہیں ہوتی۔", enrolVoice: "بچہ: فقرہ دہرا کر آواز شامل کریں", voiceEnrolled: "بچے کی آواز اسی آلے پر شامل ہو گئی۔ آواز محفوظ نہیں ہوئی۔",
    moreTools:"لائبریری، رپورٹ، امتحان اور جوڑنا", moreNote:"تعلیمی لائبریری سختی سے فلٹر ہے۔ رپورٹ اور امتحان اسی آلے پر رہتے ہیں۔ جوڑنا اور اسکول لائبریری ابھی نمونہ ہیں، منسلک نہیں۔", showLibrary:"تعلیمی لائبریری دکھائیں", progressReport:"پیش رفت رپورٹ", startExam:"امتحان شروع کریں", pairPhone:"والدین فون جوڑنے کا کوڈ", schoolName:"اسکول کا نام", schoolBook:"اسکول کتاب کا نام", schoolSubmit:"ماسٹر ایڈمن منظوری کے لیے اسکول کتاب بھیجیں", libraryPending:"بھیج دیا گیا۔ ماسٹر ایڈمن منظوری باقی ہے؛ ابھی قابل استعمال نہیں۔", pairingNote:"جوڑنے کا کوڈ (5 منٹ)۔ والدین اپنے فون پر اکاؤنٹ فقرے سے منظور کریں گے۔ اصل رابطہ ابھی منسلک نہیں؛ سرور میموری نہیں۔", voicePhraseOnly:"فقرہ مل گیا۔ آواز کی اصل پہچان ابھی باقی ہے؛ آواز محفوظ نہیں، چہرہ/تصویر نہیں۔", voiceNotEnrolled:"بچے کی آواز ابھی شامل نہیں۔ صرف والدین پروفائل سیٹنگز میں فقرہ دہرا کر شامل کریں۔", examNote:"امتحانی سوال نصاب سے ہیں۔ والدین میں سے ایک کا ساتھ ضروری ہے؛ 96 تصدیق باقی ہے، جھوٹا پاس نہیں لکھا جائے گا۔", reportNote:"پیش رفت رپورٹ (صرف اسی آلے پر)", exportData:"میرا ڈیٹا برآمد کریں (خفیہ)", deleteAccount:"اکاؤنٹ اور میرا ڈیٹا حذف کریں", dataExported:"خفیہ برآمد ڈاؤن لوڈ ہو گئی۔ اس کا پاس ورڈ محفوظ رکھیں۔", accountDeleted:"اکاؤنٹ اور اس آلے پر آپ کا ڈیٹا حذف ہو گیا۔", footer: "صرف نمونہ: مقامی لاگ ان تصدیق شدہ شناخت نہیں۔ اصل AI انجن، تصدیق شدہ نصاب اور آواز کی پہچان ابھی منسلک نہیں۔",
    noStudent: "ابھی کوئی طالب علم نہیں", maleTeacher: "مرد استاد", femaleTeacher: "خاتون استاد",
    assignedFor: "کے لیے مقرر ہے", teacherRule: "کوئی پہلے سے مقرر استاد نہیں ہے۔ والدین ہر بچے کے لیے مرد یا خاتون استاد خود منتخب کریں اور کبھی بھی بدل سکتے ہیں۔", chooseTeacher: "استاد منتخب کریں", chooseTeacherRequired: "والدین کو مرد یا خاتون استاد منتخب کرنا ضروری ہے۔",
    teacherGender: "استاد", parentTeacherSetting: "والدین کی ترتیب: منتخب طالب علم کا استاد",
    teacherChangeNote: "کوئی پہلے سے مقرر نہیں ہے۔ والدین استاد خود منتخب کریں اور کبھی بھی بدل سکتے ہیں۔", teacherChanged: "استاد بدل گیا اور اسی آلے پر محفوظ ہو گیا۔",
    willAssignMale: "مرد استاد مقرر ہوگا۔", willAssignFemale: "خاتون استاد مقرر ہوگی۔", teacherTalking: "استاد بول رہے ہیں", teacherSilent: "استاد خاموش ہیں", talkingFaceNote: "متحرک استاد کا چہرہ: آواز کے ساتھ منہ ہلتا ہے، خاموشی پر رک جاتا ہے۔ بھاری ویڈیو نہیں ہے۔",
    required: "والد/والدہ، بچہ، جماعت اور کم از کم ایک مضمون ضروری ہے۔", deleteChild:"منتخب بچہ حذف کریں", duplicateChild:"یہ بچہ پہلے سے شامل ہے۔", invalidClass:"جماعت 1 سے 12 تک ہو۔", answerAll:"پہلے ہر سوال کا جواب دیں۔", parentPhraseFirst:"والد/والدہ: پہلے اکاؤنٹ فقرہ لکھیں یا بولیں، پھر ٹیسٹ شروع کریں۔", fileTooBig:"تصویر بہت بڑی ہے یا تصویر نہیں ہے۔ چھوٹی تصویر منتخب کریں۔",
    saved: "صرف اسی آلے پر محفوظ ہو گیا۔", blockedMsg: "حفاظتی فلٹر نے روک دیا۔",
    voiceMissing: "اس سوال کی ریکارڈ شدہ آواز نہیں ہے۔ متن پڑھیں، یا سبق منتخب کر کے بڑا بٹن دبائیں، استاد اردو میں بولے گا۔", voiceGenderFallback: "اس فون میں اس زبان کی ملتی جلتی مرد/عورت آواز نہیں ہے، اس لیے آواز کا اتار چڑھاؤ بدلا گیا ہے۔ اصل مرد/عورت استاد آواز کے لیے فون سیٹنگز میں ملتی آواز انسٹال کریں۔",
    listenMissing: "اس براؤزر میں آواز کی پہچان دستیاب نہیں ہے۔", listening: "سن رہا ہے… اب بولو۔",
    askPlaceholder: "مجھے کسر سکھائیں", whatLearn: "آج آپ کیا سیکھنا چاہتے ہیں؟", bigListen: "▶ سنیں اور سیکھیں", micAsk: "🎤 بول کر پوچھیں", easyNote: "آسان ہے: بڑا بٹن دبائیں، استاد اردو میں بولے گا۔ فون میں اردو آواز ہونا ضروری نہیں۔", urduRecorded: "اردو ریکارڈ شدہ آواز چل رہی ہے۔",
    webpDone: "WebP اسکین اسی آلے پر محفوظ ہو گیا۔ اصل تصویر محفوظ نہیں ہوئی۔",
    scanFail: "یہ تصویر پڑھی نہیں جا سکی۔", checkQ: "اب آپ کوشش کریں:", ocrDone: "مفت مقامی OCR نے اسی آلے پر صفحہ پڑھ لیا۔ متن جانچ لیں۔" },
  "pa-PK": { dir: "rtl", free: "ہر بچے لئی شروع وچ مفت", teacherPage:"استاد", lessons:"طالب علم دے سبق", lessonsNote:"موضوع چنو۔ سبق شروع کرن نال استاد والا صفحہ کھلے گا۔", startLesson:"سبق شروع کرو", allSubjects:"سارے مضمون", doneTopic:"ہو گیا", progressTopics:"مکمل موضوع", myClass:"میری جماعت", testsPage:"ٹیسٹ تے جائزہ", libraryPage:"لائبریری", choosePage:"صفحہ چنو", pageNote:"ہر کم لئی اک سوکھا صفحہ۔ چنو کتھے جانا اے۔", login:"سائن ان", authFirstTitle:"ماں پیو، ایتھوں شروع کرو", signup:"سائن اپ", logout:"لاگ آؤٹ", username:"ورتن والا ناں", password:"پاس ورڈ", confirmPassword:"پاس ورڈ فیر لکھو", noAccount:"ہالے اکاؤنٹ نئیں اے؟", haveAccount:"پہلاں توں اکاؤنٹ اے؟", loginNote:"ماں پیو ایتھے لاگ ان کرن۔ استاد والا صفحہ سب لئی کھلا اے؛ ماں پیو دی ترتیب، سبق، اسکین، ٹیسٹ تے لائبریری لاگ ان توں بعد کھلن گے۔ اکاؤنٹ صرف ایسے فون/براؤزر وچ رہندا اے۔", signupNote:"ماں پیو شروع وچ مفت سائن اپ کرن۔ شروع وچ کوئی ادائیگی نئیں، کوئی اشتہار نئیں۔ اکاؤنٹ تے بچیاں دا ڈیٹا صرف ایسے فون/براؤزر وچ رہندا اے، سرور میموری نئیں۔", loginFirstNote:"استاد والا صفحہ سب لئی کھلا اے۔ ماں پیو دی ترتیب، سبق، اسکین، ٹیسٹ تے لائبریری ماں پیو دے سائن اپ/لاگ ان توں بعد کھلن گے۔", welcome:"جی آیاں نوں", authFillAll:"پہلاں ناں، ورتن والا ناں تے پاس ورڈ لکھو۔", authUsernameInvalid:"ورتن والا ناں: 3 توں 30 حرف، نمبر، نقطہ، ڈیش یا انڈر اسکور۔", authPasswordShort:"پاس ورڈ گھٹ توں گھٹ 8 حرفاں دا ہووے۔", authPasswordMismatch:"پاس ورڈ اک جہے نئیں نیں۔", authUserExists:"ایہہ ورتن والا ناں ایسے آلے تے پہلاں توں اے۔ لاگ ان کرو۔", authAccountExists:"ایسے آلے تے پہلاں توں اکاؤنٹ اے۔ اوسے اکاؤنٹ نال لاگ ان کرو۔", authWrongLogin:"ورتن والا ناں یا پاس ورڈ غلط اے۔ اکاؤنٹ نئیں اے تے پہلاں سائن اپ کرو۔", authStorageFailed:"اکاؤنٹ ایسے آلے تے محفوظ نئیں ہو سکیا۔", parentSetup: "ماں پیو دی ترتیب",
    parentNote: "صرف ماں پیو بچے شامل کردے نیں۔ ڈیٹا ایسے فون/براؤزر وچ رہندا اے۔ سرور میموری نئیں اے۔",
    parentName: "ماں پیو دا ناں", childName: "بچے دا ناں", className: "جماعت", childGender: "بچے دی جنس",
    male: "منڈا", female: "کڑی", subjects: "مضمون", chooseGroup: "اپنا گروپ چنو", comingSoon: "سبق جلدی آ رہے نیں", lessonsWord: "سبق", classWord: "جماعت", maths: "حساب", science: "سائنس",
    english: "انگریزی", urdu: "اردو", computer: "کمپیوٹر", social: "معاشرتی علوم", islamiat: "اسلامیات", addChild: "بچہ شامل کرو", student: "طالب علم",
    selectStudent: "طالب علم چنو", language: "زبان", ask: "استاد نوں پچھو",
    speak: "سوال بولو", listen: "سنو", answer: "جواب", whiteboard: "وائٹ بورڈ",
    clearBoard: "وائٹ بورڈ صاف کرو", scan: "اسکین کر کے سکھو",
    scanNote: "اسکین ہلکی WebP تصویر بن جاندا اے۔ اصل تصویر محفوظ نئیں ہوندی۔", scanClass:"کلاس",scanSubject:"مضمون",scanChapter:"باب",scanPage:"صفحہ",scanText:"کڈھیا گیا متن",
    scanMode:"محفوظ کرن دا طریقہ", modeTextFirst:"پہلاں متن (WebP صرف خاکیاں لئی)", modeTextOnly:"صرف متن (سب توں چھوٹا)", modeWebpAll:"ہر صفحہ WebP (سب توں وڈا)", scanDiagram:"ایس صفحے تے خاکہ/تصویر اے (WebP رکھو)", neededChapters:"صرف ضروری باب اسکین کرو (مثلاً 1,3,5)", planClasses:"بچے / وکھریاں جماعتاں", planBooks:"فی جماعت کتاباں", planPages:"فی کتاب صفحے", perClassWord:"فی جماعت", textSaved:"متن والا صفحہ ایسے آلے تے محفوظ ہو گیا۔ WebP محفوظ نئیں ہویا، سائز چھوٹا رہیا۔", textNeeded:"متن والے طریقے لئی ایس صفحے دا متن لکھو، یا خاکہ چن کے WebP رکھو۔ OCR ہالے منسلک نئیں اے۔", archivePrompt:"پرانی جماعت / اک سال توں ودھ: تھاں خالی کرن لئی ایہہ کتاب محفوظ خانے وچ رکھو یا حذف کرو۔", chapterSkipped:"باب ضروری فہرست وچ نئیں اے، صفحہ چھڈ دتا گیا۔", scanBookTitle:"کتاب دا ناں", batchPages:"اسکین کرن والے صفحے (پہلاں اندازہ)", estimateBtn:"اسکین توں پہلاں سائز دا اندازہ", storageMeter:"ایس فون وچ کتاباں دی تھاں", deleteBook:"کتاب حذف کرو", pagesWord:"صفحے", totalWord:"کل لائبریری", childWord:"چنیا بچہ", limitWord:"حد", storageWarn:"خبردار: تھاں حد دے نیڑے اے۔ ہور اسکین توں پہلاں پرانی کتاب حذف کرو۔", storageBlocked:"تھاں دی حد پوری ہو گئی۔ ایہہ صفحہ محفوظ نئیں ہویا۔ پہلاں پرانی کتاب حذف کرو۔", duplicatePage:"ایہہ صفحہ پہلاں توں محفوظ اے۔ بھین بھرا اک ہی نقل ورتن گے، 0 KB شامل ہویا۔", labelsRequired:"پہلاں کلاس، مضمون تے صفحہ لکھو تاں کہ دہرایا صفحہ روکیا جا سکے۔", estimateText:"اندازہ", perPageWord:"فی صفحہ", maxWord:"ودھ توں ودھ", remainingWord:"باقی تھاں", noBooks:"ہالے کوئی اسکین شدہ کتاب نئیں اے۔", bookDeleted:"کتاب حذف ہو گئی۔ تھاں خالی ہوئی", sharedNote:"ماں پیو اک اک کر کے کتاباں اسکین کر سکدے نیں۔ ڈیٹا ایسے فون وچ رہندا اے۔ اک جئی کلاس/مضمون/کتاب/باب/صفحہ سارے بھین بھراواں لئی اک ہی وار محفوظ ہوندا اے۔", pageTooBig:"صفحہ 300 KB توں گھٹ نئیں ہو سکیا، اس لئی محفوظ نئیں ہویا۔", scanHelp:"اسکین مدد: کیمرہ خراب اے یا اسکین نئیں آندا؟", scanHelpNote:"رہنما خانے والا کیمرہ، گیلری تصویر، یا صفحہ پڑھ کے سناؤ / لکھو۔ خراب تصویر WebP توں پہلاں صاف ہو جاندی اے۔", guideCamera:"رہنما کیمرہ", hearGuide:"اسکین مدد سنو", galleryPhoto:"گیلری تصویر", readAloud:"صفحہ پڑھ کے سناؤ", typeText:"صفحے دا متن لکھو", schoolLibrary:"اسکول لائبریری", schoolLibraryNote:"اسکول لائبریری: اسکول اک وار کتاباں دے دیوے، گھر اسکین نئیں کرنا پئے گا۔ ماسٹر ایڈمن منظور شدہ اسکول کتاباں چاہیدیاں نیں؛ ہالے منسلک نئیں اے۔", autoCapture:"صفحہ ساکن ہووے تے آپ تصویر لئو", capturePage:"تصویر لئو", stopCamera:"کیمرہ بند کرو", enhanceNote:"خراب تصویر آپ صاف کرو (چانن، واضح پن، تیزی)", cameraReady:"پورا صفحہ نارنجی خانے دے اندر چنگی روشنی وچ رکھو۔ ساکن رکھو۔", cameraFail:"ایس براؤزر وچ کیمرہ نئیں کھل سکیا۔ گیلری تصویر ورتو، صفحہ پڑھ کے سناؤ، یا لکھو۔", captured:"صفحے دی تصویر لے لئی گئی اے۔ صاف کر کے WebP محفوظ ہو رہیا اے۔", guideSpoken:"صفحہ چنگی روشنی وچ سیدھا رکھو۔ پورا صفحہ خانے دے اندر رکھو۔ فون ساکن رکھو۔ صفحہ ساکن ہووے تے تصویر آپ لئی جائے گی، یا تصویر لئو دباؤ۔ اسکین مشکل ہووے تے گیلری تصویر ورتو، یا صفحہ پڑھ کے سناؤ۔", readAloudDone:"سن کے صفحے دے متن وچ لکھ دتا گیا اے۔ جانچ لئو، فیر متن محفوظ ہووے گا۔", schoolLibraryPending:"اسکول لائبریری ہالے منسلک نئیں اے۔ ماسٹر ایڈمن منظور شدہ اسکول کتاباں چاہیدیاں نیں، فیر گھر اسکین نئیں کرنا پئے گا۔", 
    pageImage: "صفحے دی تصویر", installApp: "ایپ لگائیں",
    installIos: "آئی فون سفاری میں: شیئر دبائیں، پھر ہوم اسکرین پر شامل کریں۔",
    installDesktop: "کروم/ایج میں: براؤزر مینو کھول کر ایپ انسٹال کریں۔ اینڈرائیڈ کروم میں: مینو، پھر ایپ انسٹال / ہوم اسکرین پر شامل کریں۔",
    installed: "ایپ لگ گئی۔", weeklyRecap: "ہفتہ وار جائزہ تے ٹیسٹ",
    recapNote: "ہر بچے دا الگ ہفتہ وار جائزہ اے۔ بچے دے ہر ٹیسٹ ویلے ماں پیو وچوں کسے اک دا نال ہونا تے 96 تصدیق ضروری اے تاں کہ بچہ نقل نہ کرے۔ ہفتہ وار ٹیسٹ وچ ماں پیو دا پاس ہونا وی ضروری اے، تصدیق پروفائل وچ شامل 96 اکاؤنٹ نال ہووے گی۔ ہر 2 ہفتے بعد تشخیصی ٹیسٹ۔",
    showRecap: "ہفتہ وار جائزہ وکھاؤ", parentTest: "ماں پیو دا ہفتہ وار ٹیسٹ", evalTest: "2 ہفتے دا تشخیصی ٹیسٹ",
    topicsLearned: "ایس ہفتے سکھے موضوع", weakAreas: "کمزور / ہالے باقی", nextStep: "اگلا قدم", lessonsWeek: "ایس ہفتے دے سبق",
    noRecap: "ایس ہفتے ہالے کوئی سبق درج نئیں اے۔", evalDue: "اگلا تشخیصی ٹیسٹ", submitTest: "ٹیسٹ جمع کرو",
    testScore: "نمبر", parentPassPending: "ٹیسٹ پاس ہو گیا۔ 96 تصدیق باقی اے: اصل 96 تصدیق ہالے منسلک نئیں اے، اس لئی حتمی پاس درج نئیں ہویا۔",
    testFailed: "ہالے پاس نئیں ہویا۔ دہرا کے دوبارہ کوشش کرو۔",
    evalSaved: "تشخیص ایسے آلے تے محفوظ ہو گئی۔", pickStudentFirst: "پہلاں طالب علم چنو۔", phraseCheck: "اکاؤنٹ فقرہ (ٹیسٹ / ماں پیو استاد ملاقات)", accountPhrase: "اکاؤنٹ فقرہ", phraseOriginal: "فقرہ مل گیا: اصل اکاؤنٹ اے۔ 96 نال ماں پیو آواز تصدیق ہالے باقی اے، منسلک نئیں اے۔", phraseWrong: "فقرہ نئیں ملیا: اصل اکاؤنٹ نئیں اے۔", speakPhrase: "ماں پیو: فقرہ بول کے دہراؤ", phraseHeard: "سنیا گیا", voiceEnrolNote: "بچے دی آواز صرف ایتھے ماں پیو پروفائل سیٹنگز وچ شامل ہووے گی، فقرہ دہرا کے تصدیق ہووے گی۔ چہرہ/تصویر نئیں، آواز محفوظ نئیں ہوندی۔", enrolVoice: "بچہ: فقرہ دہرا کے آواز شامل کرو", voiceEnrolled: "بچے دی آواز ایسے آلے تے شامل ہو گئی۔ آواز محفوظ نئیں ہوئی۔",
    moreTools:"لائبریری، رپورٹ، امتحان تے جوڑنا", moreNote:"تعلیمی لائبریری سختی نال فلٹر اے۔ رپورٹ تے امتحان ایسے آلے تے رہندے نیں۔ جوڑنا تے اسکول لائبریری ہالے نمونہ نیں، منسلک نئیں۔", showLibrary:"تعلیمی لائبریری وکھاؤ", progressReport:"اگے ودھن دی رپورٹ", startExam:"امتحان شروع کرو", pairPhone:"ماں پیو فون جوڑن دا کوڈ", schoolName:"اسکول دا ناں", schoolBook:"اسکول کتاب دا ناں", schoolSubmit:"ماسٹر ایڈمن منظوری لئی اسکول کتاب بھیجو", libraryPending:"بھیج دتا گیا۔ ماسٹر ایڈمن منظوری باقی اے؛ ہالے قابل استعمال نئیں۔", pairingNote:"جوڑن دا کوڈ (5 منٹ)۔ ماں پیو اپنے فون تے اکاؤنٹ فقرے نال منظور کرن گے۔ اصل رابطہ ہالے منسلک نئیں؛ سرور میموری نئیں۔", voicePhraseOnly:"فقرہ مل گیا۔ آواز دی اصل پہچان ہالے باقی اے؛ آواز محفوظ نئیں، چہرہ/تصویر نئیں۔", voiceNotEnrolled:"بچے دی آواز ہالے شامل نئیں۔ صرف ماں پیو پروفائل سیٹنگز وچ فقرہ دہرا کے شامل کرو۔", examNote:"امتحانی سوال نصاب توں نیں۔ ماں پیو وچوں اک دا نال ضروری اے؛ 96 تصدیق باقی اے، جھوٹا پاس نئیں لکھیا جائے گا۔", reportNote:"اگے ودھن دی رپورٹ (صرف ایسے آلے تے)", exportData:"میرا ڈیٹا برآمد کرو (خفیہ)", deleteAccount:"اکاؤنٹ تے میرا ڈیٹا مٹاؤ", dataExported:"خفیہ برآمد ڈاؤن لوڈ ہو گئی۔ پاس ورڈ سنبھال کے رکھو۔", accountDeleted:"اکاؤنٹ تے ایس آلے تے تہاڈا ڈیٹا مٹ گیا۔", footer: "صرف نمونہ: مقامی لاگ ان تصدیق شدہ شناخت نئیں۔ اصل AI انجن، تصدیق شدہ نصاب تے آواز دی پہچان ہالے منسلک نئیں۔",
    noStudent: "ہالے کوئی طالب علم نئیں", maleTeacher: "مرد استاد", femaleTeacher: "خاتون استاد",
    assignedFor: "لئی مقرر اے", teacherRule: "کوئی پہلاں توں مقرر استاد نئیں اے۔ ماں پیو ہر بچے لئی مرد یا خاتون استاد خود چنن تے کدے وی بدل سکدے نیں۔", chooseTeacher: "استاد چنو", chooseTeacherRequired: "ماں پیو نوں مرد یا خاتون استاد چننا ضروری اے۔",
    teacherGender: "استاد", parentTeacherSetting: "ماں پیو دی ترتیب: چنے طالب علم دا استاد",
    teacherChangeNote: "کوئی پہلاں توں مقرر نئیں اے۔ ماں پیو استاد خود چنن تے کدے وی بدل سکدے نیں۔", teacherChanged: "استاد بدل گیا تے ایسے آلے تے محفوظ ہو گیا۔",
    willAssignMale: "مرد استاد مقرر ہووے گا۔", willAssignFemale: "خاتون استاد مقرر ہووے گی۔", teacherTalking: "استاد بول رہے نیں", teacherSilent: "استاد خاموش نیں", talkingFaceNote: "متحرک استاد دا چہرہ: آواز نال منہ ہلدا اے، خاموشی تے رک جاندا اے۔ بھاری ویڈیو نئیں اے۔",
    required: "ماں پیو، بچہ، جماعت تے گھٹ توں گھٹ اک مضمون ضروری اے۔", deleteChild:"چنیا بچہ مٹاؤ", duplicateChild:"ایہہ بچہ پہلاں توں شامل اے۔", invalidClass:"جماعت 1 توں 12 تک ہووے۔", answerAll:"پہلاں ہر سوال دا جواب دیو۔", parentPhraseFirst:"ماں پیو: پہلاں اکاؤنٹ فقرہ لکھو یا بولو، فیر ٹیسٹ شروع کرو۔", fileTooBig:"تصویر بہت وڈی اے یا تصویر نئیں اے۔ چھوٹی تصویر چنو۔",
    saved: "صرف ایسے آلے تے محفوظ ہو گیا۔", blockedMsg: "حفاظتی فلٹر نے روک دتا۔",
    voiceMissing: "ایس زبان دی آواز ایس فون وچ انسٹال نئیں اے۔ متن وکھایا گیا اے؛ سنن لئی فون سیٹنگز وچ زبان دی آواز انسٹال کرو۔", voiceGenderFallback: "ایس فون وچ ایس زبان دی ملدی مرد/عورت آواز نئیں اے، ایس لئی آواز دا اتار چڑھاؤ بدلیا گیا اے۔ اصل مرد/عورت استاد آواز لئی فون سیٹنگز وچ ملدی آواز انسٹال کرو۔",
    listenMissing: "ایس براؤزر وچ آواز دی پہچان دستیاب نئیں اے۔", listening: "سن رہیا اے… ہن بولو۔",
    askPlaceholder: "مینوں کسر سکھاؤ", whatLearn: "اج تسیں کی سکھنا چاہندے او؟", bigListen: "▶ سنو تے سکھو", micAsk: "🎤 بول کے پچھو", easyNote: "سوکھا اے: وڈا بٹن دباؤ، استاد بولے گا۔", urduRecorded: "اردو ریکارڈ شدہ آواز چل رہی اے۔",
    webpDone: "WebP اسکین ایسے آلے تے محفوظ ہو گیا۔ اصل تصویر محفوظ نئیں ہوئی۔",
    scanFail: "ایہہ تصویر پڑھی نئیں جا سکی۔", checkQ: "ہن تسیں کوشش کرو:", ocrDone: "مفت مقامی OCR نے ایسے آلے تے صفحہ پڑھ لیا۔ متن جانچ لو۔" }
};
// Free local curriculum chunks (class/subject/chapter/page labelled),
// expanded one by one. Local curriculum, not a verified textbook.
// Every chunk: example, filtered educational visual, check question,
// weak-area next step, answers in Urdu/English/Punjabi Shahmukhi.
const LESSONS = [
  {
    "id": "fractions",
    "keys": [
      "fraction",
      "کسر"
    ],
    "className": "5",
    "subject": "Maths",
    "chapter": "Fractions",
    "page": "42",
    "topic": "Fractions",
    "label": "Class 5 / Maths / Fractions",
    "en": "A fraction is a part of a whole. In 1/2, the bottom number 2 means the whole is divided into 2 equal parts, and the top number 1 means we take 1 part.",
    "ur": "کسر پورے کا ایک حصہ ہوتا ہے۔ 1/2 میں نیچے والا عدد 2 بتاتا ہے کہ پورے کو 2 برابر حصوں میں بانٹا گیا ہے، اور اوپر والا عدد 1 بتاتا ہے کہ ہم نے 1 حصہ لیا ہے۔",
    "pa": "کسر پورے دا اک حصہ ہوندا اے۔ 1/2 وچ تھلے والا عدد 2 دسدا اے کہ پورے نوں 2 برابر حصیاں وچ ونڈیا گیا اے، تے اتے والا عدد 1 دسدا اے کہ اساں 1 حصہ لیا اے۔",
    "example": {
      "en": "Example: half a roti is 1/2. Three quarters of a pizza is 3/4.",
      "ur": "مثال: half a roti is 1/2. Three quarters of a pizza is 3/4.",
      "pa": "مثال: half a roti is 1/2. Three quarters of a pizza is 3/4."
    },
    "check": {
      "en": "In 3/4, what does the bottom number 4 tell us?",
      "ur": "اب آپ کوشش کریں: In 3/4, what does the bottom number 4 tell us?",
      "pa": "ہن تسیں کوشش کرو: In 3/4, what does the bottom number 4 tell us?"
    },
    "answerKeys": [
      "4",
      "four",
      "parts",
      "حصے"
    ],
    "weakNext": {
      "en": "Revise Fractions with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Fractions دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Fractions دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Fractions educational diagram",
      "description": "Age-appropriate educational visual for Fractions",
      "visual": "🍕",
      "source": "local-curriculum"
    }
  },
  {
    "id": "addition",
    "keys": [
      "addition",
      "add",
      "جمع"
    ],
    "className": "3",
    "subject": "Maths",
    "chapter": "Addition",
    "page": "18",
    "topic": "Addition",
    "label": "Class 3 / Maths / Addition",
    "en": "Addition means joining groups together. 7 + 5: start at 7, count 5 more: 8, 9, 10, 11, 12. So 7 + 5 = 12.",
    "ur": "جمع کا مطلب ہے گروہوں کو ملانا۔ 7 + 5: سات سے شروع کریں، پانچ اور گنیں: 8، 9، 10، 11، 12۔ اس لیے 7 + 5 = 12۔",
    "pa": "جمع دا مطلب اے گروہاں نوں ملانا۔ 7 + 5: ست توں شروع کرو، پنج ہور گنو: 8، 9، 10، 11، 12۔ اس لئی 7 + 5 = 12۔",
    "example": {
      "en": "Example: 4 apples and 3 more apples make 7 apples.",
      "ur": "مثال: 4 apples and 3 more apples make 7 apples.",
      "pa": "مثال: 4 apples and 3 more apples make 7 apples."
    },
    "check": {
      "en": "What is 8 + 6?",
      "ur": "اب آپ کوشش کریں: What is 8 + 6?",
      "pa": "ہن تسیں کوشش کرو: What is 8 + 6?"
    },
    "answerKeys": [
      "14"
    ],
    "weakNext": {
      "en": "Revise Addition with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Addition دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Addition دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Addition educational diagram",
      "description": "Age-appropriate educational visual for Addition",
      "visual": "🍎",
      "source": "local-curriculum"
    }
  },
  {
    "id": "photosynthesis",
    "keys": [
      "photosynthesis",
      "plant",
      "پودا"
    ],
    "className": "6",
    "subject": "Science",
    "chapter": "Plants",
    "page": "55",
    "topic": "Photosynthesis",
    "label": "Class 6 / Science / Photosynthesis",
    "en": "Photosynthesis is how green plants make food. Leaves use sunlight, water and air to make food and release oxygen.",
    "ur": "ضیائی تالیف وہ عمل ہے جس سے سبز پودے خوراک بناتے ہیں۔ پتے سورج کی روشنی، پانی اور ہوا استعمال کر کے خوراک بناتے ہیں اور آکسیجن خارج کرتے ہیں۔",
    "pa": "ضیائی تالیف اوہ عمل اے جس نال ہرے پودے خوراک بناندے نیں۔ پتے سورج دی روشنی، پانی تے ہوا ورت کے خوراک بناندے نیں تے آکسیجن کڈھدے نیں۔",
    "example": {
      "en": "Example: a plant kept in sunlight grows green; a plant kept in darkness becomes weak and yellow.",
      "ur": "مثال: a plant kept in sunlight grows green; a plant kept in darkness becomes weak and yellow.",
      "pa": "مثال: a plant kept in sunlight grows green; a plant kept in darkness becomes weak and yellow."
    },
    "check": {
      "en": "What three things does a leaf need to make food?",
      "ur": "اب آپ کوشش کریں: What three things does a leaf need to make food?",
      "pa": "ہن تسیں کوشش کرو: What three things does a leaf need to make food?"
    },
    "answerKeys": [
      "sunlight",
      "water",
      "air",
      "روشنی"
    ],
    "weakNext": {
      "en": "Revise Photosynthesis with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Photosynthesis دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Photosynthesis دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Photosynthesis educational diagram",
      "description": "Age-appropriate educational visual for Photosynthesis",
      "visual": "🌿",
      "source": "local-curriculum"
    }
  },
  {
    "id": "noun",
    "keys": [
      "noun",
      "grammar",
      "اسم"
    ],
    "className": "4",
    "subject": "English",
    "chapter": "Grammar",
    "page": "23",
    "topic": "Noun",
    "label": "Class 4 / English / Noun",
    "en": "A noun is the name of a person, place or thing.",
    "ur": "اسم کسی شخص، جگہ یا چیز کا نام ہوتا ہے۔",
    "pa": "اسم کسے بندے، تھاں یا چیز دا ناں ہوندا اے۔",
    "example": {
      "en": "Example: Ali, Lahore, book and school are nouns.",
      "ur": "مثال: Ali, Lahore, book and school are nouns.",
      "pa": "مثال: Ali, Lahore, book and school are nouns."
    },
    "check": {
      "en": "Is the name of your city a noun?",
      "ur": "اب آپ کوشش کریں: Is the name of your city a noun?",
      "pa": "ہن تسیں کوشش کرو: Is the name of your city a noun?"
    },
    "answerKeys": [
      "yes",
      "ہاں"
    ],
    "weakNext": {
      "en": "Revise Noun with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Noun دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Noun دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Noun educational diagram",
      "description": "Age-appropriate educational visual for Noun",
      "visual": "📚",
      "source": "local-curriculum"
    }
  },
  {
    "id": "counting",
    "keys": [
      "counting",
      "count",
      "گنتی"
    ],
    "className": "1",
    "subject": "Maths",
    "chapter": "Numbers",
    "page": "6",
    "topic": "Counting 1 to 20",
    "label": "Class 1 / Maths / Counting 1 to 20",
    "en": "Counting means saying numbers in order: 1, 2, 3, 4, 5. Each next number is one more than the number before it.",
    "ur": "گنتی کا مطلب ہے عدد ترتیب سے بولنا: 1، 2، 3، 4، 5۔ ہر اگلا عدد پچھلے عدد سے ایک زیادہ ہوتا ہے۔",
    "pa": "گنتی دا مطلب اے عدد ترتیب نال بولنا: 1، 2، 3، 4، 5۔ ہر اگلا عدد پچھلے عدد توں اک ودھ ہوندا اے۔",
    "example": {
      "en": "Example: count 5 pencils one by one and touch each pencil as you say its number.",
      "ur": "مثال: count 5 pencils one by one and touch each pencil as you say its number.",
      "pa": "مثال: count 5 pencils one by one and touch each pencil as you say its number."
    },
    "check": {
      "en": "What number comes after 9?",
      "ur": "اب آپ کوشش کریں: What number comes after 9?",
      "pa": "ہن تسیں کوشش کرو: What number comes after 9?"
    },
    "answerKeys": [
      "10"
    ],
    "weakNext": {
      "en": "Revise Counting 1 to 20 with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Counting 1 to 20 دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Counting 1 to 20 دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Counting 1 to 20 educational diagram",
      "description": "Age-appropriate educational visual for Counting 1 to 20",
      "visual": "✏️",
      "source": "local-curriculum"
    }
  },
  {
    "id": "subtraction",
    "keys": [
      "subtraction",
      "subtract",
      "minus",
      "تفریق"
    ],
    "className": "2",
    "subject": "Maths",
    "chapter": "Subtraction",
    "page": "31",
    "topic": "Subtraction",
    "label": "Class 2 / Maths / Subtraction",
    "en": "Subtraction means taking away. 9 - 4: start at 9 and count back 4: 8, 7, 6, 5. So 9 - 4 = 5.",
    "ur": "تفریق کا مطلب ہے کم کرنا۔ 9 - 4: نو سے شروع کریں اور چار پیچھے گنیں: 8، 7، 6، 5۔ اس لیے 9 - 4 = 5۔",
    "pa": "تفریق دا مطلب اے گھٹ کرنا۔ 9 - 4: نو توں شروع کرو تے چار پچھے گنو: 8، 7، 6، 5۔ اس لئی 9 - 4 = 5۔",
    "example": {
      "en": "Example: you have 10 mangoes and give 3 to a friend; 7 mangoes remain.",
      "ur": "مثال: you have 10 mangoes and give 3 to a friend; 7 mangoes remain.",
      "pa": "مثال: you have 10 mangoes and give 3 to a friend; 7 mangoes remain."
    },
    "check": {
      "en": "What is 12 - 5?",
      "ur": "اب آپ کوشش کریں: What is 12 - 5?",
      "pa": "ہن تسیں کوشش کرو: What is 12 - 5?"
    },
    "answerKeys": [
      "7"
    ],
    "weakNext": {
      "en": "Revise Subtraction with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Subtraction دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Subtraction دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Subtraction educational diagram",
      "description": "Age-appropriate educational visual for Subtraction",
      "visual": "🥭",
      "source": "local-curriculum"
    }
  },
  {
    "id": "water",
    "keys": [
      "water cycle",
      "water",
      "پانی"
    ],
    "className": "3",
    "subject": "Science",
    "chapter": "Water",
    "page": "40",
    "topic": "Water cycle",
    "label": "Class 3 / Science / Water cycle",
    "en": "Water rises from rivers and seas as vapour, cools into clouds, falls as rain, and collects again. This round journey is the water cycle.",
    "ur": "پانی دریاؤں اور سمندروں سے بھاپ بن کر اوپر جاتا ہے، ٹھنڈا ہو کر بادل بنتا ہے، بارش بن کر گرتا ہے اور پھر جمع ہو جاتا ہے۔ یہ چکر آبی چکر کہلاتا ہے۔",
    "pa": "پانی دریاواں تے سمندراں توں بھاپ بن کے اتے جاندا اے، ٹھنڈا ہو کے بدل بندا اے، مینہ بن کے ڈگدا اے تے فیر جمع ہو جاندا اے۔ ایہہ چکر آبی چکر کہلاندا اے۔",
    "example": {
      "en": "Example: wet clothes dry in sunlight because water becomes vapour; clouds bring that water back as rain.",
      "ur": "مثال: wet clothes dry in sunlight because water becomes vapour; clouds bring that water back as rain.",
      "pa": "مثال: wet clothes dry in sunlight because water becomes vapour; clouds bring that water back as rain."
    },
    "check": {
      "en": "What do clouds drop on the ground?",
      "ur": "اب آپ کوشش کریں: What do clouds drop on the ground?",
      "pa": "ہن تسیں کوشش کرو: What do clouds drop on the ground?"
    },
    "answerKeys": [
      "rain",
      "بارش"
    ],
    "weakNext": {
      "en": "Revise Water cycle with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Water cycle دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Water cycle دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Water cycle educational diagram",
      "description": "Age-appropriate educational visual for Water cycle",
      "visual": "🌧️",
      "source": "local-curriculum"
    }
  },
  {
    "id": "multiplication",
    "keys": [
      "multiplication",
      "multiply",
      "times table",
      "ضرب"
    ],
    "className": "4",
    "subject": "Maths",
    "chapter": "Multiplication",
    "page": "47",
    "topic": "Multiplication",
    "label": "Class 4 / Maths / Multiplication",
    "en": "Multiplication is repeated addition. 4 x 3 means 4 + 4 + 4 = 12, three groups of four.",
    "ur": "ضرب بار بار جمع کرنے کا نام ہے۔ 4 x 3 کا مطلب ہے 4 + 4 + 4 = 12، یعنی چار کے تین گروہ۔",
    "pa": "ضرب بار بار جمع کرن دا ناں اے۔ 4 x 3 دا مطلب اے 4 + 4 + 4 = 12، یعنی چار دے تن گروہ۔",
    "example": {
      "en": "Example: 5 rows of 2 chairs make 5 x 2 = 10 chairs.",
      "ur": "مثال: 5 rows of 2 chairs make 5 x 2 = 10 chairs.",
      "pa": "مثال: 5 rows of 2 chairs make 5 x 2 = 10 chairs."
    },
    "check": {
      "en": "What is 6 x 3?",
      "ur": "اب آپ کوشش کریں: What is 6 x 3?",
      "pa": "ہن تسیں کوشش کرو: What is 6 x 3?"
    },
    "answerKeys": [
      "18"
    ],
    "weakNext": {
      "en": "Revise Multiplication with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Multiplication دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Multiplication دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Multiplication educational diagram",
      "description": "Age-appropriate educational visual for Multiplication",
      "visual": "🪑",
      "source": "local-curriculum"
    }
  },
  {
    "id": "solar",
    "keys": [
      "solar system",
      "planet",
      "earth",
      "سیارہ"
    ],
    "className": "5",
    "subject": "Science",
    "chapter": "Space",
    "page": "62",
    "topic": "Solar system",
    "label": "Class 5 / Science / Solar system",
    "en": "The Sun is at the centre of our solar system. Eight planets move around the Sun, and Earth is the third planet from the Sun.",
    "ur": "سورج ہمارے نظام شمسی کے مرکز میں ہے۔ آٹھ سیارے سورج کے گرد گھومتے ہیں، اور زمین سورج سے تیسرا سیارہ ہے۔",
    "pa": "سورج ساڈے نظام شمسی دے مرکز وچ اے۔ اٹھ سیارے سورج دے گرد گھمدے نیں، تے زمین سورج توں تیجا سیارہ اے۔",
    "example": {
      "en": "Example: Earth takes one year to go around the Sun once.",
      "ur": "مثال: Earth takes one year to go around the Sun once.",
      "pa": "مثال: Earth takes one year to go around the Sun once."
    },
    "check": {
      "en": "Which planet do we live on?",
      "ur": "اب آپ کوشش کریں: Which planet do we live on?",
      "pa": "ہن تسیں کوشش کرو: Which planet do we live on?"
    },
    "answerKeys": [
      "earth",
      "زمین"
    ],
    "weakNext": {
      "en": "Revise Solar system with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Solar system دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Solar system دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Solar system educational diagram",
      "description": "Age-appropriate educational visual for Solar system",
      "visual": "🌍",
      "source": "local-curriculum"
    }
  },
  {
    "id": "verb",
    "keys": [
      "verb",
      "فعل"
    ],
    "className": "5",
    "subject": "English",
    "chapter": "Grammar",
    "page": "35",
    "topic": "Verb",
    "label": "Class 5 / English / Verb",
    "en": "A verb is an action word. It tells what someone or something does.",
    "ur": "فعل عمل بتانے والا لفظ ہے۔ یہ بتاتا ہے کہ کوئی کیا کرتا ہے۔",
    "pa": "فعل کم دسن والا لفظ اے۔ ایہہ دسدا اے کہ کوئی کی کردا اے۔",
    "example": {
      "en": "Example: run, read, write and play are verbs. Ali reads a book: reads is the verb.",
      "ur": "مثال: run, read, write and play are verbs. Ali reads a book: reads is the verb.",
      "pa": "مثال: run, read, write and play are verbs. Ali reads a book: reads is the verb."
    },
    "check": {
      "en": "In 'Sara plays cricket', which word is the verb?",
      "ur": "اب آپ کوشش کریں: In 'Sara plays cricket', which word is the verb?",
      "pa": "ہن تسیں کوشش کرو: In 'Sara plays cricket', which word is the verb?"
    },
    "answerKeys": [
      "plays"
    ],
    "weakNext": {
      "en": "Revise Verb with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Verb دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Verb دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Verb educational diagram",
      "description": "Age-appropriate educational visual for Verb",
      "visual": "🏏",
      "source": "local-curriculum"
    }
  },
  {
    "id": "algebra",
    "keys": [
      "algebra",
      "variable",
      "الجبرا"
    ],
    "className": "6",
    "subject": "Maths",
    "chapter": "Algebra",
    "page": "71",
    "topic": "Algebra introduction",
    "label": "Class 6 / Maths / Algebra introduction",
    "en": "In algebra, a letter like x stands for an unknown number. If x + 3 = 10, then x = 7 because 7 + 3 = 10.",
    "ur": "الجبرا میں x جیسا حرف نامعلوم عدد کو ظاہر کرتا ہے۔ اگر x + 3 = 10 ہو تو x = 7 ہوگا کیونکہ 7 + 3 = 10۔",
    "pa": "الجبرا وچ x ورگا حرف نامعلوم عدد نوں ظاہر کردا اے۔ جے x + 3 = 10 ہووے تے x = 7 ہووے گا کیوں جے 7 + 3 = 10۔",
    "example": {
      "en": "Example: a bag has x marbles; adding 2 marbles makes 9, so x = 7.",
      "ur": "مثال: a bag has x marbles; adding 2 marbles makes 9, so x = 7.",
      "pa": "مثال: a bag has x marbles; adding 2 marbles makes 9, so x = 7."
    },
    "check": {
      "en": "If x + 5 = 12, what is x?",
      "ur": "اب آپ کوشش کریں: If x + 5 = 12, what is x?",
      "pa": "ہن تسیں کوشش کرو: If x + 5 = 12, what is x?"
    },
    "answerKeys": [
      "7"
    ],
    "weakNext": {
      "en": "Revise Algebra introduction with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Algebra introduction دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Algebra introduction دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Algebra introduction educational diagram",
      "description": "Age-appropriate educational visual for Algebra introduction",
      "visual": "🎒",
      "source": "local-curriculum"
    }
  },
  {
    "id": "body",
    "keys": [
      "human body",
      "body",
      "heart",
      "جسم"
    ],
    "className": "6",
    "subject": "Science",
    "chapter": "Human body",
    "page": "80",
    "topic": "Human body",
    "label": "Class 6 / Science / Human body",
    "en": "The heart pumps blood around the body. The lungs take in oxygen from the air, and the brain controls thinking and movement.",
    "ur": "دل جسم میں خون پمپ کرتا ہے۔ پھیپھڑے ہوا سے آکسیجن لیتے ہیں، اور دماغ سوچ اور حرکت کو قابو میں رکھتا ہے۔",
    "pa": "دل جسم وچ خون پمپ کردا اے۔ پھیپھڑے ہوا توں آکسیجن لیندے نیں، تے دماغ سوچ تے حرکت نوں قابو وچ رکھدا اے۔",
    "example": {
      "en": "Example: after running, your heart beats faster to send more oxygen to your muscles.",
      "ur": "مثال: after running, your heart beats faster to send more oxygen to your muscles.",
      "pa": "مثال: after running, your heart beats faster to send more oxygen to your muscles."
    },
    "check": {
      "en": "Which organ pumps blood?",
      "ur": "اب آپ کوشش کریں: Which organ pumps blood?",
      "pa": "ہن تسیں کوشش کرو: Which organ pumps blood?"
    },
    "answerKeys": [
      "heart",
      "دل"
    ],
    "weakNext": {
      "en": "Revise Human body with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Human body دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Human body دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Human body educational diagram",
      "description": "Age-appropriate educational visual for Human body",
      "visual": "❤️",
      "source": "local-curriculum"
    }
  },
  {
    "id": "percentage",
    "keys": [
      "percentage",
      "percent",
      "فیصد"
    ],
    "className": "7",
    "subject": "Maths",
    "chapter": "Percentage",
    "page": "52",
    "topic": "Percentage",
    "label": "Class 7 / Maths / Percentage",
    "en": "Percent means out of 100. 25% means 25 out of 100, which is one quarter.",
    "ur": "فیصد کا مطلب ہے سو میں سے۔ 25% کا مطلب ہے سو میں سے 25، یعنی ایک چوتھائی۔",
    "pa": "فیصد دا مطلب اے سو وچوں۔ 25% دا مطلب اے سو وچوں 25، یعنی اک چوتھائی۔",
    "example": {
      "en": "Example: 50% of 200 rupees is 100 rupees.",
      "ur": "مثال: 50% of 200 rupees is 100 rupees.",
      "pa": "مثال: 50% of 200 rupees is 100 rupees."
    },
    "check": {
      "en": "What is 10% of 100?",
      "ur": "اب آپ کوشش کریں: What is 10% of 100?",
      "pa": "ہن تسیں کوشش کرو: What is 10% of 100?"
    },
    "answerKeys": [
      "10"
    ],
    "weakNext": {
      "en": "Revise Percentage with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Percentage دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Percentage دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Percentage educational diagram",
      "description": "Age-appropriate educational visual for Percentage",
      "visual": "💯",
      "source": "local-curriculum"
    }
  },
  {
    "id": "forces",
    "keys": [
      "force",
      "friction",
      "gravity",
      "قوت"
    ],
    "className": "7",
    "subject": "Science",
    "chapter": "Forces",
    "page": "66",
    "topic": "Forces",
    "label": "Class 7 / Science / Forces",
    "en": "A force is a push or a pull. Gravity pulls objects towards Earth, and friction slows moving objects when surfaces rub.",
    "ur": "قوت دھکا یا کھنچاؤ ہے۔ کشش ثقل چیزوں کو زمین کی طرف کھینچتی ہے، اور رگڑ سطحوں کے رگڑنے سے حرکت کو سست کرتی ہے۔",
    "pa": "قوت دھکا یا کھچاؤ اے۔ کشش ثقل چیزاں نوں زمین ول کھچدی اے، تے رگڑ سطحاں دے رگڑن نال حرکت نوں سست کردی اے۔",
    "example": {
      "en": "Example: a ball rolling on rough ground stops sooner than a ball on a smooth floor because friction is greater.",
      "ur": "مثال: a ball rolling on rough ground stops sooner than a ball on a smooth floor because friction is greater.",
      "pa": "مثال: a ball rolling on rough ground stops sooner than a ball on a smooth floor because friction is greater."
    },
    "check": {
      "en": "Which force pulls a falling apple to Earth?",
      "ur": "اب آپ کوشش کریں: Which force pulls a falling apple to Earth?",
      "pa": "ہن تسیں کوشش کرو: Which force pulls a falling apple to Earth?"
    },
    "answerKeys": [
      "gravity",
      "کشش"
    ],
    "weakNext": {
      "en": "Revise Forces with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Forces دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Forces دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Forces educational diagram",
      "description": "Age-appropriate educational visual for Forces",
      "visual": "🍏",
      "source": "local-curriculum"
    }
  },
  {
    "id": "tense",
    "keys": [
      "tense",
      "past tense",
      "present tense"
    ],
    "className": "8",
    "subject": "English",
    "chapter": "Grammar",
    "page": "44",
    "topic": "Tenses",
    "label": "Class 8 / English / Tenses",
    "en": "Tense shows time. Present tense is now: I play. Past tense is finished: I played. Future tense is coming: I will play.",
    "ur": "زمانہ وقت بتاتا ہے۔ حال اب کا وقت ہے: میں کھیلتا ہوں۔ ماضی گزرا وقت ہے: میں کھیلا۔ مستقبل آنے والا وقت ہے: میں کھیلوں گا۔",
    "pa": "زمانہ وقت دسدا اے۔ حال ہن دا وقت اے: میں کھیڈدا آں۔ ماضی گزریا وقت اے: میں کھیڈیا۔ مستقبل آن والا وقت اے: میں کھیڈاں گا۔",
    "example": {
      "en": "Example: Yesterday we visited Lahore. Visited is past tense.",
      "ur": "مثال: Yesterday we visited Lahore. Visited is past tense.",
      "pa": "مثال: Yesterday we visited Lahore. Visited is past tense."
    },
    "check": {
      "en": "In 'She will read tomorrow', is the tense past or future?",
      "ur": "اب آپ کوشش کریں: In 'She will read tomorrow', is the tense past or future?",
      "pa": "ہن تسیں کوشش کرو: In 'She will read tomorrow', is the tense past or future?"
    },
    "answerKeys": [
      "future"
    ],
    "weakNext": {
      "en": "Revise Tenses with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Tenses دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Tenses دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Tenses educational diagram",
      "description": "Age-appropriate educational visual for Tenses",
      "visual": "⏰",
      "source": "local-curriculum"
    }
  },
  {
    "id": "computer",
    "keys": [
      "computer",
      "input",
      "output",
      "کمپیوٹر"
    ],
    "className": "8",
    "subject": "Computer",
    "chapter": "Basics",
    "page": "12",
    "topic": "Input and output",
    "label": "Class 8 / Computer / Input and output",
    "en": "A computer takes input, processes it, and gives output. Keyboard and mouse are input devices; monitor and printer are output devices.",
    "ur": "کمپیوٹر معلومات لیتا ہے، اس پر عمل کرتا ہے اور نتیجہ دیتا ہے۔ کی بورڈ اور ماؤس معلومات دینے والے آلات ہیں؛ مانیٹر اور پرنٹر نتیجہ دینے والے آلات ہیں۔",
    "pa": "کمپیوٹر معلومات لیندا اے، اوس تے عمل کردا اے تے نتیجہ دیندا اے۔ کی بورڈ تے ماؤس معلومات دین والے آلے نیں؛ مانیٹر تے پرنٹر نتیجہ دین والے آلے نیں۔",
    "example": {
      "en": "Example: you type with a keyboard (input) and see letters on the monitor (output).",
      "ur": "مثال: you type with a keyboard (input) and see letters on the monitor (output).",
      "pa": "مثال: you type with a keyboard (input) and see letters on the monitor (output)."
    },
    "check": {
      "en": "Is a printer input or output?",
      "ur": "اب آپ کوشش کریں: Is a printer input or output?",
      "pa": "ہن تسیں کوشش کرو: Is a printer input or output?"
    },
    "answerKeys": [
      "output"
    ],
    "weakNext": {
      "en": "Revise Input and output with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Input and output دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Input and output دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Input and output educational diagram",
      "description": "Age-appropriate educational visual for Input and output",
      "visual": "💻",
      "source": "local-curriculum"
    }
  },
  {
    "id": "pythagoras",
    "keys": [
      "pythagoras",
      "right triangle",
      "مثلث"
    ],
    "className": "9",
    "subject": "Maths",
    "chapter": "Geometry",
    "page": "93",
    "topic": "Pythagoras theorem",
    "label": "Class 9 / Maths / Pythagoras theorem",
    "en": "In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a² + b² = c².",
    "ur": "قائمہ زاویہ مثلث میں وتر کا مربع باقی دو اضلاع کے مربعوں کے مجموعے کے برابر ہوتا ہے: a² + b² = c²۔",
    "pa": "قائمہ زاویہ مثلث وچ وتر دا مربع باقی دو ضلعاں دے مربعااں دے مجموعے دے برابر ہوندا اے: a² + b² = c²۔",
    "example": {
      "en": "Example: sides 3 and 4 give hypotenuse 5, because 9 + 16 = 25.",
      "ur": "مثال: sides 3 and 4 give hypotenuse 5, because 9 + 16 = 25.",
      "pa": "مثال: sides 3 and 4 give hypotenuse 5, because 9 + 16 = 25."
    },
    "check": {
      "en": "If the sides are 6 and 8, what is the hypotenuse?",
      "ur": "اب آپ کوشش کریں: If the sides are 6 and 8, what is the hypotenuse?",
      "pa": "ہن تسیں کوشش کرو: If the sides are 6 and 8, what is the hypotenuse?"
    },
    "answerKeys": [
      "10"
    ],
    "weakNext": {
      "en": "Revise Pythagoras theorem with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Pythagoras theorem دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Pythagoras theorem دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Pythagoras theorem educational diagram",
      "description": "Age-appropriate educational visual for Pythagoras theorem",
      "visual": "📐",
      "source": "local-curriculum"
    }
  },
  {
    "id": "atom",
    "keys": [
      "atom",
      "proton",
      "electron",
      "ایٹم"
    ],
    "className": "9",
    "subject": "Science",
    "chapter": "Chemistry",
    "page": "28",
    "topic": "Atom",
    "label": "Class 9 / Science / Atom",
    "en": "An atom has a nucleus with protons and neutrons, and electrons move around the nucleus. Protons are positive and electrons are negative.",
    "ur": "ایٹم کے مرکز میں پروٹان اور نیوٹران ہوتے ہیں، اور الیکٹران مرکز کے گرد گھومتے ہیں۔ پروٹان مثبت اور الیکٹران منفی ہوتے ہیں۔",
    "pa": "ایٹم دے مرکز وچ پروٹان تے نیوٹران ہوندے نیں، تے الیکٹران مرکز دے گرد گھمدے نیں۔ پروٹان مثبت تے الیکٹران منفی ہوندے نیں۔",
    "example": {
      "en": "Example: a hydrogen atom has one proton and one electron.",
      "ur": "مثال: a hydrogen atom has one proton and one electron.",
      "pa": "مثال: a hydrogen atom has one proton and one electron."
    },
    "check": {
      "en": "Which particle in an atom is negative?",
      "ur": "اب آپ کوشش کریں: Which particle in an atom is negative?",
      "pa": "ہن تسیں کوشش کرو: Which particle in an atom is negative?"
    },
    "answerKeys": [
      "electron",
      "الیکٹران"
    ],
    "weakNext": {
      "en": "Revise Atom with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Atom دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Atom دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Atom educational diagram",
      "description": "Age-appropriate educational visual for Atom",
      "visual": "⚛️",
      "source": "local-curriculum"
    }
  },
  {
    "id": "acids",
    "keys": [
      "acid",
      "base",
      "alkali",
      "تیزاب"
    ],
    "className": "10",
    "subject": "Science",
    "chapter": "Chemistry",
    "page": "57",
    "topic": "Acids and bases",
    "label": "Class 10 / Science / Acids and bases",
    "en": "Acids taste sour and turn blue litmus red. Bases feel soapy and turn red litmus blue. Never taste chemicals in a laboratory.",
    "ur": "تیزاب کھٹے ہوتے ہیں اور نیلے لٹمس کو سرخ کر دیتے ہیں۔ اساس صابن جیسی محسوس ہوتی ہے اور سرخ لٹمس کو نیلا کر دیتی ہے۔ تجربہ گاہ میں کیمیکل کبھی نہ چکھیں۔",
    "pa": "تیزاب کھٹے ہوندے نیں تے نیلے لٹمس نوں سرخ کر دیندے نیں۔ اساس صابن ورگی محسوس ہوندی اے تے سرخ لٹمس نوں نیلا کر دیندی اے۔ تجربہ گاہ وچ کیمیکل کدی نہ چکھو۔",
    "example": {
      "en": "Example: lemon juice is acidic; soap solution is basic.",
      "ur": "مثال: lemon juice is acidic; soap solution is basic.",
      "pa": "مثال: lemon juice is acidic; soap solution is basic."
    },
    "check": {
      "en": "What colour does an acid turn blue litmus?",
      "ur": "اب آپ کوشش کریں: What colour does an acid turn blue litmus?",
      "pa": "ہن تسیں کوشش کرو: What colour does an acid turn blue litmus?"
    },
    "answerKeys": [
      "red",
      "سرخ"
    ],
    "weakNext": {
      "en": "Revise Acids and bases with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Acids and bases دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Acids and bases دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Acids and bases educational diagram",
      "description": "Age-appropriate educational visual for Acids and bases",
      "visual": "🧪",
      "source": "local-curriculum"
    }
  },
  {
    "id": "urdu-grammar",
    "keys": [
      "urdu grammar",
      "ism",
      "اردو گرامر"
    ],
    "className": "5",
    "subject": "Urdu",
    "chapter": "Grammar",
    "page": "19",
    "topic": "Ism (noun in Urdu)",
    "label": "Class 5 / Urdu / Ism (noun in Urdu)",
    "en": "In Urdu grammar, an ism is the name of a person, place or thing, just like a noun in English.",
    "ur": "اردو گرامر میں اسم کسی شخص، جگہ یا چیز کے نام کو کہتے ہیں۔",
    "pa": "اردو گرامر وچ اسم کسے بندے، تھاں یا چیز دے ناں نوں کہندے نیں۔",
    "example": {
      "en": "Example: کتاب، اسکول اور علی اسم ہیں۔",
      "ur": "مثال: کتاب، اسکول اور علی اسم ہیں۔",
      "pa": "مثال: کتاب، اسکول اور علی اسم ہیں۔"
    },
    "check": {
      "en": "Is 'کتاب' an ism?",
      "ur": "اب آپ کوشش کریں: Is 'کتاب' an ism?",
      "pa": "ہن تسیں کوشش کرو: Is 'کتاب' an ism?"
    },
    "answerKeys": [
      "yes",
      "ہاں",
      "جی"
    ],
    "weakNext": {
      "en": "Revise Ism (noun in Urdu) with the example, then try the check question again.",
      "ur": "مثال کے ساتھ Ism (noun in Urdu) دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
      "pa": "مثال نال Ism (noun in Urdu) دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
      "kind": "photo",
      "educational": true,
      "ageAppropriate": true,
      "title": "Ism (noun in Urdu) educational diagram",
      "description": "Age-appropriate educational visual for Ism (noun in Urdu)",
      "visual": "📖",
      "source": "local-curriculum"
    }
  },
{
    "id": "shapes",
    "keys": [
        "shape",
        "shapes",
        "اشکال"
    ],
    "className": "1",
    "subject": "Maths",
    "chapter": "Shapes",
    "page": "12",
    "topic": "Shapes",
    "label": "Class 1 / Maths / Shapes",
    "en": "A circle is round, a square has 4 equal sides, and a triangle has 3 sides.",
    "ur": "دائرہ گول ہوتا ہے، مربع کی 4 برابر sides ہوتی ہیں اور مثلث کی 3 sides ہوتی ہیں۔",
    "pa": "دائرہ گول ہوندا اے، مربع دیاں 4 برابر sides ہوندیاں نیں تے مثلث دیاں 3 sides ہوندیاں نیں۔",
    "example": {
        "en": "Example: a coin is a circle and a window can be a square.",
        "ur": "مثال: سکہ دائرہ ہے اور کھڑکی مربع ہو سکتی ہے۔",
        "pa": "مثال: سکہ دائرہ اے تے کھڑکی مربع ہو سکدی اے۔"
    },
    "check": {
        "en": "How many sides does a triangle have?",
        "ur": "مثلث کی کتنی sides ہوتی ہیں؟",
        "pa": "مثلث دیاں کنیاں sides ہوندیاں نیں؟"
    },
    "answerKeys": [
        "3",
        "three",
        "تین"
    ],
    "weakNext": {
        "en": "Revise Shapes with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Shapes دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Shapes دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Shapes educational diagram",
        "description": "Age-appropriate educational visual for Shapes",
        "visual": "🔺",
        "source": "local-curriculum"
    }
},
{
    "id": "urdu-alphabet",
    "keys": [
        "urdu alphabet",
        "اردو حروف"
    ],
    "className": "1",
    "subject": "Urdu",
    "chapter": "Harf",
    "page": "4",
    "topic": "Urdu letters",
    "label": "Class 1 / Urdu / Urdu letters",
    "en": "Urdu letters start with alif, be, pe, te. Each letter has its own sound.",
    "ur": "اردو حروف الف، ب، پ، ت سے شروع ہوتے ہیں۔ ہر حرف کی اپنی آواز ہوتی ہے۔",
    "pa": "اردو حرف الف، ب، پ، ت توں شروع ہوندے نیں۔ ہر حرف دی اپنی آواز ہوندی اے۔",
    "example": {
        "en": "Example: alif is the first letter, as in Allah and anaar.",
        "ur": "مثال: الف پہلا حرف ہے، جیسے اللہ اور انار۔",
        "pa": "مثال: الف پہلا حرف اے، جیویں اللہ تے انار۔"
    },
    "check": {
        "en": "Which letter comes first in Urdu?",
        "ur": "اردو میں پہلا حرف کون سا ہے؟",
        "pa": "اردو وچ پہلا حرف کون جیا اے؟"
    },
    "answerKeys": [
        "alif",
        "الف"
    ],
    "weakNext": {
        "en": "Revise Urdu letters with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Urdu letters دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Urdu letters دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Urdu letters educational diagram",
        "description": "Age-appropriate educational visual for Urdu letters",
        "visual": "ا",
        "source": "local-curriculum"
    }
},
{
    "id": "english-alphabet",
    "keys": [
        "english alphabet",
        "abc"
    ],
    "className": "1",
    "subject": "English",
    "chapter": "Alphabet",
    "page": "5",
    "topic": "English alphabet",
    "label": "Class 1 / English / English alphabet",
    "en": "The English alphabet has 26 letters, from A to Z.",
    "ur": "انگریزی حروف 26 ہوتے ہیں، A سے Z تک۔",
    "pa": "انگریزی حرف 26 ہوندے نیں، A توں Z تک۔",
    "example": {
        "en": "Example: A is for apple and B is for book.",
        "ur": "مثال: A سے apple اور B سے book۔",
        "pa": "مثال: A توں apple تے B توں book۔"
    },
    "check": {
        "en": "How many letters are in the English alphabet?",
        "ur": "انگریزی حروف کتنے ہوتے ہیں؟",
        "pa": "انگریزی حرف کنے ہوندے نیں؟"
    },
    "answerKeys": [
        "26"
    ],
    "weakNext": {
        "en": "Revise English alphabet with the example, then try the check question again.",
        "ur": "مثال کے ساتھ English alphabet دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال English alphabet دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "English alphabet educational diagram",
        "description": "Age-appropriate educational visual for English alphabet",
        "visual": "🔤",
        "source": "local-curriculum"
    }
},
{
    "id": "animals",
    "keys": [
        "animals",
        "جانور"
    ],
    "className": "2",
    "subject": "Science",
    "chapter": "Animals",
    "page": "20",
    "topic": "Animals",
    "label": "Class 2 / Science / Animals",
    "en": "Animals need food, water and a safe home. Some eat plants and some eat meat.",
    "ur": "جانوروں کو خوراک، پانی اور محفوظ گھر چاہیے۔ کچھ پودے کھاتے ہیں اور کچھ گوشت۔",
    "pa": "جانوراں نوں خوراک، پانی تے محفوظ گھر چاہیدا اے۔ کجھ پودے کھاندے نیں تے کجھ گوشت۔",
    "example": {
        "en": "Example: a cow eats grass and a lion eats meat.",
        "ur": "مثال: گائے گھاس کھاتی ہے اور شیر گوشت کھاتا ہے۔",
        "pa": "مثال: گاں گھاہ کھاندی اے تے شیر گوشت کھاندا اے۔"
    },
    "check": {
        "en": "What do animals need to live?",
        "ur": "جانوروں کو زندہ رہنے کے لیے کیا چاہیے؟",
        "pa": "جانوراں نوں جیوندے رہن لئی کی چاہیدا اے؟"
    },
    "answerKeys": [
        "food",
        "water",
        "خوراک",
        "پانی"
    ],
    "weakNext": {
        "en": "Revise Animals with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Animals دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Animals دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Animals educational diagram",
        "description": "Age-appropriate educational visual for Animals",
        "visual": "🦁",
        "source": "local-curriculum"
    }
},
{
    "id": "kindness",
    "keys": [
        "kindness",
        "مہربانی",
        "اخلاق"
    ],
    "className": "3",
    "subject": "Islamiat",
    "chapter": "Akhlaq",
    "page": "15",
    "topic": "Kindness and honesty",
    "label": "Class 3 / Islamiat / Kindness and honesty",
    "en": "Good character means being kind, honest and helping others. Always speak the truth.",
    "ur": "اچھا اخلاق مہربانی، سچائی اور دوسروں کی مدد ہے۔ ہمیشہ سچ بولو۔",
    "pa": "چنگا اخلاق مہربانی، سچائی تے دوجیاں دی مدد اے۔ ہمیشہ سچ بولو۔",
    "example": {
        "en": "Example: sharing your pencil with a friend is kindness.",
        "ur": "مثال: دوست کو پنسل دینا مہربانی ہے۔",
        "pa": "مثال: دوست نوں پنسل دینا مہربانی اے۔"
    },
    "check": {
        "en": "Should we always speak the truth?",
        "ur": "کیا ہمیں ہمیشہ سچ بولنا چاہیے؟",
        "pa": "کی سانوں ہمیشہ سچ بولنا چاہیدا اے؟"
    },
    "answerKeys": [
        "yes",
        "ہاں",
        "جی"
    ],
    "weakNext": {
        "en": "Revise Kindness and honesty with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Kindness and honesty دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Kindness and honesty دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Kindness and honesty educational diagram",
        "description": "Age-appropriate educational visual for Kindness and honesty",
        "visual": "🤲",
        "source": "local-curriculum"
    }
},
{
    "id": "division",
    "keys": [
        "division",
        "divide",
        "تقسیم"
    ],
    "className": "4",
    "subject": "Maths",
    "chapter": "Division",
    "page": "60",
    "topic": "Division",
    "label": "Class 4 / Maths / Division",
    "en": "Division means sharing equally. 12 divided by 3 is 4, because 3 groups of 4 make 12.",
    "ur": "تقسیم کا مطلب برابر بانٹنا ہے۔ 12 تقسیم 3 برابر 4 ہے، کیونکہ 4 کے 3 گروہ 12 بنتے ہیں۔",
    "pa": "تقسیم دا مطلب برابر ونڈنا اے۔ 12 تقسیم 3 برابر 4 اے، کیوں جے 4 دے 3 گروہ 12 بندے نیں۔",
    "example": {
        "en": "Example: 10 sweets shared by 2 children gives 5 each.",
        "ur": "مثال: 10 مٹھائیاں 2 بچوں میں بانٹیں تو ہر ایک کو 5 ملیں گی۔",
        "pa": "مثال: 10 مٹھائیاں 2 بچیاں وچ ونڈو تے ہر اک نوں 5 ملن گیاں۔"
    },
    "check": {
        "en": "What is 15 divided by 5?",
        "ur": "15 تقسیم 5 کتنا ہے؟",
        "pa": "15 تقسیم 5 کنا اے؟"
    },
    "answerKeys": [
        "3"
    ],
    "weakNext": {
        "en": "Revise Division with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Division دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Division دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Division educational diagram",
        "description": "Age-appropriate educational visual for Division",
        "visual": "➗",
        "source": "local-curriculum"
    }
},
{
    "id": "adjective",
    "keys": [
        "adjective",
        "صفت"
    ],
    "className": "5",
    "subject": "English",
    "chapter": "Grammar",
    "page": "31",
    "topic": "Adjective",
    "label": "Class 5 / English / Adjective",
    "en": "An adjective describes a noun, like big, red or happy.",
    "ur": "صفت اسم کی خوبی بتاتی ہے، جیسے بڑا، سرخ یا خوش۔",
    "pa": "صفت اسم دی خوبی دسدی اے، جیویں وڈا، لال یا خوش۔",
    "example": {
        "en": "Example: in 'a red apple', red is the adjective.",
        "ur": "مثال: 'سرخ سیب' میں سرخ صفت ہے۔",
        "pa": "مثال: 'لال سیب' وچ لال صفت اے۔"
    },
    "check": {
        "en": "In 'a big house', which word is the adjective?",
        "ur": "'بڑا گھر' میں صفت کون سا لفظ ہے؟",
        "pa": "'وڈا گھر' وچ صفت کون جیا لفظ اے؟"
    },
    "answerKeys": [
        "big",
        "بڑا",
        "وڈا"
    ],
    "weakNext": {
        "en": "Revise Adjective with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Adjective دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Adjective دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Adjective educational diagram",
        "description": "Age-appropriate educational visual for Adjective",
        "visual": "🌈",
        "source": "local-curriculum"
    }
},
{
    "id": "maps",
    "keys": [
        "map",
        "maps",
        "نقشہ"
    ],
    "className": "5",
    "subject": "Social Studies",
    "chapter": "Maps",
    "page": "28",
    "topic": "Maps and directions",
    "label": "Class 5 / Social Studies / Maps and directions",
    "en": "A map shows places from above. North is usually at the top of a map.",
    "ur": "نقشہ جگہوں کو اوپر سے دکھاتا ہے۔ شمال عام طور پر نقشے کے اوپر ہوتا ہے۔",
    "pa": "نقشہ تھاواں نوں اتوں وکھاندا اے۔ شمال عام طور تے نقشے دے اتے ہوندا اے۔",
    "example": {
        "en": "Example: find your city on a map of Pakistan.",
        "ur": "مثال: پاکستان کے نقشے پر اپنا شہر تلاش کریں۔",
        "pa": "مثال: پاکستان دے نقشے اتے اپنا شہر لبھو۔"
    },
    "check": {
        "en": "Which direction is usually at the top of a map?",
        "ur": "نقشے کے اوپر عام طور پر کون سی سمت ہوتی ہے؟",
        "pa": "نقشے دے اتے عام طور تے کون جئی سمت ہوندی اے؟"
    },
    "answerKeys": [
        "north",
        "شمال"
    ],
    "weakNext": {
        "en": "Revise Maps and directions with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Maps and directions دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Maps and directions دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Maps and directions educational diagram",
        "description": "Age-appropriate educational visual for Maps and directions",
        "visual": "🗺️",
        "source": "local-curriculum"
    }
},
{
    "id": "decimals",
    "keys": [
        "decimal",
        "اعشاریہ"
    ],
    "className": "6",
    "subject": "Maths",
    "chapter": "Decimals",
    "page": "74",
    "topic": "Decimals",
    "label": "Class 6 / Maths / Decimals",
    "en": "A decimal point separates whole numbers from parts. 2.5 means 2 and a half.",
    "ur": "اعشاری نقطہ پورے عدد کو حصے سے الگ کرتا ہے۔ 2.5 کا مطلب 2 اور آدھا ہے۔",
    "pa": "اعشاری نقطہ پورے عدد نوں حصے توں وکھ کردا اے۔ 2.5 دا مطلب 2 تے ادھا اے۔",
    "example": {
        "en": "Example: 0.5 is the same as half, 1/2.",
        "ur": "مثال: 0.5 آدھے یعنی 1/2 کے برابر ہے۔",
        "pa": "مثال: 0.5 ادھے یعنی 1/2 دے برابر اے۔"
    },
    "check": {
        "en": "What is 0.5 as a fraction?",
        "ur": "0.5 کسر میں کیا ہے؟",
        "pa": "0.5 کسر وچ کی اے؟"
    },
    "answerKeys": [
        "1/2",
        "half",
        "آدھا"
    ],
    "weakNext": {
        "en": "Revise Decimals with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Decimals دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Decimals دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Decimals educational diagram",
        "description": "Age-appropriate educational visual for Decimals",
        "visual": "🔢",
        "source": "local-curriculum"
    }
},
{
    "id": "internet-safety",
    "keys": [
        "internet safety",
        "online safety",
        "انٹرنیٹ حفاظت"
    ],
    "className": "6",
    "subject": "Computer",
    "chapter": "Safety",
    "page": "40",
    "topic": "Internet safety",
    "label": "Class 6 / Computer / Internet safety",
    "en": "Never share your name, photo, school or password with strangers online. Tell a parent if something feels wrong.",
    "ur": "آن لائن اجنبیوں کو اپنا نام، تصویر، اسکول یا پاس ورڈ نہ بتائیں۔ کچھ غلط لگے تو والدین کو بتائیں۔",
    "pa": "آن لائن اجنبیاں نوں اپنا ناں، تصویر، اسکول یا پاس ورڈ نہ دسو۔ کجھ غلط لگے تے ماں پیو نوں دسو۔",
    "example": {
        "en": "Example: if a stranger asks for your photo, do not send it and tell your parent.",
        "ur": "مثال: اجنبی تصویر مانگے تو نہ بھیجیں اور والدین کو بتائیں۔",
        "pa": "مثال: اجنبی تصویر منگے تے نہ بھیجو تے ماں پیو نوں دسو۔"
    },
    "check": {
        "en": "Should you share your password online?",
        "ur": "کیا پاس ورڈ آن لائن بتانا چاہیے؟",
        "pa": "کی پاس ورڈ آن لائن دسنا چاہیدا اے؟"
    },
    "answerKeys": [
        "no",
        "نہیں",
        "نئیں"
    ],
    "weakNext": {
        "en": "Revise Internet safety with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Internet safety دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Internet safety دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Internet safety educational diagram",
        "description": "Age-appropriate educational visual for Internet safety",
        "visual": "🛡️",
        "source": "local-curriculum"
    }
},
{
    "id": "electricity",
    "keys": [
        "electricity",
        "بجلی"
    ],
    "className": "7",
    "subject": "Science",
    "chapter": "Electricity",
    "page": "88",
    "topic": "Electricity",
    "label": "Class 7 / Science / Electricity",
    "en": "Electricity flows in a complete circuit. A switch opens or closes the circuit.",
    "ur": "بجلی مکمل سرکٹ میں بہتی ہے۔ سوئچ سرکٹ کو کھولتا یا بند کرتا ہے۔",
    "pa": "بجلی مکمل سرکٹ وچ وگدی اے۔ سوئچ سرکٹ نوں کھولدا یا بند کردا اے۔",
    "example": {
        "en": "Example: a torch lights only when its switch completes the circuit.",
        "ur": "مثال: ٹارچ تب جلتی ہے جب سوئچ سرکٹ مکمل کرے۔",
        "pa": "مثال: ٹارچ تد بلدی اے جد سوئچ سرکٹ مکمل کرے۔"
    },
    "check": {
        "en": "What must a circuit be for a bulb to light?",
        "ur": "بلب جلنے کے لیے سرکٹ کیسا ہونا چاہیے؟",
        "pa": "بلب بلن لئی سرکٹ کیہو جیا ہونا چاہیدا اے؟"
    },
    "answerKeys": [
        "complete",
        "closed",
        "مکمل"
    ],
    "weakNext": {
        "en": "Revise Electricity with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Electricity دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Electricity دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Electricity educational diagram",
        "description": "Age-appropriate educational visual for Electricity",
        "visual": "💡",
        "source": "local-curriculum"
    }
},
{
    "id": "essay",
    "keys": [
        "essay",
        "مضمون"
    ],
    "className": "7",
    "subject": "English",
    "chapter": "Writing",
    "page": "52",
    "topic": "Essay writing",
    "label": "Class 7 / English / Essay writing",
    "en": "An essay has an introduction, body paragraphs and a conclusion.",
    "ur": "مضمون میں تعارف، درمیانی پیراگراف اور نتیجہ ہوتا ہے۔",
    "pa": "مضمون وچ تعارف، وچلے پیراگراف تے نتیجہ ہوندا اے۔",
    "example": {
        "en": "Example: first write what your topic is, then details, then your ending thought.",
        "ur": "مثال: پہلے موضوع، پھر تفصیل، آخر میں اپنا خیال لکھیں۔",
        "pa": "مثال: پہلاں موضوع، فیر تفصیل، آخر وچ اپنا خیال لکھو۔"
    },
    "check": {
        "en": "What are the three parts of an essay?",
        "ur": "مضمون کے تین حصے کون سے ہیں؟",
        "pa": "مضمون دے تن حصے کون جئے نیں؟"
    },
    "answerKeys": [
        "introduction",
        "body",
        "conclusion",
        "تعارف"
    ],
    "weakNext": {
        "en": "Revise Essay writing with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Essay writing دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Essay writing دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Essay writing educational diagram",
        "description": "Age-appropriate educational visual for Essay writing",
        "visual": "✍️",
        "source": "local-curriculum"
    }
},
{
    "id": "ratio",
    "keys": [
        "ratio",
        "تناسب"
    ],
    "className": "7",
    "subject": "Maths",
    "chapter": "Ratio",
    "page": "96",
    "topic": "Ratio",
    "label": "Class 7 / Maths / Ratio",
    "en": "A ratio compares two quantities. 2:3 means 2 parts to 3 parts.",
    "ur": "تناسب دو مقداروں کا موازنہ ہے۔ 2:3 کا مطلب 2 حصے اور 3 حصے ہے۔",
    "pa": "تناسب دو مقداراں دا موازنہ اے۔ 2:3 دا مطلب 2 حصے تے 3 حصے اے۔",
    "example": {
        "en": "Example: 2 cups rice to 3 cups water is a 2:3 ratio.",
        "ur": "مثال: 2 کپ چاول اور 3 کپ پانی کا تناسب 2:3 ہے۔",
        "pa": "مثال: 2 کپ چاول تے 3 کپ پانی دا تناسب 2:3 اے۔"
    },
    "check": {
        "en": "In 4:5, how many parts are there in total?",
        "ur": "4:5 میں کل کتنے حصے ہیں؟",
        "pa": "4:5 وچ کل کنے حصے نیں؟"
    },
    "answerKeys": [
        "9"
    ],
    "weakNext": {
        "en": "Revise Ratio with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Ratio دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Ratio دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Ratio educational diagram",
        "description": "Age-appropriate educational visual for Ratio",
        "visual": "⚖️",
        "source": "local-curriculum"
    }
},
{
    "id": "geography-pakistan",
    "keys": [
        "pakistan geography",
        "پاکستان جغرافیہ"
    ],
    "className": "7",
    "subject": "Social Studies",
    "chapter": "Pakistan",
    "page": "64",
    "topic": "Geography of Pakistan",
    "label": "Class 7 / Social Studies / Geography of Pakistan",
    "en": "Pakistan has mountains in the north, plains in Punjab and Sindh, and a coast on the Arabian Sea.",
    "ur": "پاکستان کے شمال میں پہاڑ، پنجاب اور سندھ میں میدان اور بحیرہ عرب کا ساحل ہے۔",
    "pa": "پاکستان دے شمال وچ پہاڑ، پنجاب تے سندھ وچ میدان تے بحیرہ عرب دا ساحل اے۔",
    "example": {
        "en": "Example: the Indus river flows through Pakistan to the sea.",
        "ur": "مثال: دریائے سندھ پاکستان سے بہہ کر سمندر تک جاتا ہے۔",
        "pa": "مثال: دریائے سندھ پاکستان توں وگ کے سمندر تک جاندا اے۔"
    },
    "check": {
        "en": "Which sea is on Pakistan's coast?",
        "ur": "پاکستان کے ساحل پر کون سا سمندر ہے؟",
        "pa": "پاکستان دے ساحل اتے کون جیا سمندر اے؟"
    },
    "answerKeys": [
        "arabian",
        "عرب"
    ],
    "weakNext": {
        "en": "Revise Geography of Pakistan with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Geography of Pakistan دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Geography of Pakistan دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Geography of Pakistan educational diagram",
        "description": "Age-appropriate educational visual for Geography of Pakistan",
        "visual": "🇵🇰",
        "source": "local-curriculum"
    }
},
{
    "id": "cells",
    "keys": [
        "cell",
        "cells",
        "خلیہ"
    ],
    "className": "8",
    "subject": "Science",
    "chapter": "Biology",
    "page": "70",
    "topic": "Cells",
    "label": "Class 8 / Science / Cells",
    "en": "The cell is the smallest unit of life. Plant cells have a cell wall; animal cells do not.",
    "ur": "خلیہ زندگی کی سب سے چھوٹی اکائی ہے۔ پودوں کے خلیوں میں دیوار ہوتی ہے، جانوروں کے خلیوں میں نہیں۔",
    "pa": "خلیہ زندگی دی سب توں چھوٹی اکائی اے۔ پودیاں دے خلیاں وچ کندھ ہوندی اے، جانوراں دے خلیاں وچ نئیں۔",
    "example": {
        "en": "Example: onion skin under a microscope shows many small cells.",
        "ur": "مثال: خوردبین میں پیاز کی جھلی میں بہت سے چھوٹے خلیے نظر آتے ہیں۔",
        "pa": "مثال: خوردبین وچ پیاز دی جھلی وچ بہت سارے چھوٹے خلیے وکھدے نیں۔"
    },
    "check": {
        "en": "What is the smallest unit of life?",
        "ur": "زندگی کی سب سے چھوٹی اکائی کیا ہے؟",
        "pa": "زندگی دی سب توں چھوٹی اکائی کی اے؟"
    },
    "answerKeys": [
        "cell",
        "خلیہ"
    ],
    "weakNext": {
        "en": "Revise Cells with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Cells دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Cells دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Cells educational diagram",
        "description": "Age-appropriate educational visual for Cells",
        "visual": "🔬",
        "source": "local-curriculum"
    }
},
{
    "id": "loops",
    "keys": [
        "loop",
        "loops",
        "coding"
    ],
    "className": "8",
    "subject": "Computer",
    "chapter": "Programming",
    "page": "58",
    "topic": "Coding loops",
    "label": "Class 8 / Computer / Coding loops",
    "en": "A loop repeats steps. Instead of writing 'move' 10 times, a loop can repeat it 10 times.",
    "ur": "لوپ قدم دہراتا ہے۔ 'چلو' 10 بار لکھنے کے بجائے لوپ اسے 10 بار دہرا سکتا ہے۔",
    "pa": "لوپ قدم دہراندا اے۔ 'چلو' 10 وار لکھن دی بجائے لوپ اوہنوں 10 وار دہرا سکدا اے۔",
    "example": {
        "en": "Example: a loop can draw a square by repeating move-and-turn 4 times.",
        "ur": "مثال: لوپ چلنا اور مڑنا 4 بار دہرا کر مربع بنا سکتا ہے۔",
        "pa": "مثال: لوپ چلنا تے مڑنا 4 وار دہرا کے مربع بنا سکدا اے۔"
    },
    "check": {
        "en": "What does a loop do?",
        "ur": "لوپ کیا کرتا ہے؟",
        "pa": "لوپ کی کردا اے؟"
    },
    "answerKeys": [
        "repeat",
        "دہراتا"
    ],
    "weakNext": {
        "en": "Revise Coding loops with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Coding loops دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Coding loops دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Coding loops educational diagram",
        "description": "Age-appropriate educational visual for Coding loops",
        "visual": "🔁",
        "source": "local-curriculum"
    }
},
{
    "id": "paragraph-urdu",
    "keys": [
        "urdu paragraph",
        "اردو پیراگراف"
    ],
    "className": "6",
    "subject": "Urdu",
    "chapter": "Writing",
    "page": "45",
    "topic": "Urdu paragraph writing",
    "label": "Class 6 / Urdu / Urdu paragraph writing",
    "en": "A good paragraph has one main idea, supporting sentences and a clear ending.",
    "ur": "اچھے پیراگراف میں ایک مرکزی خیال، مددگار جملے اور واضح اختتام ہوتا ہے۔",
    "pa": "چنگے پیراگراف وچ اک مرکزی خیال، مددگار جملے تے واضح اختتام ہوندا اے۔",
    "example": {
        "en": "Example: write about your school: name, classes, teachers, why you like it.",
        "ur": "مثال: اپنے اسکول پر لکھیں: نام، کلاسیں، استاد، کیوں پسند ہے۔",
        "pa": "مثال: اپنے اسکول اتے لکھو: ناں، کلاساں، استاد، کیوں پسند اے۔"
    },
    "check": {
        "en": "How many main ideas should one paragraph have?",
        "ur": "ایک پیراگراف میں مرکزی خیال کتنے ہونے چاہئیں؟",
        "pa": "اک پیراگراف وچ مرکزی خیال کنے ہون چاہیدے نیں؟"
    },
    "answerKeys": [
        "one",
        "1",
        "ایک",
        "اک"
    ],
    "weakNext": {
        "en": "Revise Urdu paragraph writing with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Urdu paragraph writing دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Urdu paragraph writing دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Urdu paragraph writing educational diagram",
        "description": "Age-appropriate educational visual for Urdu paragraph writing",
        "visual": "📝",
        "source": "local-curriculum"
    }
},
{
    "id": "periodic-table",
    "keys": [
        "periodic table",
        "عناصر"
    ],
    "className": "9",
    "subject": "Science",
    "chapter": "Chemistry",
    "page": "102",
    "topic": "Periodic table",
    "label": "Class 9 / Science / Periodic table",
    "en": "The periodic table arranges elements by atomic number. Hydrogen is number 1.",
    "ur": "دوری جدول عناصر کو ایٹمی نمبر سے ترتیب دیتی ہے۔ ہائیڈروجن نمبر 1 ہے۔",
    "pa": "دوری جدول عنصراں نوں ایٹمی نمبر نال ترتیب دیندی اے۔ ہائیڈروجن نمبر 1 اے۔",
    "example": {
        "en": "Example: oxygen is element 8 and carbon is element 6.",
        "ur": "مثال: آکسیجن عنصر 8 اور کاربن عنصر 6 ہے۔",
        "pa": "مثال: آکسیجن عنصر 8 تے کاربن عنصر 6 اے۔"
    },
    "check": {
        "en": "Which element is number 1?",
        "ur": "نمبر 1 عنصر کون سا ہے؟",
        "pa": "نمبر 1 عنصر کون جیا اے؟"
    },
    "answerKeys": [
        "hydrogen",
        "ہائیڈروجن"
    ],
    "weakNext": {
        "en": "Revise Periodic table with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Periodic table دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Periodic table دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Periodic table educational diagram",
        "description": "Age-appropriate educational visual for Periodic table",
        "visual": "🧪",
        "source": "local-curriculum"
    }
},
{
    "id": "binary",
    "keys": [
        "binary",
        "بائنری"
    ],
    "className": "9",
    "subject": "Computer",
    "chapter": "Number systems",
    "page": "36",
    "topic": "Binary numbers",
    "label": "Class 9 / Computer / Binary numbers",
    "en": "Computers use binary: only 0 and 1. Binary 101 means 5 in decimal.",
    "ur": "کمپیوٹر بائنری استعمال کرتا ہے: صرف 0 اور 1۔ بائنری 101 اعشاری میں 5 ہے۔",
    "pa": "کمپیوٹر بائنری ورتدا اے: صرف 0 تے 1۔ بائنری 101 اعشاری وچ 5 اے۔",
    "example": {
        "en": "Example: binary 10 means 2, and binary 11 means 3.",
        "ur": "مثال: بائنری 10 کا مطلب 2 اور 11 کا مطلب 3 ہے۔",
        "pa": "مثال: بائنری 10 دا مطلب 2 تے 11 دا مطلب 3 اے۔"
    },
    "check": {
        "en": "What is binary 101 in decimal?",
        "ur": "بائنری 101 اعشاری میں کیا ہے؟",
        "pa": "بائنری 101 اعشاری وچ کی اے؟"
    },
    "answerKeys": [
        "5"
    ],
    "weakNext": {
        "en": "Revise Binary numbers with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Binary numbers دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Binary numbers دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Binary numbers educational diagram",
        "description": "Age-appropriate educational visual for Binary numbers",
        "visual": "💻",
        "source": "local-curriculum"
    }
},
{
    "id": "trigonometry",
    "keys": [
        "trigonometry",
        "مثلثیات"
    ],
    "className": "10",
    "subject": "Maths",
    "chapter": "Trigonometry",
    "page": "140",
    "topic": "Trigonometry basics",
    "label": "Class 10 / Maths / Trigonometry basics",
    "en": "In a right triangle, sine = opposite/hypotenuse and cosine = adjacent/hypotenuse.",
    "ur": "قائمہ مثلث میں سائن = مقابل/وتر اور کوسائن = ملحقہ/وتر ہوتا ہے۔",
    "pa": "قائمہ مثلث وچ سائن = مقابل/وتر تے کوسائن = ملحقہ/وتر ہوندا اے۔",
    "example": {
        "en": "Example: if opposite is 3 and hypotenuse is 5, sine is 3/5.",
        "ur": "مثال: مقابل 3 اور وتر 5 ہو تو سائن 3/5 ہے۔",
        "pa": "مثال: مقابل 3 تے وتر 5 ہووے تے سائن 3/5 اے۔"
    },
    "check": {
        "en": "Sine equals opposite divided by what?",
        "ur": "سائن مقابل تقسیم کس کے برابر ہے؟",
        "pa": "سائن مقابل تقسیم کس دے برابر اے؟"
    },
    "answerKeys": [
        "hypotenuse",
        "وتر"
    ],
    "weakNext": {
        "en": "Revise Trigonometry basics with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Trigonometry basics دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Trigonometry basics دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Trigonometry basics educational diagram",
        "description": "Age-appropriate educational visual for Trigonometry basics",
        "visual": "📐",
        "source": "local-curriculum"
    }
},
{
    "id": "functions",
    "keys": [
        "function",
        "functions",
        "فنکشن"
    ],
    "className": "11",
    "subject": "Maths",
    "chapter": "Functions",
    "page": "22",
    "topic": "Functions",
    "label": "Class 11 / Maths / Functions",
    "en": "A function gives exactly one output for each input. f(x)=2x gives f(3)=6.",
    "ur": "فنکشن ہر ان پٹ کے لیے ایک ہی آؤٹ پٹ دیتا ہے۔ f(x)=2x میں f(3)=6 ہے۔",
    "pa": "فنکشن ہر ان پٹ لئی اک ای آؤٹ پٹ دیندا اے۔ f(x)=2x وچ f(3)=6 اے۔",
    "example": {
        "en": "Example: a vending machine: one button gives one fixed item.",
        "ur": "مثال: وینڈنگ مشین میں ایک بٹن سے ایک مقرر چیز ملتی ہے۔",
        "pa": "مثال: وینڈنگ مشین وچ اک بٹن توں اک مقرر چیز ملدی اے۔"
    },
    "check": {
        "en": "If f(x)=x+4, what is f(5)?",
        "ur": "اگر f(x)=x+4 ہو تو f(5) کیا ہے؟",
        "pa": "جے f(x)=x+4 ہووے تے f(5) کی اے؟"
    },
    "answerKeys": [
        "9"
    ],
    "weakNext": {
        "en": "Revise Functions with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Functions دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Functions دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Functions educational diagram",
        "description": "Age-appropriate educational visual for Functions",
        "visual": "📈",
        "source": "local-curriculum"
    }
},
{
    "id": "mole",
    "keys": [
        "mole concept",
        "مول"
    ],
    "className": "11",
    "subject": "Science",
    "chapter": "Chemistry",
    "page": "48",
    "topic": "The mole",
    "label": "Class 11 / Science / The mole",
    "en": "One mole contains 6.022 x 10^23 particles. It lets chemists count atoms by weighing.",
    "ur": "ایک مول میں 6.022 x 10^23 ذرات ہوتے ہیں۔ اس سے کیمیا دان وزن سے ایٹم گنتے ہیں۔",
    "pa": "اک مول وچ 6.022 x 10^23 ذرے ہوندے نیں۔ اس نال کیمیا دان وزن نال ایٹم گندے نیں۔",
    "example": {
        "en": "Example: 18 grams of water is about one mole of water.",
        "ur": "مثال: 18 گرام پانی تقریباً ایک مول پانی ہے۔",
        "pa": "مثال: 18 گرام پانی تقریباً اک مول پانی اے۔"
    },
    "check": {
        "en": "How many particles are in one mole?",
        "ur": "ایک مول میں کتنے ذرات ہوتے ہیں؟",
        "pa": "اک مول وچ کنے ذرے ہوندے نیں؟"
    },
    "answerKeys": [
        "6.022",
        "10^23"
    ],
    "weakNext": {
        "en": "Revise The mole with the example, then try the check question again.",
        "ur": "مثال کے ساتھ The mole دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال The mole دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "The mole educational diagram",
        "description": "Age-appropriate educational visual for The mole",
        "visual": "⚗️",
        "source": "local-curriculum"
    }
},
{
    "id": "comprehension",
    "keys": [
        "comprehension",
        "تفہیم"
    ],
    "className": "12",
    "subject": "English",
    "chapter": "Reading",
    "page": "30",
    "topic": "Reading comprehension",
    "label": "Class 12 / English / Reading comprehension",
    "en": "In comprehension, read the passage first, find evidence in the text, then answer in your own words.",
    "ur": "تفہیم میں پہلے عبارت پڑھیں، متن سے ثبوت تلاش کریں، پھر اپنے الفاظ میں جواب دیں۔",
    "pa": "تفہیم وچ پہلاں عبارت پڑھو، متن توں ثبوت لبھو، فیر اپنے لفظاں وچ جواب دیو۔",
    "example": {
        "en": "Example: if asked why Ali was happy, quote the line that shows his happiness.",
        "ur": "مثال: علی خوش کیوں تھا، وہ سطر دکھائیں جو اس کی خوشی بتائے۔",
        "pa": "مثال: علی خوش کیوں سی، اوہ سطر وکھاؤ جیہڑی اوہدی خوشی دسے۔"
    },
    "check": {
        "en": "Where should comprehension answers come from?",
        "ur": "تفہیم کے جواب کہاں سے آنے چاہئیں؟",
        "pa": "تفہیم دے جواب کتھوں آنے چاہیدے نیں؟"
    },
    "answerKeys": [
        "text",
        "passage",
        "متن",
        "عبارت"
    ],
    "weakNext": {
        "en": "Revise Reading comprehension with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Reading comprehension دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Reading comprehension دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Reading comprehension educational diagram",
        "description": "Age-appropriate educational visual for Reading comprehension",
        "visual": "📖",
        "source": "local-curriculum"
    }
},
{
    "id": "urdu-adab",
    "keys": [
        "urdu adab",
        "اردو ادب"
    ],
    "className": "12",
    "subject": "Urdu",
    "chapter": "Literature",
    "page": "66",
    "topic": "Urdu literature",
    "label": "Class 12 / Urdu / Urdu literature",
    "en": "Urdu literature includes poetry and prose. Iqbal's poetry teaches selfhood, effort and hope.",
    "ur": "اردو ادب میں شاعری اور نثر شامل ہے۔ اقبال کی شاعری خودی، محنت اور امید سکھاتی ہے۔",
    "pa": "اردو ادب وچ شاعری تے نثر شامل اے۔ اقبال دی شاعری خودی، محنت تے امید سکھاندی اے۔",
    "example": {
        "en": "Example: Iqbal urges young people to rise through effort and character.",
        "ur": "مثال: اقبال نوجوانوں کو محنت اور کردار سے اٹھنے کی ترغیب دیتے ہیں۔",
        "pa": "مثال: اقبال نوجواناں نوں محنت تے کردار نال اٹھن دی ترغیب دیندے نیں۔"
    },
    "check": {
        "en": "What does Iqbal's poetry teach?",
        "ur": "اقبال کی شاعری کیا سکھاتی ہے؟",
        "pa": "اقبال دی شاعری کی سکھاندی اے؟"
    },
    "answerKeys": [
        "effort",
        "hope",
        "محنت",
        "امید"
    ],
    "weakNext": {
        "en": "Revise Urdu literature with the example, then try the check question again.",
        "ur": "مثال کے ساتھ Urdu literature دوبارہ پڑھیں، پھر جانچ والا سوال دوبارہ کوشش کریں۔",
        "pa": "مثال نال Urdu literature دوبارہ پڑھو، فیر جانچ والا سوال دوبارہ کوشش کرو۔"
    },
    "media": {
        "kind": "photo",
        "educational": true,
        "ageAppropriate": true,
        "title": "Urdu literature educational diagram",
        "description": "Age-appropriate educational visual for Urdu literature",
        "visual": "🌙",
        "source": "local-curriculum"
    }
},
{
  "id": "gk-colours",
  "className": "1",
  "subject": "General Knowledge",
  "chapter": "Around Us",
  "page": "1",
  "topic": "Colours around us",
  "label": "Class 1 / General Knowledge / Colours around us",
  "en": "Colours help us name things. The sky looks blue, grass is green, and a ripe mango is yellow.",
  "ur": "رنگ چیزوں کو پہچاننے میں مدد دیتے ہیں۔ آسمان نیلا، گھاس ہری اور پکا آم پیلا ہوتا ہے۔",
  "pa": "رنگ چیزاں پچھانن وچ مدد دیندے نیں۔ اسمان نیلا، گھاہ ہرا تے پکیا امب پیلا ہوندا اے۔",
  "example": {
    "en": "Example: point to something red, then something green.",
    "ur": "مثال: پہلے کسی لال چیز کی طرف اشارہ کریں، پھر ہری چیز کی طرف۔",
    "pa": "مثال: پہلاں کسے لال چیز ول اشارہ کرو، فیر ہری چیز ول۔"
  },
  "check": {
    "en": "What colour is grass?",
    "ur": "گھاس کا رنگ کیا ہوتا ہے؟",
    "pa": "گھاہ دا رنگ کی ہوندا اے؟"
  },
  "keys": [
    "colours around us",
    "general knowledge"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Colours around us with the example, then try again.",
    "ur": "مثال کے ساتھ Colours around us دوبارہ پڑھیں۔",
    "pa": "مثال نال Colours around us دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Colours around us educational diagram",
    "description": "Age-appropriate educational visual for Colours around us",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "nazra-respect",
  "className": "2",
  "subject": "Nazra Quran",
  "chapter": "Respect",
  "page": "1",
  "topic": "Reading with respect",
  "label": "Class 2 / Nazra Quran / Reading with respect",
  "en": "We read the Quran with respect. We sit clean and calm, hold the book gently, and listen to our teacher or parent.",
  "ur": "ہم قرآن احترام سے پڑھتے ہیں۔ ہم صاف اور پرسکون بیٹھتے ہیں، کتاب نرمی سے پکڑتے ہیں اور استاد یا والدین کی بات سنتے ہیں۔",
  "pa": "اساں قرآن احترام نال پڑھدے آں۔ اساں صاف تے سکون نال بیٹھدے آں، کتاب نرمی نال پھڑدے آں تے استاد یا ماں پیو دی گل سندے آں۔",
  "example": {
    "en": "Example: before reading, wash hands and sit in a clean place.",
    "ur": "مثال: پڑھنے سے پہلے ہاتھ دھوئیں اور صاف جگہ بیٹھیں۔",
    "pa": "مثال: پڑھن توں پہلاں ہتھ دھوو تے صاف تھاں بیٹھو۔"
  },
  "check": {
    "en": "How should we hold the book?",
    "ur": "کتاب کیسے پکڑنی چاہیے؟",
    "pa": "کتاب کویں پھڑنی چاہیدی اے؟"
  },
  "keys": [
    "reading with respect",
    "nazra quran"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Reading with respect with the example, then try again.",
    "ur": "مثال کے ساتھ Reading with respect دوبارہ پڑھیں۔",
    "pa": "مثال نال Reading with respect دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Reading with respect educational diagram",
    "description": "Age-appropriate educational visual for Reading with respect",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "health-hands",
  "className": "1",
  "subject": "Health & Physical Education",
  "chapter": "Clean Habits",
  "page": "1",
  "topic": "Wash your hands",
  "label": "Class 1 / Health & Physical Education / Wash your hands",
  "en": "Washing hands with soap keeps germs away. Wash before eating and after playing outside.",
  "ur": "صابن سے ہاتھ دھونے سے جراثیم دور رہتے ہیں۔ کھانے سے پہلے اور باہر کھیلنے کے بعد ہاتھ دھوئیں۔",
  "pa": "صابن نال ہتھ دھون نال جراثیم دور رہندے نیں۔ کھان توں پہلاں تے باہر کھیڈن مگروں ہتھ دھوو۔",
  "example": {
    "en": "Example: sing a short song while you wash, then dry your hands.",
    "ur": "مثال: ہاتھ دھوتے ہوئے چھوٹا سا گیت گائیں، پھر ہاتھ خشک کریں۔",
    "pa": "مثال: ہتھ دھوندیاں نکا جیا گیت گاؤ، فیر ہتھ سکاؤ۔"
  },
  "check": {
    "en": "When should you wash your hands?",
    "ur": "ہاتھ کب دھونے چاہئیں؟",
    "pa": "ہتھ کدوں دھونے چاہیدے نیں؟"
  },
  "keys": [
    "wash your hands",
    "health & physical education"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Wash your hands with the example, then try again.",
    "ur": "مثال کے ساتھ Wash your hands دوبارہ پڑھیں۔",
    "pa": "مثال نال Wash your hands دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Wash your hands educational diagram",
    "description": "Age-appropriate educational visual for Wash your hands",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "art-colours",
  "className": "2",
  "subject": "Art",
  "chapter": "Colours",
  "page": "1",
  "topic": "Mixing colours",
  "label": "Class 2 / Art / Mixing colours",
  "en": "Red, blue and yellow are primary colours. Mixing blue and yellow makes green.",
  "ur": "لال، نیلا اور پیلا بنیادی رنگ ہیں۔ نیلا اور پیلا ملانے سے ہرا رنگ بنتا ہے۔",
  "pa": "لال، نیلا تے پیلا بنیادی رنگ نیں۔ نیلا تے پیلا ملان نال ہرا رنگ بندا اے۔",
  "example": {
    "en": "Example: paint a blue sky and yellow sun; where they mix, you may see green.",
    "ur": "مثال: نیلا آسمان اور پیلا سورج بنائیں؛ جہاں رنگ ملیں وہاں ہرا نظر آ سکتا ہے۔",
    "pa": "مثال: نیلا اسمان تے پیلا سورج بناؤ؛ جتھے رنگ ملن اوتھے ہرا وکھ سکدا اے۔"
  },
  "check": {
    "en": "Blue and yellow mixed make which colour?",
    "ur": "نیلا اور پیلا مل کر کون سا رنگ بناتے ہیں؟",
    "pa": "نیلا تے پیلا مل کے کون جیا رنگ بناندے نیں؟"
  },
  "keys": [
    "mixing colours",
    "art"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Mixing colours with the example, then try again.",
    "ur": "مثال کے ساتھ Mixing colours دوبارہ پڑھیں۔",
    "pa": "مثال نال Mixing colours دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Mixing colours educational diagram",
    "description": "Age-appropriate educational visual for Mixing colours",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "islamiat-salaam",
  "className": "1",
  "subject": "Islamiat",
  "chapter": "Good Manners",
  "page": "1",
  "topic": "Saying Salaam",
  "label": "Class 1 / Islamiat / Saying Salaam",
  "en": "We greet others with Salaam and a smile. Kind words make hearts happy.",
  "ur": "ہم دوسروں کو سلام اور مسکراہٹ سے ملتے ہیں۔ اچھے الفاظ دلوں کو خوش کرتے ہیں۔",
  "pa": "اساں دوجیاں نوں سلام تے مسکراہٹ نال ملدے آں۔ چنگے لفظ دلاں نوں خوش کردے نیں۔",
  "example": {
    "en": "Example: say Salaam to your teacher when you enter class.",
    "ur": "مثال: کلاس میں داخل ہوتے وقت استاد کو سلام کریں۔",
    "pa": "مثال: کلاس وچ آندیاں استاد نوں سلام کرو۔"
  },
  "check": {
    "en": "How do we greet others?",
    "ur": "ہم دوسروں سے کیسے ملتے ہیں؟",
    "pa": "اساں دوجیاں نوں کویں ملدے آں؟"
  },
  "keys": [
    "saying salaam",
    "islamiat"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Saying Salaam with the example, then try again.",
    "ur": "مثال کے ساتھ Saying Salaam دوبارہ پڑھیں۔",
    "pa": "مثال نال Saying Salaam دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Saying Salaam educational diagram",
    "description": "Age-appropriate educational visual for Saying Salaam",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "nazra-letters",
  "className": "4",
  "subject": "Nazra Quran",
  "chapter": "Reading",
  "page": "1",
  "topic": "Reading slowly and clearly",
  "label": "Class 4 / Nazra Quran / Reading slowly and clearly",
  "en": "In Nazra reading we read each word slowly and clearly. If a word is hard, we ask our teacher and try again.",
  "ur": "ناظرہ پڑھنے میں ہم ہر لفظ آہستہ اور صاف پڑھتے ہیں۔ اگر کوئی لفظ مشکل ہو تو استاد سے پوچھ کر دوبارہ کوشش کرتے ہیں۔",
  "pa": "ناظرہ پڑھن وچ اساں ہر لفظ ہولی تے صاف پڑھدے آں۔ جے کوئی لفظ اوکھا ہووے تے استاد کولوں پچھ کے فیر کوشش کردے آں۔",
  "example": {
    "en": "Example: read one line, stop, then read it again more clearly.",
    "ur": "مثال: ایک سطر پڑھیں، رکیں، پھر اسے زیادہ صاف پڑھیں۔",
    "pa": "مثال: اک سطر پڑھو، رکو، فیر اوہنوں ہور صاف پڑھو۔"
  },
  "check": {
    "en": "What do we do if a word is hard?",
    "ur": "اگر کوئی لفظ مشکل ہو تو کیا کرتے ہیں؟",
    "pa": "جے کوئی لفظ اوکھا ہووے تے کی کردے آں؟"
  },
  "keys": [
    "reading slowly and clearly",
    "nazra quran"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Reading slowly and clearly with the example, then try again.",
    "ur": "مثال کے ساتھ Reading slowly and clearly دوبارہ پڑھیں۔",
    "pa": "مثال نال Reading slowly and clearly دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Reading slowly and clearly educational diagram",
    "description": "Age-appropriate educational visual for Reading slowly and clearly",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "social-neighbourhood",
  "className": "3",
  "subject": "Social Studies",
  "chapter": "My Community",
  "page": "1",
  "topic": "My neighbourhood",
  "label": "Class 3 / Social Studies / My neighbourhood",
  "en": "A neighbourhood is where we live with other families. We keep it clean and help our neighbours.",
  "ur": "محلہ وہ جگہ ہے جہاں ہم دوسرے خاندانوں کے ساتھ رہتے ہیں۔ ہم اسے صاف رکھتے ہیں اور پڑوسیوں کی مدد کرتے ہیں۔",
  "pa": "محلہ اوہ تھاں اے جتھے اساں دوجے ٹبراں نال رہندے آں۔ اساں اوہنوں صاف رکھدے آں تے گوانڈھیاں دی مدد کردے آں۔",
  "example": {
    "en": "Example: throw wrappers in a dustbin, not on the street.",
    "ur": "مثال: ریپر گلی میں نہیں، کوڑے دان میں ڈالیں۔",
    "pa": "مثال: ریپر گلی وچ نہیں، کوڑے دان وچ پاؤ۔"
  },
  "check": {
    "en": "How can you keep your neighbourhood clean?",
    "ur": "آپ اپنے محلے کو صاف کیسے رکھ سکتے ہیں؟",
    "pa": "تسی اپنے محلے نوں صاف کویں رکھ سکدے او؟"
  },
  "keys": [
    "my neighbourhood",
    "social studies"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise My neighbourhood with the example, then try again.",
    "ur": "مثال کے ساتھ My neighbourhood دوبارہ پڑھیں۔",
    "pa": "مثال نال My neighbourhood دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "My neighbourhood educational diagram",
    "description": "Age-appropriate educational visual for My neighbourhood",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "art-shapes",
  "className": "4",
  "subject": "Art",
  "chapter": "Drawing",
  "page": "1",
  "topic": "Drawing with shapes",
  "label": "Class 4 / Art / Drawing with shapes",
  "en": "Circles, squares and triangles can make many drawings. A house can be a square with a triangle roof.",
  "ur": "دائرے، مربع اور مثلث سے بہت سی تصویریں بن سکتی ہیں۔ گھر مربع اور مثلث والی چھت سے بن سکتا ہے۔",
  "pa": "دائرے، مربع تے مثلث نال بہت ساریاں تصویراں بن سکدیاں نیں۔ گھر مربع تے مثلث والی چھت نال بن سکدا اے۔",
  "example": {
    "en": "Example: draw a sun with a circle and lines around it.",
    "ur": "مثال: دائرے اور اس کے گرد لکیروں سے سورج بنائیں۔",
    "pa": "مثال: دائرے تے اوہدے آلے دوالے لکیراں نال سورج بناؤ۔"
  },
  "check": {
    "en": "Which shapes can make a house?",
    "ur": "کون سی شکلیں گھر بنا سکتی ہیں؟",
    "pa": "کون جئیاں شکلاں گھر بنا سکدیاں نیں؟"
  },
  "keys": [
    "drawing with shapes",
    "art"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Drawing with shapes with the example, then try again.",
    "ur": "مثال کے ساتھ Drawing with shapes دوبارہ پڑھیں۔",
    "pa": "مثال نال Drawing with shapes دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Drawing with shapes educational diagram",
    "description": "Age-appropriate educational visual for Drawing with shapes",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "health-food",
  "className": "5",
  "subject": "Health & Physical Education",
  "chapter": "Healthy Food",
  "page": "1",
  "topic": "Balanced food",
  "label": "Class 5 / Health & Physical Education / Balanced food",
  "en": "Balanced food gives energy and helps us grow. Eat grains, vegetables, fruit, milk and protein foods.",
  "ur": "متوازن خوراک توانائی دیتی ہے اور بڑھنے میں مدد کرتی ہے۔ اناج، سبزیاں، پھل، دودھ اور پروٹین والی خوراک کھائیں۔",
  "pa": "متوازن خوراک طاقت دیندی اے تے ودھن وچ مدد کردی اے۔ اناج، سبزیاں، پھل، دودھ تے پروٹین والی خوراک کھاؤ۔",
  "example": {
    "en": "Example: roti, dal, salad and a glass of milk make a balanced meal.",
    "ur": "مثال: روٹی، دال، سلاد اور ایک گلاس دودھ متوازن کھانا ہے۔",
    "pa": "مثال: روٹی، دال، سلاد تے اک گلاس دودھ متوازن کھانا اے۔"
  },
  "check": {
    "en": "Name two foods in a balanced meal.",
    "ur": "متوازن کھانے کی دو چیزیں بتائیں۔",
    "pa": "متوازن کھانے دیاں دو چیزاں دسو۔"
  },
  "keys": [
    "balanced food",
    "health & physical education"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Balanced food with the example, then try again.",
    "ur": "مثال کے ساتھ Balanced food دوبارہ پڑھیں۔",
    "pa": "مثال نال Balanced food دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Balanced food educational diagram",
    "description": "Age-appropriate educational visual for Balanced food",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "regional-punjabi",
  "className": "5",
  "subject": "Regional Language",
  "chapter": "Punjabi",
  "page": "1",
  "topic": "Punjabi greetings",
  "label": "Class 5 / Regional Language / Punjabi greetings",
  "en": "Regional languages are part of our home and culture. In Punjabi-speaking homes, Salaam is common and elders are respected.",
  "ur": "علاقائی زبانیں ہمارے گھر اور ثقافت کا حصہ ہیں۔ پنجابی بولنے والے گھروں میں سلام عام ہے اور بڑوں کا احترام کیا جاتا ہے۔",
  "pa": "علاقائی بولیاں ساڈے گھر تے ثقافت دا حصہ نیں۔ پنجابی بولن والے گھراں وچ سلام عام اے تے وڈیاں دا احترام کیتا جاندا اے۔",
  "example": {
    "en": "Example: ask your parents which words your family uses at home.",
    "ur": "مثال: والدین سے پوچھیں کہ آپ کے گھر میں کون سے الفاظ بولے جاتے ہیں۔",
    "pa": "مثال: ماں پیو کولوں پچھو کہ تہاڈے گھر وچ کون جئے لفظ بولے جاندے نیں۔"
  },
  "check": {
    "en": "Why are regional languages important?",
    "ur": "علاقائی زبانیں کیوں اہم ہیں؟",
    "pa": "علاقائی بولیاں کیوں اہم نیں؟"
  },
  "keys": [
    "punjabi greetings",
    "regional language"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Punjabi greetings with the example, then try again.",
    "ur": "مثال کے ساتھ Punjabi greetings دوبارہ پڑھیں۔",
    "pa": "مثال نال Punjabi greetings دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Punjabi greetings educational diagram",
    "description": "Age-appropriate educational visual for Punjabi greetings",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "history-indus",
  "className": "6",
  "subject": "History",
  "chapter": "Early Civilisations",
  "page": "1",
  "topic": "Indus Valley",
  "label": "Class 6 / History / Indus Valley",
  "en": "Long ago, people built cities near the Indus River. They made baked bricks, drains and planned streets.",
  "ur": "بہت پہلے لوگوں نے دریائے سندھ کے قریب شہر بنائے۔ انہوں نے پکی اینٹیں، نالیاں اور منصوبہ بند گلیاں بنائیں۔",
  "pa": "بہت پہلاں لوکاں نے دریائے سندھ دے نیڑے شہر بنائے۔ اوہناں نے پکیاں اٹاں، نالیاں تے منصوبہ بند گلیاں بنائیاں۔",
  "example": {
    "en": "Example: Mohenjo-daro is a famous old city in Sindh.",
    "ur": "مثال: موئن جو دڑو سندھ کا مشہور قدیم شہر ہے۔",
    "pa": "مثال: موئن جو دڑو سندھ دا مشہور پرانا شہر اے۔"
  },
  "check": {
    "en": "Near which river were these cities built?",
    "ur": "یہ شہر کس دریا کے قریب بنے تھے؟",
    "pa": "ایہ شہر کس دریا دے نیڑے بنے سن؟"
  },
  "keys": [
    "indus valley",
    "history"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Indus Valley with the example, then try again.",
    "ur": "مثال کے ساتھ Indus Valley دوبارہ پڑھیں۔",
    "pa": "مثال نال Indus Valley دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Indus Valley educational diagram",
    "description": "Age-appropriate educational visual for Indus Valley",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "geography-directions",
  "className": "6",
  "subject": "Geography",
  "chapter": "Maps",
  "page": "1",
  "topic": "Directions on a map",
  "label": "Class 6 / Geography / Directions on a map",
  "en": "Maps use directions: north, south, east and west. The sun rises in the east and sets in the west.",
  "ur": "نقشوں میں سمتیں استعمال ہوتی ہیں: شمال، جنوب، مشرق اور مغرب۔ سورج مشرق سے نکلتا اور مغرب میں ڈوبتا ہے۔",
  "pa": "نقشیاں وچ سمتاں ورتیاں جاندیاں نیں: شمال، جنوب، مشرق تے مغرب۔ سورج مشرق توں نکلدا تے مغرب وچ ڈبدا اے۔",
  "example": {
    "en": "Example: if north is up on a map, east is on the right side.",
    "ur": "مثال: اگر نقشے میں شمال اوپر ہو تو مشرق دائیں طرف ہوتا ہے۔",
    "pa": "مثال: جے نقشے وچ شمال اتے ہووے تے مشرق سجے پاسے ہوندا اے۔"
  },
  "check": {
    "en": "Where does the sun rise?",
    "ur": "سورج کہاں سے نکلتا ہے؟",
    "pa": "سورج کتھوں نکلدا اے؟"
  },
  "keys": [
    "directions on a map",
    "geography"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Directions on a map with the example, then try again.",
    "ur": "مثال کے ساتھ Directions on a map دوبارہ پڑھیں۔",
    "pa": "مثال نال Directions on a map دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Directions on a map educational diagram",
    "description": "Age-appropriate educational visual for Directions on a map",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "translation-meaning",
  "className": "7",
  "subject": "Translation of Quran",
  "chapter": "Understanding",
  "page": "1",
  "topic": "Understanding meaning",
  "label": "Class 7 / Translation of Quran / Understanding meaning",
  "en": "Translation helps us understand meaning. We learn with a teacher or parent, slowly, and think about good actions.",
  "ur": "ترجمہ معنی سمجھنے میں مدد دیتا ہے۔ ہم استاد یا والدین کے ساتھ آہستہ سیکھتے ہیں اور اچھے عمل پر غور کرتے ہیں۔",
  "pa": "ترجمہ معنی سمجھن وچ مدد دیندا اے۔ اساں استاد یا ماں پیو نال ہولی سکھدے آں تے چنگے عمل بارے سوچدے آں۔",
  "example": {
    "en": "Example: after learning a meaning, choose one kind action for the day.",
    "ur": "مثال: معنی سیکھنے کے بعد دن کے لیے ایک اچھا عمل چنیں۔",
    "pa": "مثال: معنی سکھن مگروں دن لئی اک چنگا عمل چنو۔"
  },
  "check": {
    "en": "Who should we learn translation with?",
    "ur": "ترجمہ کس کے ساتھ سیکھنا چاہیے؟",
    "pa": "ترجمہ کس نال سکھنا چاہیدا اے؟"
  },
  "keys": [
    "understanding meaning",
    "translation of quran"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Understanding meaning with the example, then try again.",
    "ur": "مثال کے ساتھ Understanding meaning دوبارہ پڑھیں۔",
    "pa": "مثال نال Understanding meaning دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Understanding meaning educational diagram",
    "description": "Age-appropriate educational visual for Understanding meaning",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "islamiat-honesty",
  "className": "6",
  "subject": "Islamiat",
  "chapter": "Character",
  "page": "1",
  "topic": "Honesty",
  "label": "Class 6 / Islamiat / Honesty",
  "en": "Honesty means telling the truth and keeping promises. An honest student does his own work.",
  "ur": "ایمانداری کا مطلب سچ بولنا اور وعدہ پورا کرنا ہے۔ ایماندار طالب علم اپنا کام خود کرتا ہے۔",
  "pa": "ایمانداری دا مطلب سچ بولنا تے وعدہ پورا کرنا اے۔ ایماندار طالب علم اپنا کم آپ کردا اے۔",
  "example": {
    "en": "Example: if you break something by mistake, tell the truth kindly.",
    "ur": "مثال: اگر غلطی سے کوئی چیز ٹوٹ جائے تو نرمی سے سچ بتائیں۔",
    "pa": "مثال: جے غلطی نال کوئی چیز ٹٹ جائے تے نرمی نال سچ دسو۔"
  },
  "check": {
    "en": "What does honesty mean?",
    "ur": "ایمانداری کا کیا مطلب ہے؟",
    "pa": "ایمانداری دا کی مطلب اے؟"
  },
  "keys": [
    "honesty",
    "islamiat"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Honesty with the example, then try again.",
    "ur": "مثال کے ساتھ Honesty دوبارہ پڑھیں۔",
    "pa": "مثال نال Honesty دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Honesty educational diagram",
    "description": "Age-appropriate educational visual for Honesty",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "arabic-greetings",
  "className": "6",
  "subject": "Arabic",
  "chapter": "Greetings",
  "page": "1",
  "topic": "Arabic greetings",
  "label": "Class 6 / Arabic / Arabic greetings",
  "en": "Arabic is learned in many schools. A common greeting is As-salamu alaykum, meaning peace be upon you.",
  "ur": "عربی بہت سے اسکولوں میں پڑھائی جاتی ہے۔ عام سلام السلام علیکم ہے، جس کا مطلب ہے آپ پر سلامتی ہو۔",
  "pa": "عربی بہت سارے اسکولاں وچ پڑھائی جاندی اے۔ عام سلام السلام علیکم اے، جیہدا مطلب اے تہاڈے تے سلامتی ہووے۔",
  "example": {
    "en": "Example: reply with Wa alaykum as-salam.",
    "ur": "مثال: جواب میں وعلیکم السلام کہیں۔",
    "pa": "مثال: جواب وچ وعلیکم السلام کہو۔"
  },
  "check": {
    "en": "What does As-salamu alaykum mean?",
    "ur": "السلام علیکم کا کیا مطلب ہے؟",
    "pa": "السلام علیکم دا کی مطلب اے؟"
  },
  "keys": [
    "arabic greetings",
    "arabic"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Arabic greetings with the example, then try again.",
    "ur": "مثال کے ساتھ Arabic greetings دوبارہ پڑھیں۔",
    "pa": "مثال نال Arabic greetings دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Arabic greetings educational diagram",
    "description": "Age-appropriate educational visual for Arabic greetings",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "home-healthy",
  "className": "7",
  "subject": "Home Economics",
  "chapter": "Healthy Home",
  "page": "1",
  "topic": "A healthy home",
  "label": "Class 7 / Home Economics / A healthy home",
  "en": "A healthy home is clean, airy and safe. We store food covered and keep sharp things away from small children.",
  "ur": "صحت مند گھر صاف، ہوا دار اور محفوظ ہوتا ہے۔ کھانا ڈھک کر رکھتے ہیں اور تیز چیزیں چھوٹے بچوں سے دور رکھتے ہیں۔",
  "pa": "صحت مند گھر صاف، ہوا دار تے محفوظ ہوندا اے۔ کھانا ڈھک کے رکھدے آں تے تیز چیزاں نکے بچیاں توں دور رکھدے آں۔",
  "example": {
    "en": "Example: open windows for fresh air when weather is good.",
    "ur": "مثال: موسم اچھا ہو تو تازہ ہوا کے لیے کھڑکیاں کھولیں۔",
    "pa": "مثال: موسم چنگا ہووے تے تازہ ہوا لئی کھڑکیاں کھولو۔"
  },
  "check": {
    "en": "How should food be stored?",
    "ur": "کھانا کیسے رکھنا چاہیے؟",
    "pa": "کھانا کویں رکھنا چاہیدا اے؟"
  },
  "keys": [
    "a healthy home",
    "home economics"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise A healthy home with the example, then try again.",
    "ur": "مثال کے ساتھ A healthy home دوبارہ پڑھیں۔",
    "pa": "مثال نال A healthy home دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "A healthy home educational diagram",
    "description": "Age-appropriate educational visual for A healthy home",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "tech-tools",
  "className": "8",
  "subject": "Introduction to Technologies",
  "chapter": "Tools",
  "page": "1",
  "topic": "Safe use of tools",
  "label": "Class 8 / Introduction to Technologies / Safe use of tools",
  "en": "Tools help us work, but safety comes first. Use the right tool, keep hands dry, and ask an adult for help.",
  "ur": "اوزار کام میں مدد دیتے ہیں، لیکن حفاظت پہلے ہے۔ صحیح اوزار استعمال کریں، ہاتھ خشک رکھیں اور بڑوں سے مدد لیں۔",
  "pa": "اوزار کم وچ مدد دیندے نیں، پر حفاظت پہلاں اے۔ صحیح اوزار ورتو، ہتھ سکے رکھو تے وڈیاں کولوں مدد لو۔",
  "example": {
    "en": "Example: a screwdriver is for screws, not for opening tins.",
    "ur": "مثال: اسکرو ڈرائیور پیچ کے لیے ہے، ڈبے کھولنے کے لیے نہیں۔",
    "pa": "مثال: اسکرو ڈرائیور پیچ لئی اے، ڈبے کھولن لئی نہیں۔"
  },
  "check": {
    "en": "What comes first when using tools?",
    "ur": "اوزار استعمال کرتے وقت سب سے پہلے کیا ہے؟",
    "pa": "اوزار ورتدیاں سب توں پہلاں کی اے؟"
  },
  "keys": [
    "safe use of tools",
    "introduction to technologies"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Safe use of tools with the example, then try again.",
    "ur": "مثال کے ساتھ Safe use of tools دوبارہ پڑھیں۔",
    "pa": "مثال نال Safe use of tools دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Safe use of tools educational diagram",
    "description": "Age-appropriate educational visual for Safe use of tools",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "agriculture-soil",
  "className": "7",
  "subject": "Agriculture",
  "chapter": "Soil",
  "page": "1",
  "topic": "Soil and plants",
  "label": "Class 7 / Agriculture / Soil and plants",
  "en": "Plants need soil, water, sunlight and air. Good soil holds water and food for roots.",
  "ur": "پودوں کو مٹی، پانی، دھوپ اور ہوا چاہیے۔ اچھی مٹی جڑوں کے لیے پانی اور خوراک رکھتی ہے۔",
  "pa": "پودیاں نوں مٹی، پانی، دھپ تے ہوا چاہیدی اے۔ چنگی مٹی جڑاں لئی پانی تے خوراک رکھدی اے۔",
  "example": {
    "en": "Example: farmers add compost to make soil richer.",
    "ur": "مثال: کسان مٹی کو بہتر بنانے کے لیے کھاد ملاتے ہیں۔",
    "pa": "مثال: کسان مٹی نوں بہتر بنان لئی کھاد ملاندے نیں۔"
  },
  "check": {
    "en": "What four things do plants need?",
    "ur": "پودوں کو کون سی چار چیزیں چاہئیں؟",
    "pa": "پودیاں نوں کون جئیاں چار چیزاں چاہیدیاں نیں؟"
  },
  "keys": [
    "soil and plants",
    "agriculture"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Soil and plants with the example, then try again.",
    "ur": "مثال کے ساتھ Soil and plants دوبارہ پڑھیں۔",
    "pa": "مثال نال Soil and plants دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Soil and plants educational diagram",
    "description": "Age-appropriate educational visual for Soil and plants",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "health-exercise",
  "className": "8",
  "subject": "Health & Physical Education",
  "chapter": "Fitness",
  "page": "1",
  "topic": "Daily exercise",
  "label": "Class 8 / Health & Physical Education / Daily exercise",
  "en": "Daily exercise keeps heart, muscles and mind strong. Play, walk and stretch safely every day.",
  "ur": "روزانہ ورزش دل، پٹھوں اور ذہن کو مضبوط رکھتی ہے۔ ہر روز محفوظ طریقے سے کھیلیں، چلیں اور اسٹریچ کریں۔",
  "pa": "روزانہ ورزش دل، پٹھیاں تے ذہن نوں مضبوط رکھدی اے۔ ہر روز محفوظ طریقے نال کھیڈو، ٹرو تے اسٹریچ کرو۔",
  "example": {
    "en": "Example: a brisk walk after school is good exercise.",
    "ur": "مثال: اسکول کے بعد تیز چلنا اچھی ورزش ہے۔",
    "pa": "مثال: اسکول مگروں تیز ٹرنا چنگی ورزش اے۔"
  },
  "check": {
    "en": "Why is daily exercise good?",
    "ur": "روزانہ ورزش کیوں اچھی ہے؟",
    "pa": "روزانہ ورزش کیوں چنگی اے؟"
  },
  "keys": [
    "daily exercise",
    "health & physical education"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Daily exercise with the example, then try again.",
    "ur": "مثال کے ساتھ Daily exercise دوبارہ پڑھیں۔",
    "pa": "مثال نال Daily exercise دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Daily exercise educational diagram",
    "description": "Age-appropriate educational visual for Daily exercise",
    "visual": "📘",
    "source": "local-curriculum"
  }
},
{
  "id": "art-pattern",
  "className": "6",
  "subject": "Art",
  "chapter": "Pattern",
  "page": "1",
  "topic": "Patterns in art",
  "label": "Class 6 / Art / Patterns in art",
  "en": "A pattern repeats shapes or colours. Patterns are seen in cloth, tiles and building designs.",
  "ur": "پیٹرن شکلوں یا رنگوں کو دہراتا ہے۔ پیٹرن کپڑے، ٹائلوں اور عمارتوں کے ڈیزائن میں نظر آتے ہیں۔",
  "pa": "پیٹرن شکلاں یا رنگاں نوں دہراندا اے۔ پیٹرن کپڑے، ٹائلاں تے عمارتاں دے ڈیزائن وچ وکھدے نیں۔",
  "example": {
    "en": "Example: circle, square, circle, square is a pattern.",
    "ur": "مثال: دائرہ، مربع، دائرہ، مربع ایک پیٹرن ہے۔",
    "pa": "مثال: دائرہ، مربع، دائرہ، مربع اک پیٹرن اے۔"
  },
  "check": {
    "en": "What is a pattern?",
    "ur": "پیٹرن کیا ہوتا ہے؟",
    "pa": "پیٹرن کی ہوندا اے؟"
  },
  "keys": [
    "patterns in art",
    "art"
  ],
  "answerKeys": [],
  "weakNext": {
    "en": "Revise Patterns in art with the example, then try again.",
    "ur": "مثال کے ساتھ Patterns in art دوبارہ پڑھیں۔",
    "pa": "مثال نال Patterns in art دوبارہ پڑھو۔"
  },
  "media": {
    "kind": "diagram",
    "educational": true,
    "ageAppropriate": true,
    "title": "Patterns in art educational diagram",
    "description": "Age-appropriate educational visual for Patterns in art",
    "visual": "📘",
    "source": "local-curriculum"
  }
}
];
let allChildren = [];
try { allChildren = JSON.parse(localStorage.getItem(KEY) || "[]"); if (!Array.isArray(allChildren)) allChildren = []; } catch (e) { allChildren = []; }
function accountUsername(){ try { return window.AT96Auth && window.AT96Auth.currentAccount() ? window.AT96Auth.currentAccount().username : ""; } catch(e){ return ""; } }
function refreshChildren(){ const u=accountUsername(); children = u ? allChildren.filter(c=>!c.owner || c.owner===u) : []; }
let children = []; refreshChildren();
const STUDENT_KEY="aiTeacher96.selectedStudent.v1";
function lang() { const el=$("language"); if (el && el.value) return el.value; try { return localStorage.getItem(LANG_KEY) || "en-US"; } catch(e){ return "en-US"; } }
function t() { return I18N[lang()] || I18N["en-US"]; }

// Pakistani subjects from the generated registry (subjects.js, from
// react-native/src/subjects.ts). No hand-copied subject list here.
function subjectLang(){ const l=lang(); return l.startsWith("ur")?"ur":l.startsWith("pa")?"pa":"en"; }
function registrySubjects(){ return window.AT96_SUBJECTS || []; }
function subjectById(id){ return registrySubjects().find(x=>x.id===id); }
function offeringIds(cls, group){
  const o=(window.AT96_SUBJECT_OFFERINGS||{})[String(cls)]||{};
  return o[group||"none"]||o.none||[];
}
function groupsForClassWeb(cls){
  const o=(window.AT96_SUBJECT_OFFERINGS||{})[String(cls)]||{};
  return Object.keys(o).filter(k=>k!=="none");
}
function lessonSubjectIdWeb(l){
  if(l.subject==="Science" && Number(l.className)>=9) return "chemistry";
  const s=registrySubjects().find(x=>x.en===l.subject || (x.aliases||[]).includes(l.subject.toLowerCase()));
  return s?s.id:l.subject.toLowerCase();
}
function fillGroupSelect(sel, cls, keep){
  if(!sel) return; const dict=t(), lg=subjectLang();
  sel.innerHTML="";
  const first=document.createElement("option"); first.value="";
  first.textContent=dict.chooseGroup||"Choose your group"; sel.appendChild(first);
  groupsForClassWeb(cls).forEach(g=>{
    const o=document.createElement("option"); o.value=g;
    o.textContent=((window.AT96_GROUP_LABELS||{})[g]||{})[lg]||g; sel.appendChild(o); });
  sel.value=keep&&groupsForClassWeb(cls).includes(keep)?keep:"";
  sel.disabled=groupsForClassWeb(cls).length===0;
}
function renderSubjectTiles(){
  const tiles=$("subjectTiles"); if(!tiles) return;
  const clsSel=$("subjectClass"), grpSel=$("subjectGroup"), dict=t(), lg=subjectLang();
  if(clsSel && !clsSel.options.length){
    for(let c=1;c<=12;c++){ const o=document.createElement("option");
      o.value=c; o.textContent=(dict.classWord||"Class")+" "+c; clsSel.appendChild(o); }
    clsSel.value="5";
    clsSel.addEventListener("change",()=>{ fillGroupSelect(grpSel,clsSel.value,""); renderSubjectTiles(); });
    if(grpSel) grpSel.addEventListener("change",renderSubjectTiles);
    fillGroupSelect(grpSel,clsSel.value,"");
  }
  const cls=Number(clsSel?clsSel.value:5), group=grpSel?grpSel.value:"";
  tiles.innerHTML="";
  offeringIds(cls,group).forEach(id=>{
    const sub=subjectById(id); if(!sub) return;
    const n=LESSONS.filter(l=>Number(l.className)===cls && lessonSubjectIdWeb(l)===id).length;
    const b=document.createElement("button"); b.type="button"; b.className="subjectTile";
    b.style.background=sub.color;
    const strong=document.createElement("strong"); strong.textContent=sub[lg]||sub.en;
    const span=document.createElement("span");
    span.textContent=n? n+" "+(dict.lessonsWord||"lessons") : (dict.comingSoon||"Lessons coming soon");
    b.append(strong,span);
    b.addEventListener("click",()=>{
      try{localStorage.setItem("aiTeacher96.subjectFilter.v1",id);
          localStorage.setItem("aiTeacher96.subjectClass.v1",String(cls));}catch(e){}
      location.href="lessons.html"; });
    tiles.appendChild(b); });
  const note=$("subjectNote");
  if(note) note.textContent=groupsForClassWeb(cls).length && !group
    ? (dict.chooseGroup||"Choose your group") : "";
}
function renderParentSubjects(){
  const box=$("subjectChecks"); if(!box) return;
  const clsEl=$("className"), grpSel=$("childGroup"), lg=subjectLang();
  const cls=Number(String(clsEl?clsEl.value:"").replace(/[^0-9]/g,""))||5;
  if(grpSel && grpSel.dataset.cls!==String(cls)){
    fillGroupSelect(grpSel,cls,grpSel.value); grpSel.dataset.cls=String(cls); }
  const checked=new Set([...box.querySelectorAll(".subject:checked")].map(x=>x.value));
  box.innerHTML="";
  offeringIds(cls,grpSel?grpSel.value:"").forEach(id=>{
    const sub=subjectById(id); if(!sub) return;
    const label=document.createElement("label");
    const input=document.createElement("input");
    input.type="checkbox"; input.className="subject"; input.value=id;
    if(checked.has(id)) input.checked=true;
    const span=document.createElement("span"); span.textContent=sub[lg]||sub.en;
    label.append(input,span); box.appendChild(label); });
}
function applyLanguage() {
  const dict = t();
  document.documentElement.lang = lang().slice(0, 2);
  document.documentElement.dir = dict.dir;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  if ($("question")) $("question").placeholder = dict.askPlaceholder;
  try { localStorage.setItem(LANG_KEY, lang()); } catch (e) {}
  renderStudents(); showTeacher(); renderAuthBar(); renderLessons(); renderSubjectTiles(); renderParentSubjects(); if ($("storageMeterBox")) { renderStorage(); showEstimate(); }
}
function save() { const u=accountUsername(); children.forEach(c=>{ if(u && !c.owner) c.owner=u; });
  const others=allChildren.filter(c=>c.owner && u && c.owner!==u); allChildren=others.concat(children);
  try { localStorage.setItem(KEY, JSON.stringify(allChildren)); } catch(e){ const m=$("setupMsg")||$("voiceNote")||$("testMsg"); if(m) m.textContent=t().authStorageFailed; }
  renderStudents(); }
function teacherFor(child) {
  // No default: only the parent's explicit male/female choice counts.
  // Child gender never decides the teacher (Sultan, 2026-12-20).
  const chosen = child && (child.teacherGender === "male" || child.teacherGender === "female")
    ? child.teacherGender : "";
  if (chosen === "female") return { gender: "female", label: t().femaleTeacher, avatar: "👩‍🏫", pitch: 1.25, rate: 0.96 };
  if (chosen === "male") return { gender: "male", label: t().maleTeacher, avatar: "👨‍🏫", pitch: 0.75, rate: 0.92 };
  return null;
}
function renderStudents() {
  const s = $("studentSelect"); if (!s) return; let keep = s.value; try { if(keep==="") keep=localStorage.getItem(STUDENT_KEY)||""; } catch(e){} s.innerHTML = "";
  children.forEach((c, i) => {
    const o = document.createElement("option"); o.value = i;
    o.textContent = c.name + " — " + c.className + " — " + (teacherFor(c) ? teacherFor(c).label : t().chooseTeacher);
    s.appendChild(o);
  });
  if (!children.length) {
    const o = document.createElement("option"); o.textContent = t().noStudent; s.appendChild(o);
  } else if (keep !== "" && children[Number(keep)]) s.value = keep;
}
function selectedChild() { const s=$("studentSelect"); if (!s) return children[0] || null; return children[Number(s.value)] || null; }
function showTeacher() {
  const c = selectedChild(); const teach = teacherFor(c);
  if ($("teacherInfo")) $("teacherInfo").textContent = c && teach
    ? teach.avatar + " " + teach.label + " " + t().assignedFor + " " + c.name
    : c ? t().chooseTeacherRequired : t().teacherRule;
  if ($("teacherGenderChange")) { $("teacherGenderChange").value = teach ? teach.gender : "";
    $("teacherGenderChange").disabled = !c; }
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
  if ($("teacherTalkState")) $("teacherTalkState").textContent = on ? t().teacherTalking : t().teacherSilent;
}
function talkForEstimatedTime(text) {
  // Android bridge has no end callback: estimate from text length so the
  // mouth moves with the voice and stops when speech should be finished.
  clearTimeout(talkTimer); setTalking(true);
  const ms = Math.min(30000, Math.max(1200, String(text || "").length * 75));
  talkTimer = setTimeout(() => setTalking(false), ms);
}
on("className","change", renderParentSubjects);
on("className","input", renderParentSubjects);
on("childGroup","change", renderParentSubjects);
on("addChild","click", () => {
  const subjects = [...document.querySelectorAll(".subject:checked")].map(x => x.value);
  const child = { parent: $("parentName").value.trim(), name: $("childName").value.trim(),
    className: $("className").value.trim(), gender: $("childGender").value,
    teacherGender: $("teacherGender").value, group: ($("childGroup")||{}).value || "", subjects, history: [], evaluations: [], parentTests: [], createdAt: new Date().toISOString(), accountPhrase: makePhrase($("parentName").value.trim() + "|" + $("childName").value.trim() + "|" + $("className").value.trim()) };
  const classNo = Number(String(child.className).replace(/[^0-9]/g,""));
  if (!child.parent || !child.name || !child.className || !child.gender || !subjects.length) {
    $("setupMsg").textContent = t().required; return;
  }
  if (!classNo || classNo < 1 || classNo > 12) { $("setupMsg").textContent = t().invalidClass; return; }
  child.className = "Class " + classNo; child.name = child.name.slice(0,60); child.parent = child.parent.slice(0,60);
  child.owner = accountUsername();
  if (children.some(c=>c.name.toLowerCase()===child.name.toLowerCase() && c.className===child.className)) {
    $("setupMsg").textContent = t().duplicateChild; return;
  }
  if (child.teacherGender !== "male" && child.teacherGender !== "female") {
    $("setupMsg").textContent = t().chooseTeacherRequired; return;
  }
  children.push(child); save(); showTeacher();
  $("setupMsg").textContent = t().saved;
});
// MSR 96 background fingerprint approval: never a gate (Sultan rule).
async function msr96Approve(action){try{if(window.AT96MSR96)await window.AT96MSR96.requestApproval(action);}catch(e){}}
on("addFingerprintBtn","click", async () => {
  const r = window.AT96MSR96 ? await window.AT96MSR96.enrolFingerprint(accountUsername()) : {ok:false};
  $("setupMsg").textContent = r.ok ? "Fingerprint added (96)" : "Fingerprint not available on this device";
});
on("deleteChildBtn","click", async () => { const c=selectedChild(); if(!c){$("setupMsg").textContent=t().pickStudentFirst;return;}
  if(!window.confirm(t().deleteChild+": "+c.name+"?")) return; await msr96Approve("delete-child");
  children=children.filter(x=>x!==c); try{localStorage.removeItem(STUDENT_KEY);}catch(e){} save(); showTeacher(); showPhrase();
  $("setupMsg").textContent=t().saved; });
function safetyNorm(text){return String(text||"").toLowerCase().replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/7/g,"t").replace(/@/g,"a").replace(/\$/g,"s").replace(/[^a-z\u0600-\u06FF]/g,"");}
function safe(text) { const n=safetyNorm(text); return !blocked.some(w => n.includes(safetyNorm(w))); }
// Male teacher = male voice, female teacher = female voice (Sultan,
// 2026-12-20): choose by voice name/URI, pitch-shift as support.
// Female checked first so "female"/"woman" never match "male"/"man".
const FEMALE_VOICE_NAMES=["female","woman","zira","samantha","aria","jenny","emma","joanna","salli","ivy","kendra","kimberly","amy","nicole","karen","moira","tessa","veena","heera","priya","uzma","gul","ayesha","fatima","harleen","vaani","hazel","catherine","susan","linda","heather","allison","ava","serena","fiona","kate","stephanie","natasha"];
const MALE_VOICE_NAMES=["male","man","david","daniel","alex","fred","james","george","ryan","christopher","eric","brian","matthew","guy","andrew","asad","bilal","ahmed","ali","harman","ojas","ravi","hemant","mark","paul","richard","thomas","arthur","rishi","aaron","gordon","lee","oliver","liam","noah"];
function voiceGenderOf(v){
  const hay=" "+String((v&&v.name)||"").toLowerCase()+" "+String((v&&v.voiceURI)||"").toLowerCase()+" ";
  const hit=list=>list.some(n=>new RegExp("(^|[^a-z])"+n+"([^a-z]|$)").test(hay));
  if(hit(FEMALE_VOICE_NAMES))return "female";
  if(hit(MALE_VOICE_NAMES))return "male";
  return "";
}
function pickVoice(gender, language) {
  if (!("speechSynthesis" in window)) return { voice: null, fallback: false };
  const prefix=language.slice(0,2).toLowerCase();
  const vs=speechSynthesis.getVoices()
    .filter(v=>v.lang&&v.lang.toLowerCase().startsWith(prefix))
    .sort((a,b)=>(a.lang.toLowerCase()===language.toLowerCase()?0:1)-(b.lang.toLowerCase()===language.toLowerCase()?0:1));
  if(!gender) return { voice: vs[0]||null, fallback: false };
  const match=vs.find(v=>voiceGenderOf(v)===gender);
  if(match) return { voice: match, fallback: false };
  const neutral=vs.find(v=>!voiceGenderOf(v));
  if(neutral) return { voice: neutral, fallback: false };
  // Only an opposite-gender voice exists: use it pitch-shifted, honest note.
  return { voice: vs[0]||null, fallback: !!vs.length };
}
// Recorded Urdu pack (Sultan 2026-12-20: Urdu voice not working, method
// too tough): 44 lessons + 9 phrases, free gTTS like FirstStep96, embedded
// in audio-ur.js, lazy-loaded only for Urdu, plays offline. No phone
// Urdu voice install needed. Fallback is a clear simple note, never
// English pretending to be Urdu.
let urduAudioPromise=null, currentAudio=null;
function loadUrduAudio(){
  if(window.AT96_AUDIO_UR) return Promise.resolve(window.AT96_AUDIO_UR);
  if(!urduAudioPromise) urduAudioPromise=new Promise(res=>{
    const sc=document.createElement("script"); sc.src="audio-ur.js?v=40";
    sc.onload=()=>res(window.AT96_AUDIO_UR||null);
    sc.onerror=()=>res(null); document.head.appendChild(sc); });
  return urduAudioPromise;
}
async function playRecordedUrdu(key){
  const pack=await loadUrduAudio();
  if(!pack || !pack[key]) return false;
  try{
    if(currentAudio){ currentAudio.pause(); }
    if("speechSynthesis" in window) speechSynthesis.cancel();
    currentAudio=new Audio(pack[key]);
    currentAudio.onplay=()=>setTalking(true);
    currentAudio.onended=()=>setTalking(false);
    currentAudio.onerror=()=>setTalking(false);
    await currentAudio.play();
    if($("voiceNote")) $("voiceNote").textContent=t().urduRecorded;
    return true;
  }catch(e){ setTalking(false); return false; }
}
function speak(text, recordedKey) {
  if(lang().startsWith("ur") && recordedKey){
    playRecordedUrdu(recordedKey).then(ok=>{
      if(!ok && $("voiceNote")) $("voiceNote").textContent=t().voiceMissing; });
    return;
  }
  if (!safe(text)) { if($("answer")) $("answer").textContent = t().blockedMsg; return; }
  if($("voiceNote")) $("voiceNote").textContent = "";
  const teach = teacherFor(selectedChild()) || { gender: "", pitch: 1, rate: 0.95 };
  // Android WebView bridge (phone TTS) gets the teacher gender too, so the
  // native engine picks a male/female voice. Honest fallback via note if
  // the language voice is missing; English is never spoken as Urdu/Punjabi.
  if (window.AndroidTTS && window.AndroidTTS.speak) {
    const r = window.AndroidTTS.speak(text, lang(), teach.pitch, teach.gender || "");
    if (r === "missing") {
      if($("voiceNote")) $("voiceNote").textContent = t().voiceMissing; setTalking(false);
    } else {
      if (r === "ok-fallback" && $("voiceNote")) $("voiceNote").textContent = t().voiceGenderFallback;
      talkForEstimatedTime(text);
    }
    return;
  }
  if (!("speechSynthesis" in window)) { if($("voiceNote")) $("voiceNote").textContent = t().voiceMissing; setTalking(false); return; }
  let spoken=false;
  const trySpeak = () => {
    if (spoken) return; spoken=true;
    const picked = pickVoice(teach.gender, lang());
    const v = picked.voice;
    if (!v && !lang().startsWith("en")) { if($("voiceNote")) $("voiceNote").textContent = t().voiceMissing; setTalking(false); return; }
    if (picked.fallback && $("voiceNote")) $("voiceNote").textContent = t().voiceGenderFallback;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang(); u.pitch = teach.pitch; u.rate = teach.rate || 0.95; if (v) u.voice = v;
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
let ragIndex = null;
function lessonFor(question) {
  const q = String(question || "").toLowerCase();
  let best = null, bestLen = 0;
  for (const l of LESSONS) for (const k of l.keys) {
    const key = k.toLowerCase();
    const hit = /^[a-z0-9 ]+$/.test(key)
      ? new RegExp("(^|[^a-z0-9])"+key.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"s?([^a-z0-9]|$)").test(q)
      : q.includes(key);
    if (hit && key.length > bestLen) { best = l; bestLen = key.length; }
  }
  if (best) return best;
  // On-device keyword RAG over the 44 saved chunks (rag.js): closest
  // saved lesson only, nothing generated, nothing leaves the phone.
  if (window.AT96Rag) {
    if (!ragIndex) ragIndex = window.AT96Rag.buildIndex(LESSONS);
    return window.AT96Rag.best(ragIndex, question);
  }
  return null;
}
function mediaAllowed(media) {
  // Educational photos/videos only, adult content strictly filtered.
  return !!media && (media.kind === "photo" || media.kind === "video") &&
    media.educational === true && media.ageAppropriate === true &&
    safe([media.title,media.description,media.visual,media.source,media.url].join(" "));
}
on("question","keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("answerBtn").click();}});
on("speakBtn","click", () =>
  speak($("question").value.trim() || t().whatLearn));
function answerQuestion() {
  const q = $("question").value.trim();
  if (!safe(q)) { $("answer").textContent = t().blockedMsg; return; }
  const lesson = lessonFor(q);
  const code = lang().startsWith("ur") ? "ur" : lang().startsWith("pa") ? "pa" : "en";
  const visual = lesson && mediaAllowed(lesson.media)
    ? " " + lesson.media.visual + " " + lesson.media.title + "." : "";
  const msg = lesson
    ? lesson[code] + " " + lesson.example[code] + visual + " " +
      t().checkQ + " " + lesson.check[code] + " " + t().nextStep + ": " + lesson.weakNext[code]
    : t().whatLearn;
  $("answer").textContent = (lesson
    ? "[" + lesson.label + " / Chapter " + lesson.chapter + " / Page " + lesson.page + "] " : "") + msg;
  const sc = selectedChild();
  if (lesson && sc) { if (!Array.isArray(sc.history)) sc.history = [];
    const today=new Date().toISOString().slice(0,10);
    if(!sc.history.some(h=>String(h.date).slice(0,10)===today && h.topic===lesson.topic))
      sc.history.push({ date: new Date().toISOString(), topic: lesson.topic, subject: lesson.subject });
    sc.history=sc.history.slice(-500); save(); }
  drawBoard(lesson ? lesson.label : "AI Teacher 96");
  // Urdu: recorded lesson voice. English/Punjabi: phone voice as before.
  if(lang().startsWith("ur")) speak(msg, lesson ? lesson.id : "phrase-not-covered");
  else speak(msg);
}
on("answerBtn","click", answerQuestion);
// ONE big button flow (Sultan: method too tough): press it, teacher speaks.
// Empty question = greeting/what-to-learn; typed/matched = lesson answer.
on("bigListenBtn","click", () => {
  const q = $("question") ? $("question").value.trim() : "";
  if(!q){
    if($("answer")) $("answer").textContent = t().whatLearn;
    if(lang().startsWith("ur")) speak(t().whatLearn, "phrase-greeting");
    else speak(t().whatLearn);
    return;
  }
  answerQuestion();
});
on("listenBtn","click", () => {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("answer").textContent = t().listenMissing; return; }
  const r = new R(); r.lang = lang();
  if ($("voiceNote")) $("voiceNote").textContent = t().listening;
  r.onresult = e => { $("question").value = e.results[0][0].transcript;
    if ($("voiceNote")) $("voiceNote").textContent = "";
    answerQuestion(); }; // heard it -> teacher answers, no extra tap
  r.onerror = () => { if ($("voiceNote")) $("voiceNote").textContent = "";
    $("answer").textContent = t().listenMissing; };
  r.onend = () => { if ($("voiceNote") && $("voiceNote").textContent === t().listening)
    $("voiceNote").textContent = ""; };
  try { r.start(); } catch(e){ if ($("voiceNote")) $("voiceNote").textContent = "";
    $("answer").textContent = t().listenMissing; }
});
const board = $("board"), ctx = board ? board.getContext("2d") : null;
if (ctx) { ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.strokeStyle = "#0b4f9c"; }
let drawing = false;
function drawBoard(text) {
  if (!board || !ctx) return;
  ctx.clearRect(0, 0, board.width, board.height);
  ctx.fillStyle = "#0b4f9c"; ctx.font = "bold 34px system-ui";
  const words=String(text).split(" "); let line="",y=60;
  words.forEach(w=>{ if(ctx.measureText(line+" "+w).width>board.width-48){ctx.fillText(line,24,y);y+=42;line=w;} else line=line?line+" "+w:w; });
  if(line) ctx.fillText(line,24,y);
}
function pos(e) {
  const r = board.getBoundingClientRect();
  return { x: (e.clientX - r.left) * board.width / r.width,
           y: (e.clientY - r.top) * board.height / r.height };
}
if (board) board.addEventListener("pointerdown", e => {
  drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
});
if (board) board.addEventListener("pointermove", e => {
  if (!drawing) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke();
});
if (board) board.addEventListener("pointerup", () => drawing = false);
if (board) board.addEventListener("pointercancel", () => drawing = false);
if (board) board.addEventListener("pointerleave", () => drawing = false);
on("clearBoard","click", () => { if(ctx&&board) ctx.clearRect(0, 0, board.width, board.height); });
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
  if (!$("storageMeterBox")) return;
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
      try { await idbDeleteBook(book.bookKey); } catch (e) { $("scanMsg").textContent=t().storageBlocked; return; }
      const freed = book.bytes;
      bookPages = bookPages.filter(pg => (pg.bookKey || bookKeyOf(pg)) !== book.bookKey);
      renderStorage(); showEstimate();
      $("scanMsg").textContent = dict.bookDeleted + ": " + formatBytes(freed);
    });
    row.appendChild(label); row.appendChild(btn); list.appendChild(row);
  });
}
function showEstimate() {
  if (!$("batchPages") || !$("estimateMsg")) return null;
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
on("estimateBtn","click", showEstimate);
on("batchPages","input", showEstimate);
["planClasses","planBooks","planPages","scanMode"].forEach(id => on(id, "input", showEstimate));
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
async function tryLocalOcr(file) {
  // Free local OCR only: browser TextDetector runs on this device,
  // nothing is uploaded and no paid API is used. Printed English only;
  // Urdu/Punjabi pages stay read-aloud / type. Honest empty on failure.
  if (!("TextDetector" in window) || !window.createImageBitmap) return "";
  try {
    const bitmap = await createImageBitmap(file);
    const blocks = await new window.TextDetector().detect(bitmap);
    const out=blocks.map(b => b.rawValue || "").join(" ").trim(); if(bitmap.close) bitmap.close(); return out;
  } catch (e) { return ""; }
}
async function saveScanFile(file, pageValue, typedText) {
  if (!file || !String(file.type||"").startsWith("image/") || file.size > 25000000)
    return { ok:false, message:t().fileTooBig };
  if (typedText !== undefined) $("scanText").value = typedText;
  if (!$("scanText").value.trim()) {
    const ocrText = await tryLocalOcr(file);
    if (ocrText) { $("scanText").value = ocrText; $("scanHelpMsg").textContent = t().ocrDone; }
  }
  const meta = scanMeta(pageValue);
  if (!normPart(meta.className) || !normPart(meta.subject) || !normPart(meta.page))
    return { ok: false, message: t().labelsRequired };
  const needed = $("neededChapters").value.split(/[,,\s]+/).map(x => normPart(x)).filter(Boolean);
  if (needed.length && (!meta.chapter || !needed.includes(normPart(meta.chapter))))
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
    if (!blob || blob.type !== "image/webp") return { ok: false, message: t().pageTooBig };
    const record = { ...meta, format: "webp", bytes: blob.size, originalStored: false,
      savedAt: new Date().toISOString() };
    const guard = guardAdd(bookPages, record);
    if (!guard.ok) return { ok: false, message: t().storageBlocked + " (" + guard.status + ")" };
    try {
      await idbPut("blobs", { key: record.key, blob });
      try { await idbPut("meta", record); } catch(e2) {
        try { const db=await openBookDb(); db.transaction("blobs","readwrite").objectStore("blobs").delete(record.key); } catch(e3){}
        throw e2; }
    } catch (e) { return { ok: false, message: t().storageBlocked }; }
    bookPages.push(record);
    if (window.__scanPreviewUrl) URL.revokeObjectURL(window.__scanPreviewUrl);
    const previewUrl = URL.createObjectURL(blob); window.__scanPreviewUrl=previewUrl;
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
on("scanInput","change", async e => {
  const files = [...e.target.files].sort((a, b) => a.name.localeCompare(b.name));
  if (!files.length) return;
  $("batchPages").value = files.length; showEstimate();
  const startPage = Number($("scanPage").value);
  let saved = 0, duplicates = 0; const messages = [];
  for (let i = 0; i < files.length; i++) {
    const pageValue = Number.isFinite(startPage) && $("scanPage").value !== "" ? startPage + i : $("scanPage").value;
    const result = await saveScanFile(files[i], pageValue, i===0 ? $("scanText").value : "");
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
let capturing=false;
async function captureGuidePage() {
  if(capturing) return; capturing=true; setTimeout(()=>capturing=false,1500);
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
on("guideCameraBtn","click", async () => {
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
on("captureBtn","click", captureGuidePage);
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopGuideCamera();});
window.addEventListener("pagehide",stopGuideCamera);
on("stopCameraBtn","click", stopGuideCamera);
on("cameraFallback","change", async e => {
  const f = e.target.files[0]; if (!f) return;
  const result = await saveScanFile(f, $("scanPage").value);
  $("scanMsg").textContent = result.message || ""; e.target.value = "";
});
on("hearGuideBtn","click", () => {
  $("scanHelpMsg").textContent = t().guideSpoken; speak(t().guideSpoken);
});
on("galleryBtn","click", () => $("scanInput").click());
on("typeTextBtn","click", () => $("scanText").focus());
on("schoolLibraryBtn","click", () => {
  $("scanHelpMsg").textContent = t().schoolLibraryPending;
});
on("readAloudBtn","click", () => {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("scanHelpMsg").textContent = t().listenMissing; $("scanText").focus(); return; }
  const r = new R(); r.lang = lang(); r.interimResults = false;
  r.onresult = e => {
    const heard = e.results[0][0].transcript;
    $("scanText").value = ($("scanText").value + " " + heard).trim();
    $("scanHelpMsg").textContent = t().readAloudDone;
  };
  r.onerror = () => { $("scanHelpMsg").textContent = t().listenMissing; };
  try { r.start(); } catch(e){}
});
loadBooks();
on("studentSelect","change", () => { try{localStorage.setItem(STUDENT_KEY,$("studentSelect").value);}catch(e){} showTeacher(); renderAuthBar(); renderLessons(); });
// Child gender never sets the teacher: no default (Sultan, 2026-12-20).
// The parent explicitly chooses male or female teacher per child.
on("teacherGender","change", () => {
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
on("teacherGenderChange","change", () => {
  const c = selectedChild(); if (!c) return;
  if ($("teacherGenderChange").value !== "male" && $("teacherGenderChange").value !== "female") return;
  c.teacherGender = $("teacherGenderChange").value;
  save(); showTeacher();
  if ($("setupMsg")) $("setupMsg").textContent = t().teacherChanged; else if ($("voiceNote")) $("voiceNote").textContent = t().teacherChanged;
});

// Student lessons page is NOT a copy of Teacher (Sultan 2026-12-20):
// curriculum topics by class/subject, progress, Start lesson opens
// Teacher page with that topic. Teacher page alone has talking
// teacher, whiteboard and ask/speak/listen.
let lessonSubjectFilter = "";
function renderLessons() {
  const grid = $("lessonTopics"); if (!grid) return;
  const c = selectedChild(), dict = t();
  const done = new Set(((c && c.history) || []).map(h => h.topic));
  const doneCount = LESSONS.filter(l => done.has(l.topic)).length;
  if ($("lessonProgress")) $("lessonProgress").textContent = c
    ? c.name + " — " + c.className + " · " + dict.progressTopics + ": " +
      doneCount + "/" + LESSONS.length
    : dict.pickStudentFirst;
  const path = $("progressPath");
  if (path) { path.innerHTML = "";
    const steps = 10, filled = Math.round(doneCount / LESSONS.length * steps);
    for (let i = 0; i < steps; i++) {
      if (i) { const line = document.createElement("span"); line.className = "pathLine"; path.appendChild(line); }
      const st = document.createElement("span");
      st.className = "step" + (i < filled ? " done" : i === filled && c ? " now" : "");
      st.textContent = i < filled ? "★" : String(i + 1); path.appendChild(st); }
    const pt = document.createElement("span"); pt.className = "pathText";
    pt.textContent = c ? "⭐ " + doneCount + "/" + LESSONS.length : dict.pickStudentFirst;
    path.appendChild(pt); }
  const browseCls = c ? Number(String(c.className).replace(/[^0-9]/g,""))||5
    : Number(localStorage.getItem("aiTeacher96.subjectClass.v1"))||5;
  if (!lessonSubjectFilter) {
    try { lessonSubjectFilter = localStorage.getItem("aiTeacher96.subjectFilter.v1") || ""; } catch(e) {}
  }
  const pillIds = offeringIds(browseCls, c ? c.group : "");
  const pills = $("subjectPills");
  if (pills) { pills.innerHTML = "";
    ["", ...pillIds].forEach(sub => {
      const b = document.createElement("button"); b.type = "button";
      b.className = "subjectPill" + (lessonSubjectFilter === sub ? " active" : "");
      const def = sub ? subjectById(sub) : null;
      b.textContent = def ? (def[subjectLang()]||def.en) : dict.allSubjects;
      b.addEventListener("click", () => { lessonSubjectFilter = sub;
        try{localStorage.setItem("aiTeacher96.subjectFilter.v1",sub);}catch(e){}
        renderLessons(); });
      pills.appendChild(b); }); }
  grid.innerHTML = "";
  const childClass = c ? String(c.className).replace(/[^0-9]/g, "") : "";
  LESSONS.filter(l => !lessonSubjectFilter || lessonSubjectIdWeb(l) === lessonSubjectFilter)
    .forEach(l => {
      const card = document.createElement("article");
      card.className = "lessonCard" + (childClass && l.className === childClass ? " myClass" : "") + (done.has(l.topic) ? " done" : "");
      const icon = document.createElement("div"); icon.className = "lessonIcon"; icon.setAttribute("aria-hidden", "true");
      icon.textContent = mediaAllowed(l.media) ? l.media.visual : "📘";
      const h = document.createElement("h3");
      h.textContent = l.topic;
      const meta = document.createElement("p");
      meta.textContent = l.label + " / " + l.chapter + " / Page " + l.page +
        (done.has(l.topic) ? " · ✓ " + dict.doneTopic : "") +
        (childClass && l.className === childClass ? " · " + dict.myClass : "");
      const btn = document.createElement("button"); btn.type = "button";
      btn.className = "btnAccent startLessonBtn"; btn.textContent = dict.startLesson;
      btn.addEventListener("click", () => {
        try { localStorage.setItem("aiTeacher96.pendingLesson.v1",
          "Teach me " + (l.keys[0] || l.topic)); } catch(e) {}
        location.href = "index.html"; });
      card.append(icon, h, meta, btn); grid.appendChild(card); });
  if (!grid.children.length) {
    const card = document.createElement("article"); card.className = "lessonCard";
    const h = document.createElement("h3");
    const def = lessonSubjectFilter ? subjectById(lessonSubjectFilter) : null;
    h.textContent = def ? (def[subjectLang()]||def.en) : dict.allSubjects;
    const meta = document.createElement("p");
    meta.textContent = dict.comingSoon || "Lessons coming soon";
    card.append(h, meta); grid.appendChild(card); }
}

// Weekly recap per child, parent weekly test gate, 2-week evaluation.
// All records stay local. 96 verification is an honest placeholder:
// real 96 wiring is pending and no pass is ever faked.
const QUIZ = [
  { q:{en:"7 + 5 = ?",ur:"7 + 5 = ؟",pa:"7 + 5 = ؟"}, options:{en:["10","12","13"],ur:["10","12","13"],pa:["10","12","13"]}, answer: 1 },
  { q:{en:"In 1/2, the bottom number means?",ur:"1/2 میں نیچے والا نمبر کیا بتاتا ہے؟",pa:"1/2 وچ تھلے والا نمبر کی دسدا اے؟"}, options:{en:["Equal parts","Nothing","Only colour"],ur:["برابر حصے","کچھ نہیں","صرف رنگ"],pa:["برابر حصے","کجھ نئیں","صرف رنگ"]}, answer: 0 },
  { q:{en:"Plants make food using?",ur:"پودے خوراک کس سے بناتے ہیں؟",pa:"بوٹے خوراک کس نال بناندے نیں؟"}, options:{en:["Sunlight and water","Only night","Plastic"],ur:["دھوپ اور پانی","صرف رات","پلاسٹک"],pa:["دھپ تے پانی","صرف رات","پلاسٹک"]}, answer: 0 }
];
function quizCode(){ return lang().startsWith("ur")?"ur":lang().startsWith("pa")?"pa":"en"; }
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
  const acct = window.AT96Auth && AT96Auth.currentAccount ? AT96Auth.currentAccount() : null;
  if (acct && acct.phrase) return acct.phrase;
  if (c && !c.accountPhrase) { c.accountPhrase = makePhrase(c.parent + "|" + c.name + "|" + c.className); save(); }
  return c ? c.accountPhrase : "";
}
function showPhrase() {
  const c = selectedChild();
  if ($("accountPhraseBox")) $("accountPhraseBox").textContent = c ? t().accountPhrase + ": " + ensurePhrase(c) : "";
  if ($("phraseAllBox")) $("phraseAllBox").textContent = c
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
  // Recap box lives on Tests page only; student change on Teacher page
  // must not crash (Sultan button check 2026-12-20).
  if (!$("recapBox") || !$("testMsg")) return;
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
  const phraseGot = ($("phraseInput") ? $("phraseInput").value : "").trim().toLowerCase().replace(/[\s_]+/g,"-");
  if (phraseGot !== ensurePhrase(c).toLowerCase()) { $("testMsg").textContent = t().parentPhraseFirst; showPhrase(); return; }
  quizMode = mode; $("quizBox").innerHTML = "";
  QUIZ.forEach((item, qi) => {
    const p = document.createElement("p"); p.textContent = (qi + 1) + ". " + item.q[quizCode()]; $("quizBox").appendChild(p);
    item.options[quizCode()].forEach((opt, oi) => {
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
  if (QUIZ.some((item,qi)=>!document.querySelector('input[name="quiz'+qi+'"]:checked'))) {
    $("testMsg").textContent=t().answerAll; return; }
  let score = 0;
  QUIZ.forEach((item, qi) => {
    const picked = document.querySelector('input[name="quiz' + qi + '"]:checked');
    if (picked && Number(picked.value) === item.answer) score++;
  });
  const total = QUIZ.length, passed = score >= Math.ceil(total * 0.6);
  if (quizMode === "parent") {
    if (!Array.isArray(c.parentTests)) c.parentTests = [];
    c.parentTests.push({ date: new Date().toISOString(), score, total, testPassed: passed, parentPresentPhrase: true, status: passed ? "passed-parent-present" : "test-failed" });
    save();
    $("testMsg").textContent = t().testScore + ": " + score + "/" + total + ". " + (passed ? t().parentPassPending : t().testFailed);
  } else {
    if (!Array.isArray(c.evaluations)) c.evaluations = [];
    c.evaluations.push({ date: new Date().toISOString(), score, total, parentPresentPhrase: true, status: "parent-present" }); save(); showRecap();
    $("testMsg").textContent = t().testScore + ": " + score + "/" + total + ". " + t().evalSaved + " " + t().evalDue + ": " + nextEvalDue(c);
  }
  quizMode = null; $("quizBox").innerHTML = "";
}
on("recapBtn","click", showRecap);
on("parentTestBtn","click", () => startQuiz("parent"));
on("evalBtn","click", () => startQuiz("eval"));
on("studentSelect","change", () => { showRecap(); showPhrase(); renderStorage(); showEstimate(); });
on("phraseSpeakBtn","click", () => {
  const c = selectedChild();
  if (!c) { $("testMsg").textContent = t().pickStudentFirst; return; }
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { $("testMsg").textContent = t().listenMissing; return; }
  const r = new R(); r.lang = "en-US";
  r.onresult = e => {
    const heard = e.results[0][0].transcript;
    $("phraseInput").value = heard;
    const got = heard.trim().toLowerCase().replace(/[\s_]+/g, "-");
    $("testMsg").textContent = t().phraseHeard + ": " + heard;
  };
  r.onerror = () => { $("testMsg").textContent = t().listenMissing; };
  try { r.start(); } catch(e){}
});
on("enrolVoiceBtn","click", async () => { await msr96Approve("enrol-voice");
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
  try { r.start(); } catch(e){}
});

// Library / report / exam / pairing / voice / school prototype.
function moreLine(text){ const p=document.createElement("p"); p.textContent=text; $("moreBox").appendChild(p); }
on("libraryBtn","click", () => {
  $("moreBox").innerHTML="";
  LESSONS.filter(l => mediaAllowed(l.media)).forEach(l =>
    moreLine(l.media.visual + " " + l.className + " / " + l.subject + " / " + l.topic + " — " + l.media.title));
});
on("reportBtn","click", () => {
  const c=selectedChild(); if(!c){$("moreMsg").textContent=t().pickStudentFirst;return;}
  const r=recapFor(c); const evals=Array.isArray(c.evaluations)?c.evaluations:[];
  const tot=evals.reduce((a,e)=>a+(e.total||0),0), got=evals.reduce((a,e)=>a+(e.score||0),0);
  $("moreBox").innerHTML="";
  moreLine(t().reportNote+": "+c.name+" — "+c.className);
  moreLine(t().lessonsWeek+": "+r.lessons+" | "+t().topicsLearned+": "+(r.topics.join(", ")||"-"));
  moreLine(t().weakAreas+": "+(r.weak.join(", ")||"-")+" | "+t().nextStep+": "+r.next);
  moreLine(t().testScore+": "+(tot?Math.round(100*got/tot)+"%":"-")+" | "+t().evalDue+": "+nextEvalDue(c));
});
on("examBtn","click", () => {
  const c=selectedChild(); if(!c){$("moreMsg").textContent=t().pickStudentFirst;return;}
  $("moreBox").innerHTML=""; moreLine(t().examNote);
  LESSONS.slice(0,5).forEach((l,i)=>moreLine((i+1)+". "+l.topic+": "+l.check[quizCode()]));
});
on("pairBtn","click", () => {
  const c=selectedChild(); if(!c){$("moreMsg").textContent=t().pickStudentFirst;return;}
  const code=String(100000+Math.floor(Math.random()*900000));
  try{sessionStorage.setItem("aiTeacher96.pairing",JSON.stringify({code,expires:Date.now()+300000,child:c.name}));}catch(e){}
  $("moreBox").innerHTML=""; moreLine(t().pairingNote); moreLine(code);
});
on("schoolSubmitBtn","click", () => {
  const school=$("schoolName").value.trim(), book=$("schoolBook").value.trim();
  if(!school||!book||!safe(school+" "+book)){$("moreMsg").textContent=t().blockedMsg;return;}
  let list=[]; try{list=JSON.parse(localStorage.getItem("aiTeacher96.schoolBooks.v1")||"[]");}catch(e){}
  if(list.some(x=>x.school.toLowerCase()===school.toLowerCase()&&x.bookTitle.toLowerCase()===book.toLowerCase())){$("moreMsg").textContent=t().libraryPending;return;}
  list.push({school,bookTitle:book,reviewStatus:"pending-master-admin",usable:false,date:new Date().toISOString()});
  try{localStorage.setItem("aiTeacher96.schoolBooks.v1",JSON.stringify(list));}catch(e){$("moreMsg").textContent=t().authStorageFailed;return;}
  $("moreMsg").textContent=t().libraryPending;
});


/* Simple local parent signup/login (Sultan, 2026-12-20): Teacher page shows big Sign up / Sign in first, teacher below; logged in hides top bar, Teacher first, logout bottom only. Home and
   Core values private internal, no page; Parent/Lessons/Scan/Tests/Library after
   signup/login (auth.js guard in head). No extra login system. Account phrase
   is shown in Parent settings only. Session stays in this phone/browser. */
function authStatusText(status) {
  const d = t();
  return { "fill-all": d.authFillAll, "username-invalid": d.authUsernameInvalid,
    "password-short": d.authPasswordShort, "password-mismatch": d.authPasswordMismatch,
    "user-exists": d.authUserExists, "account-exists-login": d.authAccountExists,
    "wrong-login": d.authWrongLogin, "storage-failed": d.authStorageFailed }[status] || status;
}
document.addEventListener("click", ev => {
  const btn = ev.target.closest ? ev.target.closest(".logoutBtn") : null;
  if (!btn || !window.AT96Auth) return;
  window.AT96Auth.logout(); location.href = "index.html";
});
function renderAuthBar() {
  const acct = window.AT96Auth ? window.AT96Auth.currentAccount() : null; const d = t();
  document.querySelectorAll(".logoutBtn").forEach(btn => {
    btn.hidden = !acct; btn.textContent = d.logout;
  });
  const bottomSection = $("bottomLogoutSection");
  if (bottomSection) bottomSection.hidden = !acct;
  // Account phrase lives in Parent settings only (Sultan 2026-12-20),
  // never in the top welcome bar.
  if ($("accountPhraseBox"))
    $("accountPhraseBox").textContent = acct ? d.accountPhrase + ": " + acct.phrase : "";
  const bar = $("authBar"); if (!bar || !window.AT96Auth) return;
  bar.innerHTML = "";
  if (acct) {
    // Logged in: no top welcome/account clutter, Teacher first clean.
    // Logout is bottom only.
    bar.hidden = true;
    return;
  }
  bar.hidden = false;
  const text = document.createElement("div"); text.className = "authFirstText";
  const title = document.createElement("strong"); title.textContent = d.authFirstTitle;
  const note = document.createElement("span"); note.textContent = d.loginFirstNote;
  text.append(title, note);
  const row = document.createElement("div"); row.className = "authBigRow";
  const signup = document.createElement("a");
  signup.id = "homeSignupBtn"; signup.className = "authBigBtn authBigPrimary";
  signup.href = "signup.html"; signup.textContent = d.signup;
  const login = document.createElement("a");
  login.id = "homeSigninBtn"; login.className = "authBigBtn authBigSecondary";
  login.href = "login.html"; login.textContent = d.login;
  row.append(signup, login);
  bar.append(text, row);
}
function nextAfterAuth() {
  const next = new URLSearchParams(location.search).get("next");
  return window.AT96Auth ? window.AT96Auth.safeNext(next) : "index.html";
}
on("loginForm", "submit", async ev => {
  ev.preventDefault();
  const r = await window.AT96Auth.login({
    username: $("loginUsername").value, password: $("loginPassword").value });
  if (r.ok) location.href = nextAfterAuth();
  else $("loginMsg").textContent = authStatusText(r.status);
});
on("signupForm", "submit", async ev => {
  ev.preventDefault();
  const r = await window.AT96Auth.signup({
    name: $("signupName").value, username: $("signupUsername").value,
    password: $("signupPassword").value, confirm: $("signupConfirm").value });
  if (r.ok) location.href = nextAfterAuth();
  else $("signupMsg").textContent = authStatusText(r.status);
});

on("language","change", applyLanguage);
// Restore saved language before first render: refresh must not reset to
// English until the user changes it.
try {
  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang && I18N[savedLang] && $("language")) $("language").value = savedLang;
} catch (e) {}
applyLanguage();
// Start lesson from Student lessons opens Teacher with topic ready.
try { const pending = localStorage.getItem("aiTeacher96.pendingLesson.v1");
  if (pending && $("question") && $("answerBtn")) {
    localStorage.removeItem("aiTeacher96.pendingLesson.v1");
    $("question").value = pending; $("answerBtn").click(); } } catch(e) {}
let installPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); installPrompt = e;
});
window.addEventListener("appinstalled", () => {
  installPrompt = null; if ($("installMsg")) $("installMsg").textContent = t().installed;
  if ($("installApp")) $("installApp").hidden = true;
});
if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) {
  if ($("installApp")) $("installApp").hidden = true;
}
on("installApp","click", async () => {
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

// Audit fix: encrypted export + delete account/data (local only).
on("exportDataBtn","click", async () => {
  const pw = window.prompt(t().exportData); if (!pw || pw.length < 8) return; await msr96Approve("export-data");
  try {
    const payload = JSON.stringify({exportedAt:new Date().toISOString(),account:window.AT96Auth.currentAccount(),children});
    const enc = await window.AT96Auth.encryptText(pw, payload);
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([enc],{type:"application/json"}));
    a.download="ai-teacher96-export.encrypted.json"; a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    $("setupMsg").textContent=t().dataExported;
  } catch(e){ $("setupMsg").textContent=t().authStorageFailed; }
});
on("deleteAccountBtn","click", async () => {
  if (!window.confirm(t().deleteAccount+"?")) return; await msr96Approve("delete-account");
  const u=accountUsername();
  allChildren=allChildren.filter(c=>c.owner && c.owner!==u); children=[];
  try{localStorage.setItem(KEY,JSON.stringify(allChildren));localStorage.removeItem(STUDENT_KEY);}catch(e){}
  try{ if(window.indexedDB) indexedDB.deleteDatabase("aiTeacher96.books.v1"); }catch(e){}
  if(window.AT96Auth) window.AT96Auth.deleteAccount();
  window.location.replace("signup.html");
});
