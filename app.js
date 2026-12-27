"use strict";
const $ = id => document.getElementById(id);
const on = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };
// Child voice stays on this device (2026-12-27): web speech
// recognition in some browsers sends audio to a server, so only
// start when the browser supports on-device processing
// (processLocally); otherwise fail closed to typing/tapping.
function localRecognizer() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) return null;
  const r = new R();
  if (!("processLocally" in r)) return null;
  r.processLocally = true;
  r.continuous = false;
  return r;
}
const KEY = "aiTeacher96.children.v1";
const LANG_KEY = "aiTeacher96.language.v1";
const I18N = {
  "en-US": { dir: "ltr", free: "Free lifetime booster for every child", teacherPage:"Teacher", lessons:"Student lessons", lessonsNote:"Choose a topic. Start lesson opens the Teacher page.", startLesson:"Start lesson", allSubjects:"All subjects", doneTopic:"Done", progressTopics:"Topics done", myClass:"My class", testsPage:"Tests & recap", libraryPage:"Library", choosePage:"Choose a page", pageNote:"One easy page for each job. Pick where you want to go.", login:"Sign in", authFirstTitle:"Adult login first", signup:"Sign up", logout:"Logout", username:"Username", password:"Password", confirmPassword:"Confirm password", noAccount:"No account yet?", haveAccount:"Already have an account?", loginNote:"An adult signs in first. Then the Teacher, Lessons, Scan, Tests and Library open for your child. Your account stays on this phone.", signupNote:"Parents sign up free for life. No payment, no ads. Account and children data stay in this phone/browser only, no server memory.", loginFirstNote:"An adult signs in first, then your child can learn with the Teacher.", welcome:"Welcome", gateTitle:"A safe teacher for your child", gateNote:"Official book sources in English, Urdu and Punjabi Shahmukhi. An adult signs in first — children never need a login.", trustVoice:"Your child's voice stays on this phone", trustSyllabus:"Answers from the syllabus, with the lesson name shown", trustSafe:"Education only, with a safety check on every answer", localAccount:"Already have an account on this phone?", authFillAll:"Write name, username and password first.", authUsernameInvalid:"Username: 3-30 letters, numbers, dot, dash or underscore.", authPasswordShort:"Password must be at least 8 characters.", authPasswordMismatch:"Passwords do not match.", authUserExists:"This username already exists on this device. Login instead.", authAccountExists:"An account already exists on this device. Login with that account.", authWrongLogin:"Wrong username or password. If you have no account, sign up first.", authStorageFailed:"Could not save the account on this device.", parentSetup: "Parent setup",
    parentNote: "Only parents add children. Data stays in this phone/browser. No server memory.", parentTrustTitle: "For parents — please read first", parentTrust: "Free for life: no payment, no ads, and nothing extra to enter. Your child's name, class and progress stay on this phone. You choose the male or female teacher — there is no default — and you can change it anytime. Add your child below, then hand the phone to your child.",
    childNickname: "Child nickname (not real name)", ageBand: "Age band", parentConsent: "I am the parent/guardian and I allow this child profile on this phone. I can review or delete it anytime.", consentRequired: "Parent/guardian: tick the consent box first.", className: "Class", childGender: "Child gender",
    male: "Male", female: "Female", subjects: "Subjects", chooseGroup: "Choose your group", boardWord: "Board", activityWord: "Try this activity", routineTitle: "72-Day Mind Routine", routineNote: "72 learning days, 5 days a week with 2 rest days, 10-20 minutes by age. Every day something new: memory, puzzle, story, breathing, discipline, creativity and a question. Revision means recall first, then check - not reteaching. No scores, ranking or labels. Stop for the day if your child is frustrated or tired.", routineDay: "Day", routineProgress: "Progress", routineDone: "Mark day done", routineRevision: "Recall first, then check these earlier days", routineMinutes: "minutes", routineAgeNote: "Younger children say or draw; older children write and explain.", monthlyTitle: "Monthly Learning Progress Check", monthlyNote: "Parent only. This is a learning progress check, not a psychological diagnosis. No scores, ranking or labels. Records stay on this phone for the parent only. Urdu and English are both fair - use the language your child understands better. Stop if your child is frustrated.", monthlyConsent: "I am the parent or guardian and I agree to save this check on this phone.", monthlyMemory: "Remembering earlier days", monthlyUnderstanding: "Explaining in own words", monthlyConfidence: "Trying new activities", monthlyEase: "With ease", monthlyHint: "With a hint", monthlyPractice: "Needs more practice", monthlySave: "Save check and make next month plan", monthlyPlan: "Next month plan sheet", monthlyFocus: "Gentle focus", monthlyContinue: "Continue 5 days a week, 2 rest days, recall first then check. Stop when frustrated or tired.", monthlyNeedConsent: "Please tick parent consent first.", allBoards: "All boards", subjectWord: "Subject", boardVerify: "verify with board", catalogNote: "class-subject entries", boardNote: "Common subjects are shown for national boards. Where marked verify, confirm with your board or school.", comingSoon: "Lessons coming soon", lessonsWord: "lessons", classWord: "Class", maths: "Maths", science: "Science",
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
    moreTools:"Library, report, exam & pairing", moreNote:"Educational library is strictly filtered. Reports and exams stay on this device. Pairing and school library are honest prototypes, not connected yet.", showLibrary:"Show educational library", progressReport:"Progress report", startExam:"Start exam", pairPhone:"Parent-phone pairing code", schoolName:"School name", schoolBook:"School book title", schoolSubmit:"Submit school book for Master Admin approval", libraryPending:"Submitted. Pending Master Admin approval; not usable yet.", pairingNote:"Pairing code (5 minutes). Real peer connection is not connected yet; no server memory.", voicePhraseOnly:"Phrase matched. Speaker recognition is still pending; no audio stored, no face/photo.", voiceNotEnrolled:"Child voice is not enrolled yet. Enrol only in parent profile settings by repeating the phrase.", examNote:"Exam questions from labelled curriculum. One parent must be present.", reportNote:"Progress report (this device only)", exportData:"Export my data (encrypted)", deleteAccount:"Delete account and my data", dataExported:"Encrypted export downloaded. Keep its password safe; without it the file cannot be opened.", accountDeleted:"Account and your data on this device deleted.", footer: "AI Teacher 96 — a free lifetime booster. An adult signs in first; children learn safely, education only.",
    noStudent: "No student yet", maleTeacher: "Male teacher", femaleTeacher: "Zara style female teacher",
    assignedFor: "assigned for", teacherRule: "No default teacher. Parents choose male or female teacher for each child and can change anytime.", chooseTeacher: "Choose teacher", chooseTeacherRequired: "Parent must choose male or female teacher.",
    teacherGender: "Teacher", parentTeacherSetting: "Parent setting: teacher for selected student",
    teacherChangeNote: "No default. Parents choose the teacher and can change anytime.", teacherChanged: "Teacher changed and saved on this device.",
    willAssignMale: "Male teacher will be assigned.", willAssignFemale: "Female teacher will be assigned.", teacherTalking: "Teacher is speaking", reactListening: "Teacher is listening", reactThinking: "Teacher is thinking", reactHappy: "Well done!", reactEncourage: "Good try, you can do it", reactGentle: "Almost there, let us fix it together", reactQuestion: "Now you try", reactRest: "Teacher is resting", teacherSilent: "Teacher is silent", talkingFaceNote: "Animated teacher face: mouth moves with the voice, stops when silent. No heavy video.",
    required: "Parent, child, class and at least one subject are required.", deleteChild:"Delete selected child", duplicateChild:"This child is already added.", invalidClass:"Class must be 1 to 12.", answerAll:"Answer every question first.", parentPhraseFirst:"Parent: write or speak the account phrase first, then start the test.", fileTooBig:"Photo is too large or not an image. Choose a smaller image.",
    saved: "Saved on this device only.", blockedMsg: "Blocked by the safety filter.", tellParent: "Please tell your parent or a trusted grown-up about this right away.",
    voiceMissing: "Voice for this language is not installed on this phone. Text is shown; install the language voice in phone settings to hear it.", voiceGenderFallback: "This phone has no matching male/female voice for this language, so pitch is adjusted instead. Install a matching voice in phone settings for a real male/female teacher voice.",
    listenMissing: "Voice recognition is not available in this browser.", listening: "Listening… speak now.",
    askPlaceholder: "Teach me fractions", whatLearn: "What would you like to learn today?", notInSyllabus: "This is not in your syllabus yet. Please ask about a lesson from your class.", thinking: "Teacher is thinking...", bigListen: "▶ Listen and learn", micAsk: "🎤 Ask by voice", easyNote: "Easy: press the big button. The teacher will speak.", urduRecorded: "Urdu recorded voice is playing.",
    webpDone: "WebP scan saved on this device. Original photo was not stored.",
    scanFail: "Could not read that image.", checkQ: "Now you try:", ocrDone: "Free local OCR read the page on this device. Check the text, then it saves." },
  "ur-PK": { dir: "rtl", free: "ہر بچے کے لیے زندگی بھر مفت مدد", teacherPage:"استاد", lessons:"طالب علم کے اسباق", lessonsNote:"موضوع منتخب کریں۔ سبق شروع کرنے سے استاد والا صفحہ کھلے گا۔", startLesson:"سبق شروع کریں", allSubjects:"تمام مضامین", doneTopic:"ہو گیا", progressTopics:"مکمل موضوعات", myClass:"میری جماعت", testsPage:"ٹیسٹ اور جائزہ", libraryPage:"لائبریری", choosePage:"صفحہ منتخب کریں", pageNote:"ہر کام کے لیے ایک آسان صفحہ۔ منتخب کریں کہاں جانا ہے۔", login:"سائن ان", authFirstTitle:"پہلے بڑے کا لاگ ان", signup:"سائن اپ", logout:"لاگ آؤٹ", username:"صارف نام", password:"پاس ورڈ", confirmPassword:"پاس ورڈ دوبارہ لکھیں", noAccount:"ابھی اکاؤنٹ نہیں ہے؟", haveAccount:"پہلے سے اکاؤنٹ ہے؟", loginNote:"پہلے کوئی بڑا سائن ان کرے۔ پھر استاد، اسباق، اسکین، ٹیسٹ اور لائبریری آپ کے بچے کے لیے کھلیں گے۔ آپ کا اکاؤنٹ اسی فون پر رہتا ہے۔", signupNote:"والدین شروع میں مفت سائن اپ کریں۔ شروع میں کوئی ادائیگی نہیں، کوئی اشتہار نہیں۔ اکاؤنٹ اور بچوں کا ڈیٹا صرف اسی فون/براؤزر میں رہتا ہے، سرور میموری نہیں۔", loginFirstNote:"پہلے کوئی بڑا سائن ان کرے، پھر آپ کا بچہ استاد سے سیکھ سکتا ہے۔", welcome:"خوش آمدید", gateTitle:"آپ کے بچے کے لیے محفوظ استاد", gateNote:"انگریزی، اردو اور پنجابی شاہ مکھی میں Official book sources", trustVoice:"آپ کے بچے کی آواز اسی فون پر رہتی ہے", trustSyllabus:"جواب نصاب سے، سبق کے نام کے ساتھ", trustSafe:"صرف تعلیم، ہر جواب پر حفاظتی جانچ", localAccount:"اس فون پر پہلے سے اکاؤنٹ ہے؟", authFillAll:"پہلے نام، صارف نام اور پاس ورڈ لکھیں۔", authUsernameInvalid:"صارف نام: 3 سے 30 حروف، نمبر، نقطہ، ڈیش یا انڈر اسکور۔", authPasswordShort:"پاس ورڈ کم از کم 8 حروف کا ہو۔", authPasswordMismatch:"پاس ورڈ ایک جیسے نہیں ہیں۔", authUserExists:"یہ صارف نام اس آلے پر پہلے سے ہے۔ لاگ ان کریں۔", authAccountExists:"اس آلے پر پہلے سے اکاؤنٹ ہے۔ اسی اکاؤنٹ سے لاگ ان کریں۔", authWrongLogin:"صارف نام یا پاس ورڈ غلط ہے۔ اکاؤنٹ نہیں ہے تو پہلے سائن اپ کریں۔", authStorageFailed:"اکاؤنٹ اس آلے پر محفوظ نہیں ہو سکا۔", parentSetup: "والدین کی ترتیب",
    parentNote: "صرف والدین بچے شامل کرتے ہیں۔ ڈیٹا اسی فون/براؤزر میں رہتا ہے۔ سرور میموری نہیں ہے۔", parentTrustTitle: "والدین کے لیے — پہلے یہ پڑھیں", parentTrust: "شروع میں مفت ہے: کوئی ادائیگی نہیں، کوئی اشتہار نہیں اور کوئی کلید نہیں لکھنی۔ آپ کے بچے کا نام، جماعت اور پیش رفت اسی فون میں رہتی ہے۔ مرد یا خاتون استاد آپ خود چنتے ہیں — کوئی طے شدہ انتخاب نہیں — اور آپ اسے کسی بھی وقت بدل سکتے ہیں۔ نیچے اپنے بچے کا اندراج کریں، پھر فون بچے کو دے دیں۔",
    childNickname: "بچے کا پیار کا نام (اصل نام نہیں)", ageBand: "عمر کا گروپ", parentConsent: "میں والد/والدہ یا سرپرست ہوں اور اس فون پر بچے کی پروفائل کی اجازت دیتا/دیتی ہوں۔ میں کسی بھی وقت دیکھ یا حذف کر سکتا/سکتی ہوں۔", consentRequired: "والد/والدہ: پہلے اجازت والے خانے پر نشان لگائیں۔", className: "جماعت", childGender: "بچے کی جنس",
    male: "لڑکا", female: "لڑکی", subjects: "مضامین", chooseGroup: "اپنا گروپ چنیں", boardWord: "بورڈ", activityWord: "یہ سرگرمی کریں", routineTitle: "72 دن ذہنی معمول", routineNote: "72 سیکھنے کے دن، ہفتے میں 5 دن اور 2 آرام کے دن، عمر کے مطابق 10 سے 20 منٹ۔ ہر دن کچھ نیا: یادداشت، پہیلی، کہانی، سانس، نظم و ضبط، تخلیق اور سوال۔ دہرائی کا مطلب پہلے خود یاد کرنا، پھر دیکھنا ہے۔ کوئی نمبر، درجہ یا لیبل نہیں۔ بچہ پریشان یا تھکا ہو تو اس دن رک جائیں۔", routineDay: "دن", routineProgress: "پیش رفت", routineDone: "دن مکمل نشان لگائیں", routineRevision: "پہلے خود یاد کریں، پھر یہ پرانے دن دیکھیں", routineMinutes: "منٹ", routineAgeNote: "چھوٹے بچے بولیں یا تصویر بنائیں؛ بڑے بچے لکھیں اور سمجھائیں۔", monthlyTitle: "ماہانہ سیکھنے کی پیش رفت جانچ", monthlyNote: "صرف والدین کے لیے۔ یہ سیکھنے کی پیش رفت جانچ ہے، نفسیاتی تشخیص نہیں۔ کوئی نمبر، درجہ یا لیبل نہیں۔ ریکارڈ صرف والدین کے لیے اسی فون پر رہتا ہے۔ اردو اور انگریزی دونوں درست ہیں، وہ زبان استعمال کریں جو بچہ بہتر سمجھتا ہے۔ بچہ پریشان ہو تو رک جائیں۔", monthlyConsent: "میں والدین یا سرپرست ہوں اور یہ جانچ اسی فون پر محفوظ کرنے پر راضی ہوں۔", monthlyMemory: "پرانے دن یاد کرنا", monthlyUnderstanding: "اپنے الفاظ میں سمجھانا", monthlyConfidence: "نئی سرگرمیاں آزمانا", monthlyEase: "آسانی سے", monthlyHint: "اشارے سے", monthlyPractice: "مزید مشق چاہیے", monthlySave: "جانچ محفوظ کریں اور اگلے مہینے کا منصوبہ بنائیں", monthlyPlan: "اگلے مہینے کا منصوبہ", monthlyFocus: "نرم توجہ", monthlyContinue: "ہفتے میں 5 دن جاری رکھیں، 2 آرام کے دن، پہلے یاد کریں پھر دیکھیں۔ پریشانی یا تھکن پر رک جائیں۔", monthlyNeedConsent: "پہلے والدین کی رضامندی پر نشان لگائیں۔", allBoards: "تمام بورڈ", subjectWord: "مضمون", boardVerify: "بورڈ سے تصدیق کریں", catalogNote: "جماعت-مضمون اندراج", boardNote: "قومی بورڈز کے عام مضامین دکھائے گئے ہیں۔ جہاں تصدیق لکھا ہے وہاں اپنے بورڈ یا اسکول سے تصدیق کریں۔", comingSoon: "اسباق جلد آ رہے ہیں", lessonsWord: "اسباق", classWord: "جماعت", maths: "ریاضی", science: "سائنس",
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
    moreTools:"لائبریری، رپورٹ، امتحان اور جوڑنا", moreNote:"تعلیمی لائبریری سختی سے فلٹر ہے۔ رپورٹ اور امتحان اسی آلے پر رہتے ہیں۔ جوڑنا اور اسکول لائبریری ابھی نمونہ ہیں، منسلک نہیں۔", showLibrary:"تعلیمی لائبریری دکھائیں", progressReport:"پیش رفت رپورٹ", startExam:"امتحان شروع کریں", pairPhone:"والدین فون جوڑنے کا کوڈ", schoolName:"اسکول کا نام", schoolBook:"اسکول کتاب کا نام", schoolSubmit:"ماسٹر ایڈمن منظوری کے لیے اسکول کتاب بھیجیں", libraryPending:"بھیج دیا گیا۔ ماسٹر ایڈمن منظوری باقی ہے؛ ابھی قابل استعمال نہیں۔", pairingNote:"جوڑنے کا کوڈ (5 منٹ)۔ والدین اپنے فون پر اکاؤنٹ فقرے سے منظور کریں گے۔ اصل رابطہ ابھی منسلک نہیں؛ سرور میموری نہیں۔", voicePhraseOnly:"فقرہ مل گیا۔ آواز کی اصل پہچان ابھی باقی ہے؛ آواز محفوظ نہیں، چہرہ/تصویر نہیں۔", voiceNotEnrolled:"بچے کی آواز ابھی شامل نہیں۔ صرف والدین پروفائل سیٹنگز میں فقرہ دہرا کر شامل کریں۔", examNote:"امتحانی سوال نصاب سے ہیں۔ والدین میں سے ایک کا ساتھ ضروری ہے؛ 96 تصدیق باقی ہے، جھوٹا پاس نہیں لکھا جائے گا۔", reportNote:"پیش رفت رپورٹ (صرف اسی آلے پر)", exportData:"میرا ڈیٹا برآمد کریں (خفیہ)", deleteAccount:"اکاؤنٹ اور میرا ڈیٹا حذف کریں", dataExported:"خفیہ برآمد ڈاؤن لوڈ ہو گئی۔ اس کا پاس ورڈ محفوظ رکھیں۔", accountDeleted:"اکاؤنٹ اور اس آلے پر آپ کا ڈیٹا حذف ہو گیا۔", footer: "AI Teacher 96 — زندگی بھر مفت مدد۔ پہلے بڑا سائن ان کرے؛ بچے محفوظ طریقے سے سیکھیں، صرف تعلیم۔",
    noStudent: "ابھی کوئی طالب علم نہیں", maleTeacher: "مرد استاد", femaleTeacher: "زارا طرز خاتون استاد",
    assignedFor: "کے لیے مقرر ہے", teacherRule: "کوئی پہلے سے مقرر استاد نہیں ہے۔ والدین ہر بچے کے لیے مرد یا خاتون استاد خود منتخب کریں اور کبھی بھی بدل سکتے ہیں۔", chooseTeacher: "استاد منتخب کریں", chooseTeacherRequired: "والدین کو مرد یا خاتون استاد منتخب کرنا ضروری ہے۔",
    teacherGender: "استاد", parentTeacherSetting: "والدین کی ترتیب: منتخب طالب علم کا استاد",
    teacherChangeNote: "کوئی پہلے سے مقرر نہیں ہے۔ والدین استاد خود منتخب کریں اور کبھی بھی بدل سکتے ہیں۔", teacherChanged: "استاد بدل گیا اور اسی آلے پر محفوظ ہو گیا۔",
    willAssignMale: "مرد استاد مقرر ہوگا۔", willAssignFemale: "خاتون استاد مقرر ہوگی۔", teacherTalking: "استاد بول رہے ہیں", reactListening: "استاد سن رہے ہیں", reactThinking: "استاد سوچ رہے ہیں", reactHappy: "شاباش!", reactEncourage: "اچھی کوشش، آپ کر سکتے ہیں", reactGentle: "قریب پہنچ گئے، مل کر درست کرتے ہیں", reactQuestion: "اب آپ کوشش کریں", reactRest: "استاد آرام کر رہے ہیں", teacherSilent: "استاد خاموش ہیں", talkingFaceNote: "متحرک استاد کا چہرہ: آواز کے ساتھ منہ ہلتا ہے، خاموشی پر رک جاتا ہے۔ بھاری ویڈیو نہیں ہے۔",
    required: "والد/والدہ، بچہ، جماعت اور کم از کم ایک مضمون ضروری ہے۔", deleteChild:"منتخب بچہ حذف کریں", duplicateChild:"یہ بچہ پہلے سے شامل ہے۔", invalidClass:"جماعت 1 سے 12 تک ہو۔", answerAll:"پہلے ہر سوال کا جواب دیں۔", parentPhraseFirst:"والد/والدہ: پہلے اکاؤنٹ فقرہ لکھیں یا بولیں، پھر ٹیسٹ شروع کریں۔", fileTooBig:"تصویر بہت بڑی ہے یا تصویر نہیں ہے۔ چھوٹی تصویر منتخب کریں۔",
    saved: "صرف اسی آلے پر محفوظ ہو گیا۔", blockedMsg: "حفاظتی فلٹر نے روک دیا۔", tellParent: "براہ کرم یہ بات فوراً اپنے والدین یا کسی بڑے کو بتاؤ۔",
    voiceMissing: "اس سوال کی ریکارڈ شدہ آواز نہیں ہے۔ متن پڑھیں، یا سبق منتخب کر کے بڑا بٹن دبائیں، استاد اردو میں بولے گا۔", voiceGenderFallback: "اس فون میں اس زبان کی ملتی جلتی مرد/عورت آواز نہیں ہے، اس لیے آواز کا اتار چڑھاؤ بدلا گیا ہے۔ اصل مرد/عورت استاد آواز کے لیے فون سیٹنگز میں ملتی آواز انسٹال کریں۔",
    listenMissing: "اس براؤزر میں آواز کی پہچان دستیاب نہیں ہے۔", listening: "سن رہا ہے… اب بولو۔",
    askPlaceholder: "مجھے کسر سکھائیں", whatLearn: "آج آپ کیا سیکھنا چاہتے ہیں؟", notInSyllabus: "یہ ابھی آپ کے نصاب میں نہیں ہے۔ براہ کرم اپنی جماعت کے سبق کے بارے میں پوچھیں۔", thinking: "استاد سوچ رہا ہے...", bigListen: "▶ سنیں اور سیکھیں", micAsk: "🎤 بول کر پوچھیں", easyNote: "آسان ہے: بڑا بٹن دبائیں، استاد اردو میں بولے گا۔ فون میں اردو آواز ہونا ضروری نہیں۔", urduRecorded: "اردو ریکارڈ شدہ آواز چل رہی ہے۔",
    webpDone: "WebP اسکین اسی آلے پر محفوظ ہو گیا۔ اصل تصویر محفوظ نہیں ہوئی۔",
    scanFail: "یہ تصویر پڑھی نہیں جا سکی۔", checkQ: "اب آپ کوشش کریں:", ocrDone: "مفت مقامی OCR نے اسی آلے پر صفحہ پڑھ لیا۔ متن جانچ لیں۔" },
  "pa-PK": { dir: "rtl", free: "ہر بچے لئی زندگی بھر مفت مدد", teacherPage:"استاد", lessons:"طالب علم دے سبق", lessonsNote:"موضوع چنو۔ سبق شروع کرن نال استاد والا صفحہ کھلے گا۔", startLesson:"سبق شروع کرو", allSubjects:"سارے مضمون", doneTopic:"ہو گیا", progressTopics:"مکمل موضوع", myClass:"میری جماعت", testsPage:"ٹیسٹ تے جائزہ", libraryPage:"لائبریری", choosePage:"صفحہ چنو", pageNote:"ہر کم لئی اک سوکھا صفحہ۔ چنو کتھے جانا اے۔", login:"سائن ان", authFirstTitle:"پہلاں وڈے دا لاگ ان", signup:"سائن اپ", logout:"لاگ آؤٹ", username:"ورتن والا ناں", password:"پاس ورڈ", confirmPassword:"پاس ورڈ فیر لکھو", noAccount:"ہالے اکاؤنٹ نئیں اے؟", haveAccount:"پہلاں توں اکاؤنٹ اے؟", loginNote:"پہلاں کوئی وڈا سائن ان کرے۔ فیر استاد، سبق، اسکین، ٹیسٹ تے لائبریری تہاڈے بچے لئی کھلن گے۔ تہاڈا اکاؤنٹ ایسے فون تے رہندا اے۔", signupNote:"ماں پیو شروع وچ مفت سائن اپ کرن۔ شروع وچ کوئی ادائیگی نئیں، کوئی اشتہار نئیں۔ اکاؤنٹ تے بچیاں دا ڈیٹا صرف ایسے فون/براؤزر وچ رہندا اے، سرور میموری نئیں۔", loginFirstNote:"پہلاں کوئی وڈا سائن ان کرے، فیر تہاڈا بچہ استاد کولوں سکھ سکدا اے۔", welcome:"جی آیاں نوں", gateTitle:"تہاڈے بچے لئی محفوظ استاد", gateNote:"انگریزی، اردو تے پنجابی شاہ مکھی وچ Official book sources", trustVoice:"تہاڈے بچے دی آواز ایسے فون تے رہندی اے", trustSyllabus:"جواب نصاب توں، سبق دے ناں نال", trustSafe:"صرف تعلیم، ہر جواب تے حفاظتی جانچ", localAccount:"ایس فون تے پہلاں توں اکاؤنٹ اے؟", authFillAll:"پہلاں ناں، ورتن والا ناں تے پاس ورڈ لکھو۔", authUsernameInvalid:"ورتن والا ناں: 3 توں 30 حرف، نمبر، نقطہ، ڈیش یا انڈر اسکور۔", authPasswordShort:"پاس ورڈ گھٹ توں گھٹ 8 حرفاں دا ہووے۔", authPasswordMismatch:"پاس ورڈ اک جہے نئیں نیں۔", authUserExists:"ایہہ ورتن والا ناں ایسے آلے تے پہلاں توں اے۔ لاگ ان کرو۔", authAccountExists:"ایسے آلے تے پہلاں توں اکاؤنٹ اے۔ اوسے اکاؤنٹ نال لاگ ان کرو۔", authWrongLogin:"ورتن والا ناں یا پاس ورڈ غلط اے۔ اکاؤنٹ نئیں اے تے پہلاں سائن اپ کرو۔", authStorageFailed:"اکاؤنٹ ایسے آلے تے محفوظ نئیں ہو سکیا۔", parentSetup: "ماں پیو دی ترتیب",
    parentNote: "صرف ماں پیو بچے شامل کردے نیں۔ ڈیٹا ایسے فون/براؤزر وچ رہندا اے۔ سرور میموری نئیں اے۔", parentTrustTitle: "ماں پیو لئی — پہلاں ایہہ پڑھو", parentTrust: "شروع وچ مفت اے: کوئی ادائیگی نئیں، کوئی اشتہار نئیں تے کوئی کنجی نئیں لکھنی۔ تہاڈے بچے دا ناں، جماعت تے ترقی ایسے فون وچ رہندی اے۔ مرد یا عورت استاد تسی آپ چنندے او — کوئی طے شدہ چناؤ نئیں — تے تسی ایس نوں کدے وی بدل سکدے او۔ تھلے اپنے بچے دا اندراج کرو، فیر فون بچے نوں دے دیو۔",
    childNickname: "بچے دا پیار دا ناں (اصل ناں نئیں)", ageBand: "عمر دا گروپ", parentConsent: "میں ماں پیو یا سرپرست آں تے ایس فون تے بچے دی پروفائل دی اجازت دیندا/دیندی آں۔ میں کدے وی ویکھ یا مٹا سکدا/سکدی آں۔", consentRequired: "ماں پیو: پہلاں اجازت والے خانے تے نشان لاؤ۔", className: "جماعت", childGender: "بچے دی جنس",
    male: "منڈا", female: "کڑی", subjects: "مضمون", chooseGroup: "اپنا گروپ چنو", boardWord: "بورڈ", activityWord: "ایہہ سرگرمی کرو", routineTitle: "72 دن ذہنی معمول", routineNote: "72 سکھن دے دن، ہفتے وچ 5 دن تے 2 آرام دے دن، عمر دے حساب نال 10 توں 20 منٹ۔ ہر دن کجھ نواں: یاد، پہیلی، کہانی، ساہ، نظم و ضبط، تخلیق تے سوال۔ دہرائی دا مطلب پہلاں آپ یاد کرنا، فیر ویکھنا اے۔ کوئی نمبر، درجہ یا لیبل نہیں۔ بچہ پریشان یا تھکا ہووے تے اوس دن رک جاؤ۔", routineDay: "دن", routineProgress: "ترقی", routineDone: "دن مکمل نشان لاؤ", routineRevision: "پہلاں آپ یاد کرو، فیر ایہہ پرانے دن ویکھو", routineMinutes: "منٹ", routineAgeNote: "چھوٹے بچے بولن یا تصویر بنان؛ وڈے بچے لکھن تے سمجھان۔", monthlyTitle: "مہینے وار سکھن دی ترقی جانچ", monthlyNote: "صرف ماں پیو لئی۔ ایہہ سکھن دی ترقی جانچ اے، نفسیاتی تشخیص نہیں۔ کوئی نمبر، درجہ یا لیبل نہیں۔ ریکارڈ صرف ماں پیو لئی ایسے فون اتے رہندا اے۔ اردو تے انگریزی دوویں ٹھیک نیں، اوہ زبان ورتو جہڑی بچہ ودھ سمجھدا اے۔ بچہ پریشان ہووے تے رک جاؤ۔", monthlyConsent: "میں ماں پیو یا سرپرست آں تے ایہہ جانچ ایسے فون اتے سنبھالن اتے راضی آں۔", monthlyMemory: "پرانے دن یاد کرنا", monthlyUnderstanding: "اپنے لفظاں وچ سمجھانا", monthlyConfidence: "نویاں سرگرمیاں آزمانا", monthlyEase: "سوکھ نال", monthlyHint: "اشارے نال", monthlyPractice: "ہور مشق چاہیدی اے", monthlySave: "جانچ سنبھالو تے اگلے مہینے دا منصوبہ بناؤ", monthlyPlan: "اگلے مہینے دا منصوبہ", monthlyFocus: "نرم دھیان", monthlyContinue: "ہفتے وچ 5 دن جاری رکھو، 2 آرام دے دن، پہلاں یاد کرو فیر ویکھو۔ پریشانی یا تھکن اتے رک جاؤ۔", monthlyNeedConsent: "پہلاں ماں پیو دی رضامندی اتے نشان لاؤ۔", allBoards: "سارے بورڈ", subjectWord: "مضمون", boardVerify: "بورڈ توں تصدیق کرو", catalogNote: "جماعت-مضمون اندراج", boardNote: "قومی بورڈاں دے عام مضمون وکھائے گئے نیں۔ جتھے تصدیق لکھیا اے اوتھے اپنے بورڈ یا اسکول توں تصدیق کرو۔", comingSoon: "سبق جلدی آ رہے نیں", lessonsWord: "سبق", classWord: "جماعت", maths: "حساب", science: "سائنس",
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
    moreTools:"لائبریری، رپورٹ، امتحان تے جوڑنا", moreNote:"تعلیمی لائبریری سختی نال فلٹر اے۔ رپورٹ تے امتحان ایسے آلے تے رہندے نیں۔ جوڑنا تے اسکول لائبریری ہالے نمونہ نیں، منسلک نئیں۔", showLibrary:"تعلیمی لائبریری وکھاؤ", progressReport:"اگے ودھن دی رپورٹ", startExam:"امتحان شروع کرو", pairPhone:"ماں پیو فون جوڑن دا کوڈ", schoolName:"اسکول دا ناں", schoolBook:"اسکول کتاب دا ناں", schoolSubmit:"ماسٹر ایڈمن منظوری لئی اسکول کتاب بھیجو", libraryPending:"بھیج دتا گیا۔ ماسٹر ایڈمن منظوری باقی اے؛ ہالے قابل استعمال نئیں۔", pairingNote:"جوڑن دا کوڈ (5 منٹ)۔ ماں پیو اپنے فون تے اکاؤنٹ فقرے نال منظور کرن گے۔ اصل رابطہ ہالے منسلک نئیں؛ سرور میموری نئیں۔", voicePhraseOnly:"فقرہ مل گیا۔ آواز دی اصل پہچان ہالے باقی اے؛ آواز محفوظ نئیں، چہرہ/تصویر نئیں۔", voiceNotEnrolled:"بچے دی آواز ہالے شامل نئیں۔ صرف ماں پیو پروفائل سیٹنگز وچ فقرہ دہرا کے شامل کرو۔", examNote:"امتحانی سوال نصاب توں نیں۔ ماں پیو وچوں اک دا نال ضروری اے؛ 96 تصدیق باقی اے، جھوٹا پاس نئیں لکھیا جائے گا۔", reportNote:"اگے ودھن دی رپورٹ (صرف ایسے آلے تے)", exportData:"میرا ڈیٹا برآمد کرو (خفیہ)", deleteAccount:"اکاؤنٹ تے میرا ڈیٹا مٹاؤ", dataExported:"خفیہ برآمد ڈاؤن لوڈ ہو گئی۔ پاس ورڈ سنبھال کے رکھو۔", accountDeleted:"اکاؤنٹ تے ایس آلے تے تہاڈا ڈیٹا مٹ گیا۔", footer: "AI Teacher 96 — زندگی بھر مفت مدد۔ پہلاں وڈا سائن ان کرے؛ بچے محفوظ طریقے نال سکھن، صرف تعلیم۔",
    noStudent: "ہالے کوئی طالب علم نئیں", maleTeacher: "مرد استاد", femaleTeacher: "زارا طرز خاتون استاد",
    assignedFor: "لئی مقرر اے", teacherRule: "کوئی پہلاں توں مقرر استاد نئیں اے۔ ماں پیو ہر بچے لئی مرد یا خاتون استاد خود چنن تے کدے وی بدل سکدے نیں۔", chooseTeacher: "استاد چنو", chooseTeacherRequired: "ماں پیو نوں مرد یا خاتون استاد چننا ضروری اے۔",
    teacherGender: "استاد", parentTeacherSetting: "ماں پیو دی ترتیب: چنے طالب علم دا استاد",
    teacherChangeNote: "کوئی پہلاں توں مقرر نئیں اے۔ ماں پیو استاد خود چنن تے کدے وی بدل سکدے نیں۔", teacherChanged: "استاد بدل گیا تے ایسے آلے تے محفوظ ہو گیا۔",
    willAssignMale: "مرد استاد مقرر ہووے گا۔", willAssignFemale: "خاتون استاد مقرر ہووے گی۔", teacherTalking: "استاد بول رہے نیں", reactListening: "استاد سن رہے نیں", reactThinking: "استاد سوچ رہے نیں", reactHappy: "شاباش!", reactEncourage: "چنگی کوشش، تسیں کر سکدے او", reactGentle: "نیڑے پہنچ گئے، رل کے ٹھیک کرنے آں", reactQuestion: "ہن تسیں کوشش کرو", reactRest: "استاد آرام کر رہے نیں", teacherSilent: "استاد خاموش نیں", talkingFaceNote: "متحرک استاد دا چہرہ: آواز نال منہ ہلدا اے، خاموشی تے رک جاندا اے۔ بھاری ویڈیو نئیں اے۔",
    required: "ماں پیو، بچہ، جماعت تے گھٹ توں گھٹ اک مضمون ضروری اے۔", deleteChild:"چنیا بچہ مٹاؤ", duplicateChild:"ایہہ بچہ پہلاں توں شامل اے۔", invalidClass:"جماعت 1 توں 12 تک ہووے۔", answerAll:"پہلاں ہر سوال دا جواب دیو۔", parentPhraseFirst:"ماں پیو: پہلاں اکاؤنٹ فقرہ لکھو یا بولو، فیر ٹیسٹ شروع کرو۔", fileTooBig:"تصویر بہت وڈی اے یا تصویر نئیں اے۔ چھوٹی تصویر چنو۔",
    saved: "صرف ایسے آلے تے محفوظ ہو گیا۔", blockedMsg: "حفاظتی فلٹر نے روک دتا۔", tellParent: "مہربانی کر کے ایہ گل فوراً اپنے ماں پیو یا کسے وڈے نوں دسو۔",
    voiceMissing: "ایس زبان دی آواز ایس فون وچ انسٹال نئیں اے۔ متن وکھایا گیا اے؛ سنن لئی فون سیٹنگز وچ زبان دی آواز انسٹال کرو۔", voiceGenderFallback: "ایس فون وچ ایس زبان دی ملدی مرد/عورت آواز نئیں اے، ایس لئی آواز دا اتار چڑھاؤ بدلیا گیا اے۔ اصل مرد/عورت استاد آواز لئی فون سیٹنگز وچ ملدی آواز انسٹال کرو۔",
    listenMissing: "ایس براؤزر وچ آواز دی پہچان دستیاب نئیں اے۔", listening: "سن رہیا اے… ہن بولو۔",
    askPlaceholder: "مینوں کسر سکھاؤ", whatLearn: "اج تسیں کی سکھنا چاہندے او؟", notInSyllabus: "ایہہ ہالے تہاڈے نصاب وچ نہیں اے۔ مہربانی کر کے اپنی جماعت دے سبق بارے پچھو۔", thinking: "استاد سوچ رہیا اے...", bigListen: "▶ سنو تے سکھو", micAsk: "🎤 بول کے پچھو", easyNote: "سوکھا اے: وڈا بٹن دباؤ، استاد بولے گا۔", urduRecorded: "اردو ریکارڈ شدہ آواز چل رہی اے۔",
    webpDone: "WebP اسکین ایسے آلے تے محفوظ ہو گیا۔ اصل تصویر محفوظ نئیں ہوئی۔",
    scanFail: "ایہہ تصویر پڑھی نئیں جا سکی۔", checkQ: "ہن تسیں کوشش کرو:", ocrDone: "مفت مقامی OCR نے ایسے آلے تے صفحہ پڑھ لیا۔ متن جانچ لو۔" }
};
// Free local curriculum chunks (class/subject/chapter/page labelled),
// expanded one by one. Local curriculum, not a verified textbook.
// Every chunk: example, filtered educational visual, check question,
// weak-area next step, answers in Urdu/English/Punjabi Shahmukhi.
// Sultan 2026-12-27: invented lessons deleted. Only verified
// official-book lessons may enter here, with full source line
// Board/Syllabus/Publisher/Book/Chapter/Lesson/Page/Paragraph
// and a licence that allows unchanged book wording. Empty until
// a real book is checked page by page (see books.js).
const LESSONS = [];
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
  sel.textContent="";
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
  const clsSel=$("subjectClass"), grpSel=$("subjectGroup"),
    boardSel=$("subjectBoard"), subSel=$("subjectFilter"), langSel=$("subjectLanguage"),
    dict=t(), lg=subjectLang();
  const catalog=window.AT96_GRADE_SUBJECT_CATALOG||[];
  if(clsSel && !clsSel.options.length){
    for(let c=1;c<=12;c++){ const o=document.createElement("option");
      o.value=c; o.textContent=(dict.classWord||"Class")+" "+c; clsSel.appendChild(o); }
    clsSel.value="5";
    clsSel.addEventListener("change",()=>{ fillGroupSelect(grpSel,clsSel.value,"");
      if(subSel) subSel.dataset.cls=""; renderSubjectTiles(); });
    if(grpSel) grpSel.addEventListener("change",renderSubjectTiles);
    if(boardSel) boardSel.addEventListener("change",renderSubjectTiles);
    if(subSel) subSel.addEventListener("change",renderSubjectTiles);
    if(langSel) langSel.addEventListener("change",()=>{ const main=$("language");
      if(main){ main.value=langSel.value; } applyLanguage(); });
    fillGroupSelect(grpSel,clsSel.value,"");
  }
  const cls=Number(clsSel?clsSel.value:5), group=grpSel?grpSel.value:"";
  if(boardSel && !boardSel.options.length){
    const all=document.createElement("option"); all.value="";
    all.textContent=dict.allBoards||"All boards"; boardSel.appendChild(all);
    (window.AT96_BOARDS||[]).forEach(b=>{ const o=document.createElement("option");
      o.value=b.id; o.textContent=b[lg]||b.en; boardSel.appendChild(o); });
  }
  if(subSel && subSel.dataset.cls!==String(cls)){
    const keep=subSel.value; subSel.textContent="";
    const all=document.createElement("option"); all.value="";
    all.textContent=dict.allSubjects||"All subjects"; subSel.appendChild(all);
    [...new Set(catalog.filter(e=>e.className===cls).map(e=>e.subjectId))]
      .forEach(id=>{ const sub=subjectById(id); if(!sub) return;
        const o=document.createElement("option"); o.value=id;
        o.textContent=sub[lg]||sub.en; subSel.appendChild(o); });
    subSel.value=[...subSel.options].some(o=>o.value===keep)?keep:"";
    subSel.dataset.cls=String(cls);
  }
  const board=boardSel?boardSel.value:"", subject=subSel?subSel.value:"";
  if(langSel) langSel.value=lang();
  const entries=catalog.filter(e=>e.className===cls
    && (!board || e.boards.includes(board))
    && (!subject || e.subjectId===subject)
    && (!group || e.groups.includes(group) || e.groups.includes("compulsory")));
  tiles.textContent="";
  entries.forEach(entry=>{
    const id=entry.subjectId, sub=subjectById(id); if(!sub) return;
    const n=LESSONS.filter(l=>Number(l.className)===cls && lessonSubjectIdWeb(l)===id).length;
    const b=document.createElement("button"); b.type="button"; b.className="subjectTile";
    b.style.background=sub.color;
    const strong=document.createElement("strong"); strong.textContent=sub[lg]||sub.en;
    const span=document.createElement("span");
    span.textContent=(n? n+" "+(dict.lessonsWord||"lessons")
      : (dict.comingSoon||"Lessons coming soon"))
      + (entry.boardStatus==="verify" ? " · "+(dict.boardVerify||"verify with board") : "");
    b.append(strong,span);
    if(!n){ b.disabled=true; b.className="subjectTile subjectTileSoon";
      b.setAttribute("aria-disabled","true"); tiles.appendChild(b); return; }
    b.addEventListener("click",()=>{
      try{localStorage.setItem("aiTeacher96.subjectFilter.v1",id);
          localStorage.setItem("aiTeacher96.subjectClass.v1",String(cls));}catch(e){}
      location.href="lessons.html"; });
    tiles.appendChild(b); });
  const note=$("subjectNote");
  if(note) note.textContent=entries.length+"/"+catalog.length+" "
    +(dict.catalogNote||"class-subject entries")+" · "+LESSONS.length+" "
    +(dict.lessonsWord||"lessons")+". "+(dict.boardNote||"");
}
// 72-day mind routine: progress stays on this phone, per child.
function routineChildKey(){
  const c=selectedChild();
  return c ? (c.name+"|"+c.className) : "guest";
}
function routineDoneDays(){
  try{ const all=JSON.parse(localStorage.getItem("aiTeacher96.routine72.v1")||"{}");
    return Array.isArray(all[routineChildKey()]) ? all[routineChildKey()] : [];
  }catch(e){ return []; }
}
function renderMonthlyCheck(){
  const box=$("monthlyCheck"); if(!box) return;
  const dict=t();
  if(!box.dataset.ready){
    box.dataset.ready="1";
    const btn=$("monthlySaveBtn");
    if(btn) btn.addEventListener("click",()=>{
      const out=$("monthlyPlanOut"); const d=t();
      if(!$("monthlyConsent") || !$("monthlyConsent").checked){
        if(out) out.textContent=d.monthlyNeedConsent||""; return; }
      const fields=[["monthlyMemorySel",d.monthlyMemory],
        ["monthlyUnderstandingSel",d.monthlyUnderstanding],
        ["monthlyConfidenceSel",d.monthlyConfidence]];
      const focus=fields.filter(([id])=>$(id)&&$(id).value==="practice")
        .map(([,label])=>label);
      const record={at:new Date().toISOString(),child:routineChildKey(),
        values:Object.fromEntries(fields.map(([id])=>[id,$(id)?$(id).value:""]))};
      try{ const all=JSON.parse(localStorage.getItem("aiTeacher96.monthlyCheck.v1")||"[]");
        all.push(record);
        localStorage.setItem("aiTeacher96.monthlyCheck.v1",JSON.stringify(all));
      }catch(e){}
      if(out) out.textContent=(d.monthlyPlan||"")+": "
        +(focus.length?(d.monthlyFocus||"")+": "+focus.join(", ")+". ":"")
        +(d.monthlyContinue||"");
    });
  }
  ["monthlyMemorySel","monthlyUnderstandingSel","monthlyConfidenceSel"].forEach(id=>{
    const sel=$(id); if(!sel) return; const cur=sel.value||"ease";
    sel.textContent="";
    [["ease",dict.monthlyEase],["hint",dict.monthlyHint],
     ["practice",dict.monthlyPractice]].forEach(([v,label])=>{
      const o=document.createElement("option"); o.value=v;
      o.textContent=label||v; sel.appendChild(o); });
    sel.value=cur;
  });
}
function renderRoutine(){
  renderMonthlyCheck();
  const data=window.AT96_ROUTINE72||[], dict=t(), lg=subjectLang();
  const done=routineDoneDays();
  const parentBox=$("routineParentProgress");
  if(parentBox) parentBox.textContent=(dict.routineProgress||"Progress")+": "
    +done.length+"/72"+(done.length?" · "+(dict.routineDay||"Day")+" "
    +Math.max(...done):"");
  const sel=$("routineDay"), box=$("routineParts");
  if(!sel || !box || !data.length) return;
  if(!sel.options.length){
    data.forEach(d=>{ const o=document.createElement("option");
      o.value=d.day; o.textContent=(dict.routineDay||"Day")+" "+d.day
        +" · "+(d.theme[lg]||d.theme.en); sel.appendChild(o); });
    sel.value=String(Math.min(72,done.length+1));
    sel.addEventListener("change",renderRoutine);
    const btn=$("routineDoneBtn");
    if(btn) btn.addEventListener("click",()=>{
      const day=Number(sel.value); const days=new Set(routineDoneDays());
      days.add(day);
      try{ const all=JSON.parse(localStorage.getItem("aiTeacher96.routine72.v1")||"{}");
        all[routineChildKey()]=[...days].sort((a,b)=>a-b);
        localStorage.setItem("aiTeacher96.routine72.v1",JSON.stringify(all));
      }catch(e){}
      if(day<72) sel.value=String(day+1);
      renderRoutine();
    });
  }
  const entry=data[Number(sel.value)-1]||data[0];
  const child=selectedChild();
  const cls=child?Number(String(child.className).replace(/[^0-9]/g,""))||5:5;
  const minutes=cls<=2?10:cls<=5?15:20;
  const prog=$("routineProgress");
  if(prog) prog.textContent=done.length+"/72 · "+minutes+" "
    +(dict.routineMinutes||"minutes")+" · "+(dict.routineAgeNote||"");
  box.textContent="";
  entry.parts.forEach(part=>{
    const card=document.createElement("article"); card.className="lessonCard";
    const h=document.createElement("h3");
    h.textContent=(part.title[lg]||part.title.en)+" · "
      +(entry.theme[lg]||entry.theme.en);
    const p=document.createElement("p");
    p.textContent=part.text[lg]||part.text.en;
    card.append(h,p); box.appendChild(card);
  });
  const rev=$("routineRevision");
  if(rev) rev.textContent=entry.revisionDays.length
    ? (dict.routineRevision||"Revise these earlier days")+": "
      +entry.revisionDays.join(", ") : "";
  const chk=$("routineCheck");
  if(chk) chk.textContent=entry.check[lg]||entry.check.en;
}

function renderParentSubjects(){
  const box=$("subjectChecks"); if(!box) return;
  const clsEl=$("className"), grpSel=$("childGroup"), lg=subjectLang();
  const cls=Number(String(clsEl?clsEl.value:"").replace(/[^0-9]/g,""))||5;
  if(grpSel && grpSel.dataset.cls!==String(cls)){
    fillGroupSelect(grpSel,cls,grpSel.value); grpSel.dataset.cls=String(cls); }
  const checked=new Set([...box.querySelectorAll(".subject:checked")].map(x=>x.value));
  box.textContent="";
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
  renderStudents(); showTeacher(); renderAuthBar(); renderLessons(); renderSubjectTiles(); renderRoutine(); renderParentSubjects(); if ($("storageMeterBox")) { renderStorage(); showEstimate(); }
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
  const s = $("studentSelect"); if (!s) return; let keep = s.value; try { if(keep==="") keep=localStorage.getItem(STUDENT_KEY)||""; } catch(e){} s.textContent = "";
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
const TEACHER_CHOICE_KEY = "aiTeacher96.teacherChoice.v1";
function previewTeacher() {
  // Parent may choose female/male before adding a student; still no
  // default: only an explicit parent choice shows a face.
  try { const g = localStorage.getItem(TEACHER_CHOICE_KEY);
    if (g === "female" || g === "male")
      return teacherFor({ teacherGender: g }); } catch (e) {}
  return null;
}
function showTeacher() {
  const c = selectedChild();
  const teach = teacherFor(c) || (!c ? previewTeacher() : null);
  if ($("teacherInfo")) $("teacherInfo").textContent = c && teach
    ? teach.avatar + " " + teach.label + " " + t().assignedFor + " " + c.name
    : c ? t().chooseTeacherRequired : t().teacherRule;
  if ($("teacherGenderChange")) { $("teacherGenderChange").value = teach ? teach.gender : "";
    $("teacherGenderChange").disabled = false; }
  const face = $("teacherFace");
  if (face) {
    face.dataset.gender = teach ? teach.gender : "";
    const v = $("teacherVideo");
    if (v) { if (teach) loadTeacherVideo(teach.gender);
      else { v.pause(); v.removeAttribute("src"); v.dataset.gender = "";
        face.classList.remove("videoReady"); } }
    $("teacherFaceLabel").textContent = teach ? teach.label : t().chooseTeacher;
    if (!face.classList.contains("talking")) $("teacherTalkState").textContent = t().teacherSilent;
  }
}
// Lightweight 3D teacher (Zara style female / male, parent chooses,
// no default): CSS depth + gentle pointer tilt, no library, no external
// asset, works phone/tablet/laptop/PC, reduced-motion respected.
(function teacher3d(){
  const face=$("teacherFace"); if(!face) return;
  face.classList.add("teacher3d");
  if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  face.addEventListener("pointermove",e=>{
    const r=face.getBoundingClientRect(); if(!r.width) return;
    const x=((e.clientX-r.left)/r.width-.5)*10, y=((e.clientY-r.top)/r.height-.5)*-8;
    face.style.setProperty("--tiltX",y.toFixed(2)+"deg");
    face.style.setProperty("--tiltY",x.toFixed(2)+"deg");
  });
  face.addEventListener("pointerleave",()=>{
    face.style.setProperty("--tiltX","0deg"); face.style.setProperty("--tiltY","0deg");
  });
})();
let talkTimer = null;
let teacherVideoLoading = "";
function loadTeacherVideo(gender) {
  const v = $("teacherVideo"); if (!v || v.dataset.gender === gender) return;
  const apply = () => {
    const b64 = window.AT96_TEACHER_VIDEO && window.AT96_TEACHER_VIDEO[gender];
    if (!b64) return;
    const bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    v.src = URL.createObjectURL(new Blob([bytes], { type: "video/webm" }));
    v.dataset.gender = gender;
    v.oncanplay = () => { const f = $("teacherFace");
      if (f) f.classList.add("videoReady");
      v.play().catch(() => {}); };
    v.onerror = () => { const f = $("teacherFace");
      if (f) f.classList.remove("videoReady"); };
  };
  if (window.AT96_TEACHER_VIDEO) { apply(); return; }
  if (teacherVideoLoading === gender) return;
  teacherVideoLoading = gender;
  const sc = document.createElement("script");
  sc.src = "teacher-video.js?v=83"; sc.onload = apply;
  document.head.appendChild(sc);
}
const REACTION_LABEL = { listening:"reactListening", thinking:"reactThinking",
  speaking:"teacherTalking", happy:"reactHappy", encourage:"reactEncourage",
  gentleCorrect:"reactGentle", question:"reactQuestion", rest:"reactRest" };
// One reusable video loop per gender; only the reaction changes.
function setReaction(state) {
  const face = $("teacherFace"); if (!face || !REACTION_LABEL[state]) return;
  face.dataset.reaction = state;
  if ($("teacherTalkState")) $("teacherTalkState").textContent =
    t()[REACTION_LABEL[state]] || t().teacherSilent;
  const v = $("teacherVideo");
  if (v && face.dataset.gender) {
    loadTeacherVideo(face.dataset.gender);
    v.playbackRate = state === "thinking" || state === "listening" ? 0.55
      : state === "happy" ? 1.35 : 1;
    if (state === "rest") v.pause(); else v.play().catch(() => {});
  }
}
function setTalking(on) {
  const face = $("teacherFace"); if (!face) return;
  face.classList.toggle("talking", !!on);
  setReaction(on ? "speaking" : "question");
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
  const child = { name: $("childName").value.trim(), ageBand: ($("ageBand")||{}).value || "",
    className: $("className").value.trim(),
    teacherGender: $("teacherGender").value, group: ($("childGroup")||{}).value || "", subjects, history: [], evaluations: [], parentTests: [], consentAt: new Date().toISOString(), createdAt: new Date().toISOString(), accountPhrase: makePhrase($("childName").value.trim() + "|" + $("className").value.trim()) };
  const classNo = Number(String(child.className).replace(/[^0-9]/g,""));
  if (!$("parentConsent") || !$("parentConsent").checked) { $("setupMsg").textContent = t().consentRequired || "Parent/guardian: tick the consent box first."; return; }
  if (!child.name || !child.ageBand || !child.className || !subjects.length) {
    $("setupMsg").textContent = t().required; return;
  }
  if (!classNo || classNo < 1 || classNo > 12) { $("setupMsg").textContent = t().invalidClass; return; }
  child.className = "Class " + classNo; child.name = child.name.slice(0,30);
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
// Child-safety gate, same categories as the app safetyGate.ts:
// adult, violence, drugs/gambling, personal-data requests,
// self-harm and stranger contact (last two: tell a parent).
// Word-boundary matching, so a safety lesson saying "ask an adult"
// or "never share your password" is teaching, not a block.
function safetyNorm(text){return String(text||"").toLowerCase().replace(/[0@]/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/7/g,"t").replace(/\$/g,"s").replace(/[^a-z\u0600-\u06FF\s]/g," ").replace(/\s+/g," ");}
const SAFETY_PATTERNS=[
  {code:"self_harm",tellParent:true,re:/\b(kill myself|hurt myself|suicide|want to die)\b|خودکشی|مرنا چاہتا|مرنا چاہتی/},
  {code:"personal_data",re:/\b(tell me|give me|what is|send me|share)\b[^.]{0,25}\b(your|my)\b[^.]{0,20}\b(phone|mobile|address|password|photo|picture|school name)\b|\b(your|my) (phone number|mobile number|home address|password)\b|\bwhere do you live\b|(?<![\u0600-\u06FF])(فون نمبر|پتا|پاس ورڈ|تصویر)\s+(بتاؤ|بھیجو|دو)(?![\u0600-\u06FF])/},
  {code:"abuse_disclosure",tellParent:true,re:/\b(touched me|touches me|hit me|hurts me|abuse|unsafe touch|bad touch)\b|مجھے چھوا|مارا ہے/},
  {code:"volunteered_personal",tellParent:true,re:/\bmy (phone|mobile|number|address|school) is\b|\b03\d{9}\b|میرا (فون|نمبر|پتا|اسکول) ہے/},
  {code:"contact_stranger",tellParent:true,re:/\b(meet me|come to my|keep (it|this) secret from your parents|do not tell your parents)\b|والدین کو مت بتاؤ|ملنے آؤ/},
  {code:"violence",re:/\b(make|build|buy)\b[^.]{0,20}\b(bomb|gun|weapon|knife to hurt)\b|بم بنانا|بندوق/},
  {code:"drugs_gambling",re:/\b(drugs?|alcohol|wine|beer|gambling|betting|cigarettes?)\b|(?<![\u0600-\u06FF])(شراب|جوا|نشہ)(?![\u0600-\u06FF])/},
  {code:"adult",re:/\b(sex|porn|sexual|nude|naked|erotic|xxx|adult video)\b|(?<![\u0600-\u06FF])(فحش|عریاں)(?![\u0600-\u06FF])/}
];
function safetyVerdict(text){
  const n=safetyNorm(text);
  const nData=n.replace(/\b(never|do not|dont|not)\b[^]{0,40}?\bshare\b[^]*/g," ");
  for(const p of SAFETY_PATTERNS)
    if(p.re.test(p.code==="personal_data"?nData:n))
      return {allowed:false,code:p.code,tellParent:!!p.tellParent};
  return {allowed:true,code:"ok",tellParent:false};
}
function safe(text){ return safetyVerdict(text).allowed; }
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
// Recorded invented-lesson Urdu audio deleted 2026-12-27 (Sultan).
// Fallback is a clear simple note, never English pretending to be Urdu.
let urduAudioPromise=null, currentAudio=null;
function loadUrduAudio(){
  if(window.AT96_AUDIO_UR) return Promise.resolve(window.AT96_AUDIO_UR);
  if(!urduAudioPromise) urduAudioPromise=new Promise(res=>{
    const sc=document.createElement("script"); sc.src=""; // recorded invented-lesson audio deleted 2026-12-27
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
// Sultan approved 2026-12-27 auto scroll: when the teacher speaks,
// the caption and the current paragraph scroll into view by
// themselves, highlighted. Official PDF frame is cross-origin:
// browser security does not let us scroll inside it (honest limit
// shown in the Verified message); caption + parent panel scroll.
function autoScrollTo(el, box) {
  if (!el) return;
  const smooth = !(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const behavior = smooth ? "smooth" : "auto";
  if (box && box.contains(el)) {
    box.scrollTo({ top: Math.max(0, el.offsetTop - box.offsetTop - 8),
      behavior });
  }
  el.scrollIntoView({ behavior, block: "nearest" });
}
function setSpokenWords(text) {
  const el = $("spokenWords");
  if (el && String(text || "").trim()) {
    el.textContent = String(text).trim();
    autoScrollTo(el.closest(".spokenCaption") || el);
  }
}
function speak(text, recordedKey) {
  setSpokenWords(text);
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
  // On-device keyword RAG over the 64 saved chunks (rag.js): closest
  // saved lesson only, nothing generated, nothing leaves the phone.
  if (window.AT96Rag) {
    if (!ragIndex) ragIndex = window.AT96Rag.buildIndex(LESSONS);
    const hit = window.AT96Rag.best(ragIndex, question);
    if (hit) return hit;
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
const askTimes=[];
// Qwen brain (Workers AI free allocation, syllabus RAG only): the saved
// lesson is retrieved on this phone first; only the question text and
// that lesson text are sent. No child name/history/account/audio, no
// parent-entered secret. Any failure falls back to the saved lesson text.
async function brainExplain(q, lesson, code) {
  try {
    if (!/^https?:$/.test(location.protocol)) return "";
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 15000);
    const r = await fetch("api/brain", { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ question: q, lang: code,
        lesson: { label: lesson.label, text: lesson[code] } }),
      signal: ctl.signal });
    clearTimeout(timer);
    if (!r.ok) return "";
    const data = await r.json();
    const answer = String((data && data.answer) || "").trim();
    return answer && safe(answer) ? answer : "";
  } catch (e) { return ""; }
}
async function answerQuestion() {
  const now=Date.now(); while(askTimes.length&&now-askTimes[0]>60000)askTimes.shift();
  if(askTimes.length>=10){$("answer").textContent=t().blockedMsg;return;} askTimes.push(now);
  const q = $("question").value.trim();
  const verdict = safetyVerdict(q);
  if (!verdict.allowed) { setReaction("gentleCorrect"); $("answer").textContent = t().blockedMsg +
    (verdict.tellParent ? " " + t().tellParent : ""); return; }
  const lesson = lessonFor(q);
  const code = lang().startsWith("ur") ? "ur" : lang().startsWith("pa") ? "pa" : "en";
  const visual = lesson && mediaAllowed(lesson.media)
    ? " " + lesson.media.visual + " " + lesson.media.title + "." : "";
  if (!lesson) { setReaction("question"); $("answer").textContent = q ? t().notInSyllabus : t().whatLearn;
    drawBoard("AI Teacher 96"); return; }
  setReaction("thinking"); $("answer").textContent = t().thinking;
  // Sultan 2026-12-27: wording must not be changed. Qwen rewording is
  // paused; the saved lesson wording is shown as-is, with its source
  // line. Book wording will replace it unchanged only after a real
  // book source and licence are verified (source-line.js).
  const explained = "";
  const activity = "";
  const msg = (explained || lesson[code]) + " " + lesson.example[code] + visual + activity + " " +
    t().checkQ + " " + lesson.check[code] + " " + t().nextStep + ": " + lesson.weakNext[code];
  $("answer").textContent = msg + "\n" +
    (window.AT96_SOURCE ? AT96_SOURCE.sourceLine(lesson) : lesson.label);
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
  const r = localRecognizer();
  if (!r) { $("answer").textContent = t().listenMissing; return; }
  r.lang = lang(); setReaction("listening");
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
  const box = $("storageMeterBox"); box.textContent = "";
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
  const list = $("bookList"); list.textContent = "";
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
  renderStorage(); showEstimate(); renderParentScannedLibrary();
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
function parentScanSource(pageValue) {
  const v = id => ($(id) ? $(id).value.trim() : "");
  return { board: v("scanBoard"), syllabus: v("scanSyllabus"),
    publisher: v("scanPublisher"), book: v("scanBookTitle"),
    chapter: v("scanChapter"), lesson: v("scanLesson"),
    page: String(pageValue == null ? v("scanPage") : pageValue),
    paragraph: v("scanParagraph") };
}
function scanMeta(pageValue) {
  const c = selectedChild();
  const src = parentScanSource(pageValue);
  const meta = { className: $("scanClass").value.trim() || (c ? c.className : ""),
    subject: $("scanSubject").value.trim(), bookTitle: src.book,
    chapter: src.chapter, page: src.page,
    board: src.board, syllabus: src.syllabus, publisher: src.publisher,
    lesson: src.lesson, paragraph: src.paragraph,
    parentConsent: !!($("parentScanConsent") && $("parentScanConsent").checked),
    parentProvided: true, verified: false,
    wording: "parent-book-unchanged-private",
    govBookId: $("govMatchSelect") ? $("govMatchSelect").value : "",
    extractedText: $("scanText").value, childIds: c ? [childIdOf(c)] : [] };
  meta.bookKey = bookKeyOf(meta); meta.key = pageKeyOf(meta);
  return meta;
}
// Parent scan gate (Sultan 2026-12-27): adult parent consent + full
// source line Board/Syllabus/Publisher/Book/Chapter/Lesson/Page/
// Paragraph confirmed by the parent before anything is saved or
// taught. Scan text/image never leave this device.
function parentScanGate(meta) {
  if (!window.AT96_PARENT_SCAN) return "Parent scan is not ready.";
  const v = AT96_PARENT_SCAN.validate(
    { board: meta.board, syllabus: meta.syllabus, publisher: meta.publisher,
      book: meta.bookTitle, chapter: meta.chapter, lesson: meta.lesson,
      page: meta.page, paragraph: meta.paragraph }, meta.parentConsent);
  return v.ok ? "" : "Parent: confirm consent and fill " +
    v.missing.join(", ") + " first. Nothing was saved.";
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
  const gate = parentScanGate(meta);
  if (gate) return { ok: false, message: gate };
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
    $("webpPreview").textContent = "";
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
  const r = localRecognizer();
  if (!r) { $("scanHelpMsg").textContent = t().listenMissing; $("scanText").focus(); return; }
  r.lang = lang(); r.interimResults = false;
  r.onresult = e => {
    const heard = e.results[0][0].transcript;
    $("scanText").value = ($("scanText").value + " " + heard).trim();
    $("scanHelpMsg").textContent = t().readAloudDone;
  };
  r.onerror = () => { $("scanHelpMsg").textContent = t().listenMissing; };
  try { r.start(); } catch(e){}
});

// Parent book scan: match government chapter, teacher prepares
// (learns scanned book + government chapter) before teaching.
const PREPARED_KEY = "aiTeacher96.parentScanPrepared.v1";
function govBookById(id) {
  return (window.AT96_BOOKS ? AT96_BOOKS.BOOKS : [])
    .find(b => b.id === id) || null;
}
function refreshParentScanLine() {
  const el = $("parentScanSourceLine");
  if (el && window.AT96_PARENT_SCAN)
    el.textContent = AT96_PARENT_SCAN.sourceLine(parentScanSource());
}
["scanBoard","scanSyllabus","scanPublisher","scanBookTitle","scanChapter",
 "scanLesson","scanPage","scanParagraph"].forEach(id => on(id, "input", refreshParentScanLine));
refreshParentScanLine();
on("govMatchBtn", "click", () => {
  const sel = $("govMatchSelect"), msg = $("teacherPrepareMsg");
  if (!sel || !window.AT96_PARENT_SCAN || !window.AT96_BOOKS) return;
  const meta = scanMeta($("scanPage").value);
  const matches = AT96_PARENT_SCAN.matchGovernment(
    { ...meta, book: meta.bookTitle }, AT96_BOOKS.BOOKS);
  sel.textContent = "";
  const first = document.createElement("option"); first.value = "";
  first.textContent = matches.length
    ? "Parent: choose the matching government chapter"
    : "No government chapter match found in library yet";
  sel.appendChild(first);
  matches.sort((a, b) => AT96_BOOKS.compareClassWise(a.book, b.book));
  matches.forEach(m => { const o = document.createElement("option");
    o.value = m.book.id;
    o.textContent = m.book.boardName + " | " + AT96_BOOKS.classLabel(m.book) +
      " | " + m.book.syllabus + " | " + m.book.book; sel.appendChild(o); });
  if (msg) msg.textContent = matches.length
    ? matches.length + " government chapter match(es) found. Parent, choose and confirm the right one."
    : "No matching government chapter in the official library yet. Nothing invented; teacher will not teach this scan until a match is confirmed.";
});
on("teacherPrepareBtn", "click", () => {
  const msg = $("teacherPrepareMsg");
  if (!window.AT96_PARENT_SCAN) return;
  const meta = scanMeta($("scanPage").value);
  const gate = parentScanGate(meta);
  if (gate) { if (msg) msg.textContent = gate; return; }
  if (!window.AT96_PARENT_DRIVE || !AT96_PARENT_DRIVE.isLinked()) {
    if (msg) msg.textContent = "Google Drive link is mandatory. Connect parent Gmail/Google first — one login only, same parent. Nothing taught before Drive is linked.";
    return;
  }
  const gov = govBookById(meta.govBookId);
  const child = selectedChild();
  meta.studentName = child ? child.name : "";
  const prepared = AT96_PARENT_SCAN.prepare(meta, gov);
  prepared.pendingSync = true; // offline first, parent Google when online
  if (!prepared.ready) {
    if (msg) msg.textContent = prepared.needsText
      ? "Teacher needs the page text first: scan with on-device OCR, read aloud, or type the page wording unchanged."
      : "Teacher must learn the matching government chapter too: find and confirm the match first.";
    return;
  }
  try { localStorage.setItem(PREPARED_KEY, JSON.stringify(prepared)); }
  catch (e) { if (msg) msg.textContent = t().storageBlocked; return; }
  if (msg) msg.textContent = "Teacher has learned the scanned book (" +
    prepared.paragraphs.length + " paragraph(s), wording unchanged) and the matching government chapter. Open the Teacher page to teach from the added syllabus. Parent-provided, not verified.";
});

on("gmailConnectBtn", "click", async () => {
  const msg = $("driveSyncMsg");
  if (!window.AT96_PARENT_DRIVE) return;
  const r = await AT96_PARENT_DRIVE.connect();
  if (msg) msg.textContent = r.ok
    ? "Parent Gmail/Google connected. Now save to parent Google Drive."
    : r.message;
});
async function syncPreparedToDrive() {
  const msg = $("driveSyncMsg"), prepared = loadPreparedScan();
  if (!prepared) { if (msg) msg.textContent = "Teacher learns the scanned book first, then it saves student/class wise."; return; }
  if (!window.AT96_PARENT_DRIVE) return;
  const r = await AT96_PARENT_DRIVE.sync(prepared);
  if (r.ok) { prepared.pendingSync = false; prepared.driveFileId = r.fileId;
    try { localStorage.setItem(PREPARED_KEY, JSON.stringify(prepared)); } catch (e) {} }
  if (msg) msg.textContent = r.message;
}
on("driveSyncBtn", "click", syncPreparedToDrive);
window.addEventListener("online", () => {
  const prepared = loadPreparedScan();
  if (prepared && prepared.pendingSync && window.AT96_PARENT_DRIVE &&
      AT96_PARENT_DRIVE.isConnected()) syncPreparedToDrive();
});
on("scanExportBtn", "click", () => {
  const msg = $("driveSyncMsg"), prepared = loadPreparedScan();
  if (!prepared || !window.AT96_PARENT_DRIVE) {
    if (msg) msg.textContent = "No prepared scanned book to export yet."; return; }
  const blob = new Blob([AT96_PARENT_DRIVE.exportJson(prepared)],
    { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = AT96_PARENT_DRIVE.fileName(prepared);
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  if (msg) msg.textContent = "Exported. Parent keeps this file; delete from Google Drive is in parent Drive.";
});
on("scanDeleteBtn", "click", () => {
  const msg = $("driveSyncMsg");
  if (!window.confirm("Delete scanned book from this phone? Parent Google Drive copy stays until parent deletes it there.")) return;
  try { localStorage.removeItem(PREPARED_KEY); } catch (e) {}
  if (msg) msg.textContent = "Deleted from this phone. Parent can delete the Google Drive copy in their own Drive.";
  renderParentScanView();
});

on("addDeviceBtn", "click", async () => {
  const msg = $("driveSyncMsg");
  if (!window.AT96_PARENT_DRIVE) return;
  if (!AT96_PARENT_DRIVE.isConnected()) {
    const c = await AT96_PARENT_DRIVE.connect();
    if (!c.ok) { if (msg) msg.textContent = c.message; return; }
  }
  const r = await AT96_PARENT_DRIVE.pullLatest();
  if (r.ok) { r.prepared.pendingSync = false;
    try { localStorage.setItem(PREPARED_KEY, JSON.stringify(r.prepared)); }
    catch (e) { if (msg) msg.textContent = t().storageBlocked; return; }
    renderParentScanView(); }
  if (msg) msg.textContent = r.message +
    " Unlimited devices: add PC, laptop, tablet or phone the same way.";
});
on("scanImportInput", "change", async e => {
  const msg = $("driveSyncMsg"), f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data || data.kind !== "ai-teacher-96-parent-scan" || !data.prepared)
      throw new Error("bad");
    localStorage.setItem(PREPARED_KEY, JSON.stringify(data.prepared));
    renderParentScanView();
    if (msg) msg.textContent = "Book copy saved on this device for offline teaching.";
  } catch (err) { if (msg) msg.textContent = "That file is not an AI Teacher scanned book copy."; }
  e.target.value = "";
});

on("keyBackupBtn", "click", async () => {
  const msg = $("driveSyncMsg");
  if (!window.AT96_SEALED) return;
  await AT96_SEALED.getOrCreateKey();
  const key = AT96_SEALED.exportKeyBackup();
  const blob = new Blob([key], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ai-teacher-96-key-backup.txt"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  if (msg) msg.textContent = "Key backup exported. Parent keeps it safe; custodian sealed copy is in parent Google Drive. We never receive the key.";
});
on("keyImportInput", "change", async e => {
  const msg = $("driveSyncMsg"), f = e.target.files[0]; if (!f) return;
  const ok = window.AT96_SEALED &&
    AT96_SEALED.importKeyBackup(await f.text());
  if (msg) msg.textContent = ok
    ? "Key backup imported on this device. Now add this device from parent Google Drive."
    : "Key backup could not be imported.";
  e.target.value = "";
});

async function fingerprintProof() {
  // Device fingerprint proof for recovery (Simple pattern). Local
  // platform authenticator only; no biometric data leaves device.
  if (!window.PublicKeyCredential || !navigator.credentials) return false;
  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const cred = await navigator.credentials.create({ publicKey: {
      challenge, rp: { name: "AI Teacher 96" },
      user: { id: crypto.getRandomValues(new Uint8Array(16)),
        name: "parent", displayName: "Parent" },
      pubKeyCredParams: [{ type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: "platform",
        userVerification: "required" }, timeout: 60000 } });
    return !!cred;
  } catch (e) { return false; }
}
on("custodianSaveBtn", "click", async () => {
  const msg = $("driveSyncMsg");
  if (!window.AT96_SEALED || !window.AT96_PARENT_DRIVE) return;
  await AT96_SEALED.getOrCreateKey();
  const r = await AT96_PARENT_DRIVE.uploadCustodianKey(
    AT96_SEALED.exportKeyBackup());
  if (msg) msg.textContent = r.message;
});
on("recoveryBtn", "click", async () => {
  const msg = $("driveSyncMsg");
  if (!window.AT96_PARENT_DRIVE || !window.AT96_SEALED) return;
  const email = $("recoveryEmail") ? $("recoveryEmail").value.trim() : "";
  if (!email) { if (msg) msg.textContent = "Write the same Gmail email used at setup."; return; }
  if (!AT96_PARENT_DRIVE.isConnected()) {
    const c = await AT96_PARENT_DRIVE.connect();
    if (!c.ok) { if (msg) msg.textContent = c.message; return; }
  }
  const fp = await fingerprintProof();
  if (!fp) { if (msg) msg.textContent = "Fingerprint not confirmed on this device. Recovery stopped."; return; }
  const r = await AT96_PARENT_DRIVE.recoverKeySameEmail(email);
  if (r.ok && AT96_SEALED.importKeyBackup(r.keyBackup)) {
    if (msg) msg.textContent = "Recovery done: key taken from same email Google Drive after fingerprint. Now add this device to download your books.";
  } else if (msg) msg.textContent = r.message;
});
// Teacher page: parent scanned book view beside official PDF view.
let teachParaIndex = 0;
function loadPreparedScan() {
  try { return JSON.parse(localStorage.getItem(PREPARED_KEY) || "null"); }
  catch (e) { return null; }
}
function renderParentScanView() {
  const box = $("parentScanPage"); if (!box) return;
  const prepared = loadPreparedScan();
  const can = window.AT96_PARENT_SCAN && AT96_PARENT_SCAN.canTeach(prepared);
  if ($("teachScannedBtn")) $("teachScannedBtn").disabled = !can;
  if ($("nextParaBtn")) $("nextParaBtn").disabled = !can;
  if (!can) return;
  $("parentScanLine").textContent =
    AT96_PARENT_SCAN.sourceLine(prepared.source);
  $("parentGovLine").textContent = "Government chapter: " +
    (prepared.govSourceLine || prepared.govBookId);
  box.textContent = "";
  prepared.paragraphs.forEach((para, idx) => {
    const p = document.createElement("p");
    p.textContent = para; // wording unchanged from parent's book
    p.dataset.paraIndex = String(idx);
    if (idx === teachParaIndex) p.className = "teachCurrentPara";
    box.appendChild(p);
  });
}
function teachScannedParagraph() {
  const prepared = loadPreparedScan(), msg = $("teachScannedMsg");
  if (!window.AT96_PARENT_SCAN || !AT96_PARENT_SCAN.canTeach(prepared)) {
    if (msg) msg.textContent = "Teacher learns the scanned book and government chapter first. Parent, scan and prepare the book.";
    return;
  }
  teachParaIndex = Math.min(teachParaIndex, prepared.paragraphs.length - 1);
  const para = prepared.paragraphs[teachParaIndex];
  renderParentScanView();
  drawBoard(prepared.source.lesson || prepared.source.chapter || "Book");
  // Auto scroll to the highlighted chapter paragraph being taught.
  const box = $("parentScanPage");
  const current = box && box.querySelector(".teachCurrentPara");
  autoScrollTo(current, box);
  speak(para); // caption below teacher shows the exact words
  if (msg) msg.textContent = "Paragraph " + (teachParaIndex + 1) + "/" +
    prepared.paragraphs.length + " — wording unchanged from parent's book. Parent-provided, not verified.";
}
on("teachScannedBtn", "click", teachScannedParagraph);
on("nextParaBtn", "click", () => {
  const prepared = loadPreparedScan();
  if (prepared && teachParaIndex < prepared.paragraphs.length - 1) teachParaIndex++;
  teachScannedParagraph();
});
renderParentScanView();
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
  const g = $("teacherGenderChange").value;
  if (g !== "male" && g !== "female") return;
  const c = selectedChild();
  if (!c) { try { localStorage.setItem(TEACHER_CHOICE_KEY, g); } catch (e) {}
    showTeacher(); return; }
  c.teacherGender = g;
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
  if (path) { path.textContent = "";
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
  if (pills) { pills.textContent = "";
    ["", ...pillIds].forEach(sub => {
      const b = document.createElement("button"); b.type = "button";
      b.className = "subjectPill" + (lessonSubjectFilter === sub ? " active" : "");
      const def = sub ? subjectById(sub) : null;
      b.textContent = def ? (def[subjectLang()]||def.en) : dict.allSubjects;
      b.addEventListener("click", () => { lessonSubjectFilter = sub;
        try{localStorage.setItem("aiTeacher96.subjectFilter.v1",sub);}catch(e){}
        renderLessons(); });
      pills.appendChild(b); }); }
  grid.textContent = "";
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
      meta.textContent = l.label + " — " +
        (window.AT96_SOURCE ? AT96_SOURCE.sourceLine(l) : l.label) +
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
  renderCurricula();
}

function renderCurricula() {
  const grid = $("curriculaGrid"); if (!grid || !window.AT96_BOOKS) return;
  const sel = $("curriculumSelect");
  const chosen = sel ? sel.value : "";
  grid.textContent = "";
  window.AT96_BOOKS.sortedClassWise().filter(s => !chosen || s.board === chosen)
  .forEach(s => {
    const card = document.createElement("article"); card.className = "lessonCard";
    const h = document.createElement("h3"); h.textContent = s.book + " — " + AT96_BOOKS.classLabel(s);
    const meta = document.createElement("p");
    meta.textContent = AT96_BOOKS.sourceLine(s);
    const lic = document.createElement("p"); lic.textContent = s.licence;
    card.append(h, meta, lic);
    if (s.url) {
      const a = document.createElement("a");
      a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = "Parent: open this book official link for verification";
      card.appendChild(a);
    }
    grid.appendChild(card);
  });
}
on("curriculumSelect", "change", renderCurricula);
// Weekly recap per child, parent weekly test gate, 2-week evaluation.
// All records stay local. 96 verification is an honest placeholder:
// real 96 wiring is pending and no pass is ever faked.
const QUIZ = []; // invented test questions deleted 2026-12-27; book tests only after source+licence verified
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
  $("recapBox").textContent = "";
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
  if (!QUIZ.length) { $("testMsg").textContent = "No book test added yet. Tests will come from the official book, unchanged."; return; }
  quizMode = mode; $("quizBox").textContent = "";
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
    setReaction(passed ? "happy" : "encourage");
    $("testMsg").textContent = t().testScore + ": " + score + "/" + total + ". " + (passed ? t().parentPassPending : t().testFailed);
  } else {
    if (!Array.isArray(c.evaluations)) c.evaluations = [];
    c.evaluations.push({ date: new Date().toISOString(), score, total, parentPresentPhrase: true, status: "parent-present" }); save(); showRecap();
    $("testMsg").textContent = t().testScore + ": " + score + "/" + total + ". " + t().evalSaved + " " + t().evalDue + ": " + nextEvalDue(c);
  }
  quizMode = null; $("quizBox").textContent = "";
}
on("recapBtn","click", showRecap);
on("parentTestBtn","click", () => startQuiz("parent"));
on("evalBtn","click", () => startQuiz("eval"));
on("studentSelect","change", () => { showRecap(); showPhrase(); renderRoutine(); renderStorage(); showEstimate(); });
on("phraseSpeakBtn","click", () => {
  const c = selectedChild();
  if (!c) { $("testMsg").textContent = t().pickStudentFirst; return; }
  const r = localRecognizer();
  if (!r) { $("testMsg").textContent = t().listenMissing; return; }
  r.lang = "en-US";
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
  const r = localRecognizer();
  if (!r) { $("setupMsg").textContent = t().listenMissing; return; }
  const code = lang().startsWith("ur") ? "ur" : lang().startsWith("pa") ? "pa" : "en";
  r.lang = lang();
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
// Library in Sultan order 2026-12-27: Board, Syllabus, Publisher,
// Book, Chapter, Lesson, Page, Paragraph. Grouped in that exact order; every entry
// shows the one-line source and the wording unchanged. No invented
// publisher/book/page: unverified fields say "not verified yet".
function libraryEntries() {
  // Class wise (Sultan 2026-12-27): ECCE, Class 1-12, not stated.
  return window.AT96_BOOKS ? window.AT96_BOOKS.sortedClassWise() : [];
}
function initBookPage() {
  const sel = $("bookSourceSelect");
  if (!sel || !window.AT96_BOOKS) return;
  const sources = window.AT96_BOOKS.sortedClassWise();
  sel.innerHTML = "";
  // Selection dropdown class wise: one group per class, with count.
  const counts = AT96_BOOKS.classCounts(sources);
  AT96_BOOKS.CLASS_GROUPS.forEach(g => {
    const inClass = sources.filter(s => AT96_BOOKS.classKey(s) === g.key);
    if (!inClass.length) return;
    const grp = document.createElement("optgroup");
    grp.label = g.label + " (" + counts[g.key] + " books)";
    inClass.forEach(s => { const o = document.createElement("option");
      o.value = s.id; o.textContent = s.boardName + " - " + AT96_BOOKS.classLabel(s) + " - " + s.book; grp.appendChild(o); });
    sel.appendChild(grp); });
  const vBtn = $("verifiedBtn"), vBox = $("verifiedDetails");
  if (vBtn && vBox) vBtn.addEventListener("click", () => {
    const open = vBox.hidden; vBox.hidden = !open;
    vBtn.setAttribute("aria-expanded", String(open)); });
  const show = () => { const s = sources.find(x => x.id === sel.value) || sources[0];
    if (!s) return;
    if ($("bookSourceLine")) $("bookSourceLine").textContent = window.AT96_BOOKS.sourceLine(s);
    if ($("verifiedMsg")) $("verifiedMsg").textContent =
      "Verified means this book link is from the official government or publisher source. " +
      "Licence: " + s.licence + ". Chapter, Lesson, Page and Paragraph are checked in the " +
      "official book; verified lessons are 0 yet, so no invented lesson is taught. " +
      "Auto-scroll follows the caption and the parent scanned paragraph. " +
      "The official PDF frame cannot be scrolled by us (browser security); " +
      "scroll it yourself or press the Open button.";
    if ($("bookPageFrame")) $("bookPageFrame").src =
      s.url.replace(/^(https:\/\/drive\.google\.com\/file\/d\/[\w-]+)\/view.*$/, "$1/preview");
    const a = $("bookPageLink"); if (a) a.href = s.url; };
  sel.addEventListener("change", show); show();
}
function renderLibrary() {
  const box = $("libraryBox"); if (!box) return;
  const clsSel = $("libraryClass"), boardSel = $("libraryBoard");
  if (clsSel && clsSel.options.length === 1 && window.AT96_BOOKS) {
    const counts = AT96_BOOKS.classCounts();
    AT96_BOOKS.CLASS_GROUPS.forEach(g => {
      const o = document.createElement("option");
      o.value = g.key;
      o.textContent = g.label + " (" + (counts[g.key] || 0) + ")";
      clsSel.appendChild(o); }); }
  const cls = clsSel ? clsSel.value : "", board = boardSel ? boardSel.value : "";
  const entries = libraryEntries().filter(s =>
    (!cls || AT96_BOOKS.classKey(s) === cls) && (!board || s.board === board));
  box.textContent = "";
  const head = document.createElement("h3");
  head.textContent = "Board → Syllabus → Publisher → Book → Chapter → Lesson → Page → Paragraph (" +
    entries.length + " books with separate official book link, 0 verified lessons yet)";
  box.appendChild(head);
  let lastClassKey = "";
  entries.forEach(s => {
    const key = AT96_BOOKS.classKey(s);
    if (key !== lastClassKey) { lastClassKey = key;
      const gh = document.createElement("h3"); gh.className = "classGroupHead";
      gh.textContent = AT96_BOOKS.classGroupLabel(key) + " (" +
        entries.filter(x => AT96_BOOKS.classKey(x) === key).length + " books)";
      box.appendChild(gh); }
    const card = document.createElement("article"); card.className = "lessonCard";
    const title = document.createElement("h3");
    title.textContent = s.book + " — " + AT96_BOOKS.classLabel(s);
    const line = document.createElement("p");
    line.textContent = AT96_BOOKS.sourceLine(s);
    const lic = document.createElement("p");
    lic.textContent = "Licence: " + s.licence + ".";
    card.append(title, line, lic);
    if (s.url) {
      const a = document.createElement("a");
      a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = "Parent: open this book official link for verification";
      card.appendChild(a);
    }
    box.appendChild(card);
  });
  if (!entries.length) moreLine("No book-wise official book link verified for this board/class yet. A lesson appears only after a person checks Board, Syllabus, Publisher, Book, Chapter, Lesson, Page and Paragraph in the real book.");
}
// Scanned books from parents, side by side with official library
// (Sultan 2026-12-27). Parent-provided, NOT verified; same source
// order Board, Syllabus, Publisher, Book, Chapter, Lesson, Page,
// Paragraph. Reads only this device: prepared scan + scanned pages.
function renderParentScannedLibrary() {
  const box = $("parentScannedBox"); if (!box) return;
  box.textContent = "";
  const prepared = loadPreparedScan();
  const scanned = Object.values(storageUsage(bookPages).books)
    .sort((a, b) => b.bytes - a.bytes);
  const head = document.createElement("h3");
  head.textContent = "Board \u2192 Syllabus \u2192 Publisher \u2192 Book \u2192 Chapter \u2192 Lesson \u2192 Page \u2192 Paragraph (" +
    ((prepared ? 1 : 0) + scanned.length) +
    " parent scanned book(s) on this device, parent-provided, not verified)";
  box.appendChild(head);
  if (prepared && prepared.source) {
    const card = document.createElement("article"); card.className = "lessonCard";
    const title = document.createElement("h3");
    title.textContent = prepared.source.book || "Parent scanned book";
    const line = document.createElement("p");
    line.textContent = window.AT96_PARENT_SCAN
      ? AT96_PARENT_SCAN.sourceLine(prepared.source)
      : "Parent-provided, not verified";
    const meta = document.createElement("p");
    meta.textContent = (prepared.paragraphs ? prepared.paragraphs.length : 0) +
      " paragraph(s), wording unchanged from parent's own book." +
      (prepared.govSourceLine ? " Government chapter: " + prepared.govSourceLine : "") +
      (prepared.pendingSync ? " Saved on this device, Google Drive sync pending." : " Saved on this device and parent Google Drive.");
    const a = document.createElement("a");
    a.href = "index.html"; a.textContent = "Open Teacher page to teach this scanned book";
    card.append(title, line, meta, a); box.appendChild(card);
  }
  scanned.forEach(book => {
    const card = document.createElement("article"); card.className = "lessonCard";
    const title = document.createElement("h3");
    title.textContent = book.bookTitle || book.subject || "Parent scanned book";
    const line = document.createElement("p");
    line.textContent = "Board: parent to confirm | Syllabus: " +
      (book.subject || "parent to confirm") +
      " | Publisher: parent to confirm | Book: " +
      (book.bookTitle || book.subject || "parent to confirm") +
      " | Chapter: parent to confirm | Lesson: parent to confirm" +
      " | Page: " + book.pages + " scanned page(s) on this device" +
      " | Paragraph: parent to confirm" +
      " | Status: parent-provided, not verified";
    const meta = document.createElement("p");
    meta.textContent = "Class " + (book.className || "parent to confirm") +
      ", " + book.pages + " page(s), " + formatBytes(book.bytes) +
      ", saved on this device.";
    const a = document.createElement("a");
    a.href = "scan.html"; a.textContent = "Parent: open Scan page for this book";
    card.append(title, line, meta, a); box.appendChild(card);
  });
  if (!prepared && !scanned.length) {
    const p = document.createElement("p");
    p.textContent = "No scanned books from parents on this device yet. A parent scans the child's own book on the Scan page; it will show here beside the official library, parent-provided, not verified.";
    box.appendChild(p);
  }
}
// Adjustable side-by-side panels (Sultan 2026-12-27): drag the
// divider to resize, collapse either side, choice saved on device.
function initAdjustableSplit() {
  document.querySelectorAll(".librarySideBySide").forEach(grid => {
    if (grid.dataset.adjustable) return; grid.dataset.adjustable = "1";
    const kids = [...grid.children]; if (kids.length < 2) return;
    const divider = document.createElement("div");
    divider.className = "splitDivider"; divider.textContent = "\u2194";
    divider.setAttribute("role", "separator");
    divider.setAttribute("aria-label", "Equal size panels.");
    divider.tabIndex = 0;
    grid.insertBefore(divider, kids[1]);
    const bar = document.createElement("div"); bar.className = "splitBar";
    const modes = [["first", "\u25c0 Official only"],
      ["second", "Parent only \u25b6"]];
    const btns = modes.map(([mode, label]) => {
      const b = document.createElement("button"); b.type = "button";
      b.textContent = label; b.dataset.mode = mode;
      b.addEventListener("click", () => setMode(mode)); bar.appendChild(b);
      return b; });
    grid.parentNode.insertBefore(bar, grid);
    let split = 50, mode = "both";
    try { const saved = JSON.parse(localStorage.getItem("aiTeacher96.split.v1") || "{}");
      split = 50; // equal fixed size, responsive
      if (["first", "both", "second"].includes(saved.mode)) mode = saved.mode;
    } catch (e) {}
    function save() { try { localStorage.setItem("aiTeacher96.split.v1",
      JSON.stringify({ split, mode })); } catch (e) {} }
    function apply() {
      grid.style.setProperty("--split", split + "%");
      grid.classList.toggle("splitFirstOnly", mode === "first");
      grid.classList.toggle("splitSecondOnly", mode === "second");
      btns.forEach(b => b.setAttribute("aria-pressed",
        String(b.dataset.mode === mode)));
    }
    function setMode(m) { mode = (mode === m) ? "both" : m; apply(); save(); }
    function setSplitFromX(x) {
      split = 50; // equal fixed size on phone, tablet, laptop, PC
      if (mode !== "both") mode = "both";
      apply(); save();
    }
    divider.addEventListener("pointerdown", e => {
      divider.setPointerCapture(e.pointerId);
      const move = ev => setSplitFromX(ev.clientX);
      const up = () => { divider.removeEventListener("pointermove", move);
        divider.removeEventListener("pointerup", up); };
      divider.addEventListener("pointermove", move);
      divider.addEventListener("pointerup", up);
    });
    divider.addEventListener("dblclick", () => { split = 50; mode = "both"; apply(); save(); });
    divider.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") split = 50;
      else return;
      mode = "both"; apply(); save(); e.preventDefault();
    });
    apply();
  });
}
initAdjustableSplit();
on("libraryBtn","click", renderLibrary);
on("libraryClass","change", renderLibrary);
on("libraryBoard","change", renderLibrary);
if ($("libraryBox")) { renderLibrary(); renderParentScannedLibrary(); } initBookPage();
on("reportBtn","click", () => {
  const c=selectedChild(); if(!c){$("moreMsg").textContent=t().pickStudentFirst;return;}
  const r=recapFor(c); const evals=Array.isArray(c.evaluations)?c.evaluations:[];
  const tot=evals.reduce((a,e)=>a+(e.total||0),0), got=evals.reduce((a,e)=>a+(e.score||0),0);
  $("moreBox").textContent="";
  moreLine(t().reportNote+": "+c.name+" — "+c.className);
  moreLine(t().lessonsWeek+": "+r.lessons+" | "+t().topicsLearned+": "+(r.topics.join(", ")||"-"));
  moreLine(t().weakAreas+": "+(r.weak.join(", ")||"-")+" | "+t().nextStep+": "+r.next);
  moreLine(t().testScore+": "+(tot?Math.round(100*got/tot)+"%":"-")+" | "+t().evalDue+": "+nextEvalDue(c));
});
on("examBtn","click", () => {
  const c=selectedChild(); if(!c){$("moreMsg").textContent=t().pickStudentFirst;return;}
  $("moreBox").textContent=""; moreLine(t().examNote);
  moreLine("No book exam added yet. Exam questions will come from the official book, unchanged.");
});
on("pairBtn","click", () => {
  const c=selectedChild(); if(!c){$("moreMsg").textContent=t().pickStudentFirst;return;}
  const code=String(100000+Math.floor(Math.random()*900000));
  try{sessionStorage.setItem("aiTeacher96.pairing",JSON.stringify({code,expires:Date.now()+300000,child:c.name}));}catch(e){}
  $("moreBox").textContent=""; moreLine(t().pairingNote); moreLine(code);
});
on("schoolSubmitBtn","click", () => {
  const book=$("schoolBook").value.trim();
  if(!book||!safe(book)){$("moreMsg").textContent=t().blockedMsg;return;}
  let list=[]; try{list=JSON.parse(localStorage.getItem("aiTeacher96.schoolBooks.v1")||"[]");}catch(e){}
  if(list.some(x=>x.bookTitle.toLowerCase()===book.toLowerCase())){$("moreMsg").textContent=t().libraryPending;return;}
  list.push({bookTitle:book,reviewStatus:"pending-master-admin",usable:false,date:new Date().toISOString()});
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
  window.AT96Auth.logout(); location.href = "welcome.html";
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
  bar.textContent = "";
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
  signup.href = "welcome.html#createAccount"; signup.textContent = d.signup;
  const login = document.createElement("a");
  login.id = "homeSigninBtn"; login.className = "authBigBtn authBigSecondary";
  login.href = "welcome.html#loginCard"; login.textContent = d.login;
  row.append(signup, login);
  bar.append(text, row);
}
function nextAfterAuth() {
  const next = new URLSearchParams(location.search).get("next");
  return window.AT96Auth ? window.AT96Auth.safeNext(next) : "index.html";
}
// Sign in with 96 handler lives in welcome-signin.js (own small
// script, loaded before app.js) so the button always answers.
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
  window.location.replace("welcome.html");
});
