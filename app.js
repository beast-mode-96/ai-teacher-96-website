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
  "en-US": { dir: "ltr", free: "Free lifetime booster for every child", teacherPage:"Teacher", lessons:"Student lessons", lessonsNote:"Choose a topic. Start lesson opens the Teacher page.", startLesson:"Start lesson", allSubjects:"All subjects", doneTopic:"Done", progressTopics:"Topics done", myClass:"My class", testsPage:"Tests & recap", libraryPage:"Library", choosePage:"Choose a page", pageNote:"One easy page for each job. Pick where you want to go.", login:"Sign in", authFirstTitle:"Adult login first", signup:"Sign up", logout:"Logout", username:"Username", password:"Password", confirmPassword:"Confirm password", noAccount:"No account yet?", haveAccount:"Already have an account?", loginNote:"An adult signs in first. Then the Teacher, Lessons, Scan, Tests and Library open for your child. Your account stays on this phone.", signupNote:"Parents sign up free for life. No payment, no ads. Account and children data stay in this phone/browser only, no server memory.", loginFirstNote:"An adult signs in first, then your child can learn with the Teacher.", welcome:"Welcome", gateTitle:"A safe teacher for your child", gateNote:"214 lessons in English, Urdu and Punjabi Shahmukhi. An adult signs in first — children never need a login.", trustVoice:"Your child's voice stays on this phone", trustSyllabus:"Answers from the syllabus, with the lesson name shown", trustSafe:"Education only, with a safety check on every answer", localAccount:"Already have an account on this phone?", authFillAll:"Write name, username and password first.", authUsernameInvalid:"Username: 3-30 letters, numbers, dot, dash or underscore.", authPasswordShort:"Password must be at least 8 characters.", authPasswordMismatch:"Passwords do not match.", authUserExists:"This username already exists on this device. Login instead.", authAccountExists:"An account already exists on this device. Login with that account.", authWrongLogin:"Wrong username or password. If you have no account, sign up first.", authStorageFailed:"Could not save the account on this device.", parentSetup: "Parent setup",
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
  "ur-PK": { dir: "rtl", free: "ہر بچے کے لیے زندگی بھر مفت مدد", teacherPage:"استاد", lessons:"طالب علم کے اسباق", lessonsNote:"موضوع منتخب کریں۔ سبق شروع کرنے سے استاد والا صفحہ کھلے گا۔", startLesson:"سبق شروع کریں", allSubjects:"تمام مضامین", doneTopic:"ہو گیا", progressTopics:"مکمل موضوعات", myClass:"میری جماعت", testsPage:"ٹیسٹ اور جائزہ", libraryPage:"لائبریری", choosePage:"صفحہ منتخب کریں", pageNote:"ہر کام کے لیے ایک آسان صفحہ۔ منتخب کریں کہاں جانا ہے۔", login:"سائن ان", authFirstTitle:"پہلے بڑے کا لاگ ان", signup:"سائن اپ", logout:"لاگ آؤٹ", username:"صارف نام", password:"پاس ورڈ", confirmPassword:"پاس ورڈ دوبارہ لکھیں", noAccount:"ابھی اکاؤنٹ نہیں ہے؟", haveAccount:"پہلے سے اکاؤنٹ ہے؟", loginNote:"پہلے کوئی بڑا سائن ان کرے۔ پھر استاد، اسباق، اسکین، ٹیسٹ اور لائبریری آپ کے بچے کے لیے کھلیں گے۔ آپ کا اکاؤنٹ اسی فون پر رہتا ہے۔", signupNote:"والدین شروع میں مفت سائن اپ کریں۔ شروع میں کوئی ادائیگی نہیں، کوئی اشتہار نہیں۔ اکاؤنٹ اور بچوں کا ڈیٹا صرف اسی فون/براؤزر میں رہتا ہے، سرور میموری نہیں۔", loginFirstNote:"پہلے کوئی بڑا سائن ان کرے، پھر آپ کا بچہ استاد سے سیکھ سکتا ہے۔", welcome:"خوش آمدید", gateTitle:"آپ کے بچے کے لیے محفوظ استاد", gateNote:"انگریزی، اردو اور پنجابی شاہ مکھی میں 214 اسباق۔ پہلے کوئی بڑا سائن ان کرے — بچوں کو لاگ ان کی ضرورت نہیں۔", trustVoice:"آپ کے بچے کی آواز اسی فون پر رہتی ہے", trustSyllabus:"جواب نصاب سے، سبق کے نام کے ساتھ", trustSafe:"صرف تعلیم، ہر جواب پر حفاظتی جانچ", localAccount:"اس فون پر پہلے سے اکاؤنٹ ہے؟", authFillAll:"پہلے نام، صارف نام اور پاس ورڈ لکھیں۔", authUsernameInvalid:"صارف نام: 3 سے 30 حروف، نمبر، نقطہ، ڈیش یا انڈر اسکور۔", authPasswordShort:"پاس ورڈ کم از کم 8 حروف کا ہو۔", authPasswordMismatch:"پاس ورڈ ایک جیسے نہیں ہیں۔", authUserExists:"یہ صارف نام اس آلے پر پہلے سے ہے۔ لاگ ان کریں۔", authAccountExists:"اس آلے پر پہلے سے اکاؤنٹ ہے۔ اسی اکاؤنٹ سے لاگ ان کریں۔", authWrongLogin:"صارف نام یا پاس ورڈ غلط ہے۔ اکاؤنٹ نہیں ہے تو پہلے سائن اپ کریں۔", authStorageFailed:"اکاؤنٹ اس آلے پر محفوظ نہیں ہو سکا۔", parentSetup: "والدین کی ترتیب",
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
  "pa-PK": { dir: "rtl", free: "ہر بچے لئی زندگی بھر مفت مدد", teacherPage:"استاد", lessons:"طالب علم دے سبق", lessonsNote:"موضوع چنو۔ سبق شروع کرن نال استاد والا صفحہ کھلے گا۔", startLesson:"سبق شروع کرو", allSubjects:"سارے مضمون", doneTopic:"ہو گیا", progressTopics:"مکمل موضوع", myClass:"میری جماعت", testsPage:"ٹیسٹ تے جائزہ", libraryPage:"لائبریری", choosePage:"صفحہ چنو", pageNote:"ہر کم لئی اک سوکھا صفحہ۔ چنو کتھے جانا اے۔", login:"سائن ان", authFirstTitle:"پہلاں وڈے دا لاگ ان", signup:"سائن اپ", logout:"لاگ آؤٹ", username:"ورتن والا ناں", password:"پاس ورڈ", confirmPassword:"پاس ورڈ فیر لکھو", noAccount:"ہالے اکاؤنٹ نئیں اے؟", haveAccount:"پہلاں توں اکاؤنٹ اے؟", loginNote:"پہلاں کوئی وڈا سائن ان کرے۔ فیر استاد، سبق، اسکین، ٹیسٹ تے لائبریری تہاڈے بچے لئی کھلن گے۔ تہاڈا اکاؤنٹ ایسے فون تے رہندا اے۔", signupNote:"ماں پیو شروع وچ مفت سائن اپ کرن۔ شروع وچ کوئی ادائیگی نئیں، کوئی اشتہار نئیں۔ اکاؤنٹ تے بچیاں دا ڈیٹا صرف ایسے فون/براؤزر وچ رہندا اے، سرور میموری نئیں۔", loginFirstNote:"پہلاں کوئی وڈا سائن ان کرے، فیر تہاڈا بچہ استاد کولوں سکھ سکدا اے۔", welcome:"جی آیاں نوں", gateTitle:"تہاڈے بچے لئی محفوظ استاد", gateNote:"انگریزی، اردو تے پنجابی شاہ مکھی وچ 214 سبق۔ پہلاں کوئی وڈا سائن ان کرے — بچیاں نوں لاگ ان دی لوڑ نئیں۔", trustVoice:"تہاڈے بچے دی آواز ایسے فون تے رہندی اے", trustSyllabus:"جواب نصاب توں، سبق دے ناں نال", trustSafe:"صرف تعلیم، ہر جواب تے حفاظتی جانچ", localAccount:"ایس فون تے پہلاں توں اکاؤنٹ اے؟", authFillAll:"پہلاں ناں، ورتن والا ناں تے پاس ورڈ لکھو۔", authUsernameInvalid:"ورتن والا ناں: 3 توں 30 حرف، نمبر، نقطہ، ڈیش یا انڈر اسکور۔", authPasswordShort:"پاس ورڈ گھٹ توں گھٹ 8 حرفاں دا ہووے۔", authPasswordMismatch:"پاس ورڈ اک جہے نئیں نیں۔", authUserExists:"ایہہ ورتن والا ناں ایسے آلے تے پہلاں توں اے۔ لاگ ان کرو۔", authAccountExists:"ایسے آلے تے پہلاں توں اکاؤنٹ اے۔ اوسے اکاؤنٹ نال لاگ ان کرو۔", authWrongLogin:"ورتن والا ناں یا پاس ورڈ غلط اے۔ اکاؤنٹ نئیں اے تے پہلاں سائن اپ کرو۔", authStorageFailed:"اکاؤنٹ ایسے آلے تے محفوظ نئیں ہو سکیا۔", parentSetup: "ماں پیو دی ترتیب",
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
      "ur": "مثال: آدھی روٹی 1/2 ہے۔ پیزا کا تین چوتھائی 3/4 ہے۔",
      "pa": "مثال: ادھی روٹی 1/2 اے۔ پیزا دا تن چوتھائی 3/4 اے۔"
    },
    "check": {
      "en": "In 3/4, what does the bottom number 4 tell us?",
      "ur": "3/4 میں نیچے والا عدد 4 کیا بتاتا ہے؟",
      "pa": "3/4 وچ تھلے والا عدد 4 کی دسدا اے؟"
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
      "ur": "مثال: 4 سیب اور 3 مزید سیب مل کر 7 سیب ہوتے ہیں۔",
      "pa": "مثال: 4 سیب تے 3 ہور سیب مل کے 7 سیب ہوندے نیں۔"
    },
    "check": {
      "en": "What is 8 + 6?",
      "ur": "8 + 6 کتنا ہوتا ہے؟",
      "pa": "8 + 6 کنا ہوندا اے؟"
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
      "ur": "مثال: سورج کی روشنی میں رکھا پودا سبز بڑھتا ہے؛ اندھیرے میں رکھا پودا کمزور اور پیلا ہو جاتا ہے۔",
      "pa": "مثال: سورج دی روشنی وچ رکھیا پودا ہرا ودھدا اے؛ ہنیرے وچ رکھیا پودا کمزور تے پیلا ہو جاندا اے۔"
    },
    "check": {
      "en": "What three things does a leaf need to make food?",
      "ur": "پتے کو خوراک بنانے کے لیے کون سی تین چیزیں چاہئیں؟",
      "pa": "پتے نوں خوراک بنان لئی کیہڑیاں تن چیزاں چاہیدیاں نیں؟"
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
      "ur": "مثال: علی، لاہور، کتاب اور اسکول اسم ہیں۔",
      "pa": "مثال: علی، لاہور، کتاب تے اسکول اسم نیں۔"
    },
    "check": {
      "en": "Is the name of your city a noun?",
      "ur": "کیا آپ کے شہر کا نام اسم ہے؟",
      "pa": "کی تہاڈے شہر دا ناں اسم اے؟"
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
      "ur": "مثال: 5 پنسلز ایک ایک کر کے گنیں اور ہر عدد بولتے وقت پنسل کو چھوئیں۔",
      "pa": "مثال: 5 پنسلز اک اک کر کے گنو تے ہر عدد بولدے ویلے پنسل نوں چھوہو۔"
    },
    "check": {
      "en": "What number comes after 9?",
      "ur": "9 کے بعد کون سا عدد آتا ہے؟",
      "pa": "9 توں بعد کیہڑا عدد آندا اے؟"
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
      "ur": "مثال: آپ کے پاس 10 آم ہیں اور 3 دوست کو دے دیے؛ 7 آم باقی رہ گئے۔",
      "pa": "مثال: تہاڈے کول 10 امب نیں تے 3 بیلی نوں دے دتے؛ 7 امب باقی رہ گئے۔"
    },
    "check": {
      "en": "What is 12 - 5?",
      "ur": "12 - 5 کتنا ہوتا ہے؟",
      "pa": "12 - 5 کنا ہوندا اے؟"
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
      "ur": "مثال: گیلے کپڑے سورج کی روشنی میں سوکھتے ہیں کیونکہ پانی بھاپ بن جاتا ہے؛ بادل وہی پانی بارش بن کر واپس لاتے ہیں۔",
      "pa": "مثال: گلے کپڑے سورج دی روشنی وچ سکدے نیں کیوں جے پانی بھاپ بن جاندا اے؛ بدل اوہی پانی مینہ بن کے واپس لیاندے نیں۔"
    },
    "check": {
      "en": "What do clouds drop on the ground?",
      "ur": "بادل زمین پر کیا گراتے ہیں؟",
      "pa": "بدل زمین تے کی ڈگاندے نیں؟"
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
      "ur": "مثال: 2 کرسیوں کی 5 قطاریں 5 x 2 = 10 کرسیاں بنتی ہیں۔",
      "pa": "مثال: 2 کرسیاں دیاں 5 قطاراں 5 x 2 = 10 کرسیاں بندیاں نیں۔"
    },
    "check": {
      "en": "What is 6 x 3?",
      "ur": "6 x 3 کتنا ہوتا ہے؟",
      "pa": "6 x 3 کنا ہوندا اے؟"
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
      "ur": "مثال: زمین سورج کے گرد ایک چکر ایک سال میں پورا کرتی ہے۔",
      "pa": "مثال: زمین سورج دے گرد اک چکر اک سال وچ پورا کردی اے۔"
    },
    "check": {
      "en": "Which planet do we live on?",
      "ur": "ہم کس سیارے پر رہتے ہیں؟",
      "pa": "اسی کس سیارے تے رہندے آں؟"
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
      "ur": "مثال: دوڑنا، پڑھنا، لکھنا اور کھیلنا فعل ہیں۔ علی کتاب پڑھتا ہے: پڑھتا ہے فعل ہے۔",
      "pa": "مثال: دوڑنا، پڑھنا، لکھنا تے کھیڈنا فعل نیں۔ علی کتاب پڑھدا اے: پڑھدا اے فعل اے۔"
    },
    "check": {
      "en": "In 'Sara plays cricket', which word is the verb?",
      "ur": "'سارہ کرکٹ کھیلتی ہے' میں فعل کون سا لفظ ہے؟",
      "pa": "'سارہ کرکٹ کھیڈدی اے' وچ فعل کیہڑا لفظ اے؟"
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
      "ur": "مثال: ایک تھیلے میں x گولیاں ہیں؛ 2 اور ملانے سے 9 ہو جائیں تو x = 7 ہے۔",
      "pa": "مثال: اک تھیلی وچ x گولیاں نیں؛ 2 ہور ملان نال 9 ہو جان تے x = 7 اے۔"
    },
    "check": {
      "en": "If x + 5 = 12, what is x?",
      "ur": "اگر x + 5 = 12 ہو تو x کتنا ہے؟",
      "pa": "جے x + 5 = 12 ہووے تے x کنا اے؟"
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
      "ur": "مثال: دوڑنے کے بعد دل تیز دھڑکتا ہے تاکہ عضلات کو زیادہ آکسیجن پہنچے۔",
      "pa": "مثال: دوڑن توں بعد دل تیز دھڑکدا اے تاں کہ عضلات نوں ودھ آکسیجن پہنچے۔"
    },
    "check": {
      "en": "Which organ pumps blood?",
      "ur": "خون کون سا عضو پمپ کرتا ہے؟",
      "pa": "خون کیہڑا عضو پمپ کردا اے؟"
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
      "ur": "مثال: 200 روپے کا 50% ، 100 روپے ہوتا ہے۔",
      "pa": "مثال: 200 روپے دا 50% ، 100 روپے ہوندا اے۔"
    },
    "check": {
      "en": "What is 10% of 100?",
      "ur": "100 کا 10% کتنا ہوتا ہے؟",
      "pa": "100 دا 10% کنا ہوندا اے؟"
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
      "ur": "مثال: کھردری زمین پر لڑھکتی گیند ہموار فرش والی گیند سے پہلے رکتی ہے کیونکہ رگڑ زیادہ ہوتی ہے۔",
      "pa": "مثال: کھردری زمین تے رڑھدی گیند ہموار فرش والی گیند توں پہلاں رکدی اے کیوں جے رگڑ ودھ ہوندی اے۔"
    },
    "check": {
      "en": "Which force pulls a falling apple to Earth?",
      "ur": "گرتے سیب کو زمین کی طرف کون سی قوت کھینچتی ہے؟",
      "pa": "ڈگدے سیب نوں زمین ول کیہڑی قوت کھچدی اے؟"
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
      "ur": "مثال: کل ہم لاہور گئے۔ گئے ماضی کا زمانہ ہے۔",
      "pa": "مثال: کل اسی لاہور گئے۔ گئے ماضی دا زمانہ اے۔"
    },
    "check": {
      "en": "In 'She will read tomorrow', is the tense past or future?",
      "ur": "'وہ کل پڑھے گی' میں زمانہ ماضی ہے یا مستقبل؟",
      "pa": "'اوہ کل پڑھے گی' وچ زمانہ ماضی اے یا مستقبل؟"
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
      "ur": "مثال: آپ کی بورڈ سے لکھتے ہیں (معلومات دینا) اور حروف مانیٹر پر دیکھتے ہیں (نتیجہ)۔",
      "pa": "مثال: تسیں کی بورڈ نال لکھدے او (معلومات دینا) تے حرف مانیٹر تے ویکھدے او (نتیجہ)۔"
    },
    "check": {
      "en": "Is a printer input or output?",
      "ur": "پرنٹر معلومات دینے والا ہے یا نتیجہ دینے والا؟",
      "pa": "پرنٹر معلومات دین والا اے یا نتیجہ دین والا؟"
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
      "ur": "مثال: اضلاع 3 اور 4 ہوں تو وتر 5 ہوتا ہے کیونکہ 9 + 16 = 25۔",
      "pa": "مثال: ضلعے 3 تے 4 ہون تے وتر 5 ہوندا اے کیوں جے 9 + 16 = 25۔"
    },
    "check": {
      "en": "If the sides are 6 and 8, what is the hypotenuse?",
      "ur": "اگر اضلاع 6 اور 8 ہوں تو وتر کتنا ہوگا؟",
      "pa": "جے ضلعے 6 تے 8 ہون تے وتر کنا ہووے گا؟"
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
      "ur": "مثال: ہائیڈروجن ایٹم میں ایک پروٹان اور ایک الیکٹران ہوتا ہے۔",
      "pa": "مثال: ہائیڈروجن ایٹم وچ اک پروٹان تے اک الیکٹران ہوندا اے۔"
    },
    "check": {
      "en": "Which particle in an atom is negative?",
      "ur": "ایٹم میں منفی ذرہ کون سا ہے؟",
      "pa": "ایٹم وچ منفی ذرہ کیہڑا اے؟"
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
      "ur": "مثال: لیموں کا رس تیزابی ہے؛ صابن کا محلول اساسی ہے۔",
      "pa": "مثال: نمبو دا رس تیزابی اے؛ صابن دا محلول اساسی اے۔"
    },
    "check": {
      "en": "What colour does an acid turn blue litmus?",
      "ur": "تیزاب نیلے لٹمس کو کس رنگ کا کر دیتا ہے؟",
      "pa": "تیزاب نیلے لٹمس نوں کس رنگ دا کر دیندا اے؟"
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
      "pa": "مثال: کتاب، اسکول تے علی اسم نیں۔"
    },
    "check": {
      "en": "Is 'کتاب' an ism?",
      "ur": "کیا 'کتاب' اسم ہے؟",
      "pa": "کی 'کتاب' اسم اے؟"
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
    "ur": "دائرہ گول ہوتا ہے، مربع کے 4 برابر اضلاع ہوتے ہیں اور مثلث کے 3 اضلاع ہوتے ہیں۔",
    "pa": "دائرہ گول ہوندا اے، مربع دے 4 برابر پاسے ہوندے نیں تے مثلث دے 3 پاسے ہوندے نیں۔",
    "example": {
      "en": "Example: a coin is a circle and a window can be a square.",
      "ur": "مثال: سکہ دائرہ ہے اور کھڑکی مربع ہو سکتی ہے۔",
      "pa": "مثال: سکہ دائرہ اے تے کھڑکی مربع ہو سکدی اے۔"
    },
    "check": {
      "en": "How many sides does a triangle have?",
      "ur": "مثلث کے کتنے اضلاع ہوتے ہیں؟",
      "pa": "مثلث دے کنے پاسے ہوندے نیں؟"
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
      "pa": "اردو وچ پہلا حرف کیہڑا اے؟"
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
    "pa": "جانوراں نوں خوراک، پانی تے محفوظ گھر چاہیدے نیں۔ کجھ پودے کھاندے نیں تے کجھ گوشت۔",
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
      "pa": "'وڈا گھر' وچ صفت کیہڑا لفظ اے؟"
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
      "pa": "نقشے دے اتے عام طور تے کیہڑی سمت ہوندی اے؟"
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
      "pa": "مضمون دے تن حصے کیہڑے نیں؟"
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
    "ur": "تناسب دو مقداروں کا موازنہ ہے۔ 2:3 کا مطلب 2 حصے اور 3 حصے ہیں۔",
    "pa": "تناسب دو مقداراں دا موازنہ اے۔ 2:3 دا مطلب 2 حصے تے 3 حصے نیں۔",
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
      "pa": "پاکستان دے ساحل اتے کیہڑا سمندر اے؟"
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
      "pa": "نمبر 1 عنصر کیہڑا اے؟"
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
    "keys": [
      "colours around us",
      "general knowledge"
    ],
    "className": "1",
    "subject": "General Knowledge",
    "chapter": "Around Us",
    "page": "Starter",
    "topic": "Colours around us",
    "label": "Class 1 / General Knowledge / Colours around us",
    "en": "Colours help us name things. The sky looks blue, grass is green, and a ripe mango is yellow.",
    "ur": "رنگ چیزوں کو پہچاننے میں مدد دیتے ہیں۔ آسمان نیلا، گھاس ہری اور پکا آم پیلا ہوتا ہے۔",
    "pa": "رنگ چیزاں پچھانن وچ مدد دیندے نیں۔ اسمان نیلا، گھاہ ہری تے پکا امب پیلا ہوندا اے۔",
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
    "keys": [
      "reading with respect",
      "nazra quran"
    ],
    "className": "2",
    "subject": "Nazra Quran",
    "chapter": "Respect",
    "page": "Starter",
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
    "keys": [
      "wash your hands",
      "health & physical education"
    ],
    "className": "1",
    "subject": "Health & Physical Education",
    "chapter": "Clean Habits",
    "page": "Starter",
    "topic": "Wash your hands",
    "label": "Class 1 / Health & Physical Education / Wash your hands",
    "en": "Washing hands with soap keeps germs away. Wash before eating, after using the toilet, and after playing outside.",
    "ur": "صابن سے ہاتھ دھونے سے جراثیم دور رہتے ہیں۔ کھانے سے پہلے، بیت الخلا کے بعد اور باہر کھیلنے کے بعد ہاتھ دھوئیں۔",
    "pa": "صابن نال ہتھ دھون نال جراثیم دور رہندے نیں۔ کھان توں پہلاں، بیت الخلا مگروں تے باہر کھیڈن مگروں ہتھ دھوو۔",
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
    "keys": [
      "mixing colours",
      "art"
    ],
    "className": "2",
    "subject": "Art",
    "chapter": "Colours",
    "page": "Starter",
    "topic": "Mixing colours",
    "label": "Class 2 / Art / Mixing colours",
    "en": "Red, blue and yellow are primary colours. Mixing blue and yellow makes green.",
    "ur": "لال، نیلا اور پیلا بنیادی رنگ ہیں۔ نیلا اور پیلا ملانے سے ہرا رنگ بنتا ہے۔",
    "pa": "لال، نیلا تے پیلا بنیادی رنگ نیں۔ نیلا تے پیلا ملان نال ہرا رنگ بندا اے۔",
    "example": {
      "en": "Example: paint a blue sky and yellow sun; where they mix, you may see green.",
      "ur": "مثال: نیلا آسمان اور پیلا سورج بنائیں؛ جہاں رنگ ملیں وہاں ہرا نظر آ سکتا ہے۔",
      "pa": "مثال: نیلا اسمان تے پیلا سورج بناؤ؛ جتھے رنگ ملن اوتھے ہرا نظر آ سکدا اے۔"
    },
    "check": {
      "en": "Blue and yellow mixed make which colour?",
      "ur": "نیلا اور پیلا مل کر کون سا رنگ بناتے ہیں؟",
      "pa": "نیلا تے پیلا مل کے کیہڑا رنگ بناندے نیں؟"
    },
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
    "keys": [
      "saying salaam",
      "islamiat"
    ],
    "className": "1",
    "subject": "Islamiat",
    "chapter": "Good Manners",
    "page": "Starter",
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
    "keys": [
      "reading slowly and clearly",
      "nazra quran"
    ],
    "className": "4",
    "subject": "Nazra Quran",
    "chapter": "Reading",
    "page": "Starter",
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
    "keys": [
      "my neighbourhood",
      "social studies"
    ],
    "className": "3",
    "subject": "Social Studies",
    "chapter": "My Community",
    "page": "Starter",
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
    "keys": [
      "drawing with shapes",
      "art"
    ],
    "className": "4",
    "subject": "Art",
    "chapter": "Drawing",
    "page": "Starter",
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
      "pa": "کیہڑیاں شکلاں گھر بنا سکدیاں نیں؟"
    },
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
    "keys": [
      "balanced food",
      "health & physical education"
    ],
    "className": "5",
    "subject": "Health & Physical Education",
    "chapter": "Healthy Food",
    "page": "Starter",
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
    "keys": [
      "punjabi greetings",
      "regional language"
    ],
    "className": "5",
    "subject": "Regional Language",
    "chapter": "Punjabi",
    "page": "Starter",
    "topic": "Punjabi greetings",
    "label": "Class 5 / Regional Language / Punjabi greetings",
    "en": "Regional languages are part of our home and culture. In Punjabi, Jee aayan noon means welcome, and Tusi kiven o means how are you. Elders are respected.",
    "ur": "علاقائی زبانیں ہمارے گھر اور ثقافت کا حصہ ہیں۔ پنجابی میں جی آیاں نوں کا مطلب خوش آمدید اور تسی کویں او کا مطلب آپ کیسے ہیں ہے۔ بڑوں کا احترام کیا جاتا ہے۔",
    "pa": "علاقائی بولیاں ساڈے گھر تے ثقافت دا حصہ نیں۔ پنجابی وچ جی آیاں نوں خوش آمدید لئی تے تسی کویں او حال پچھن لئی آکھیا جاندا اے۔ وڈیاں دا احترام کیتا جاندا اے۔",
    "example": {
      "en": "Example: ask your parents which words your family uses at home.",
      "ur": "مثال: والدین سے پوچھیں کہ آپ کے گھر میں کون سے الفاظ بولے جاتے ہیں۔",
      "pa": "مثال: ماں پیو کولوں پچھو کہ تہاڈے گھر وچ کیہڑے لفظ بولے جاندے نیں۔"
    },
    "check": {
      "en": "Why are regional languages important?",
      "ur": "علاقائی زبانیں کیوں اہم ہیں؟",
      "pa": "علاقائی بولیاں کیوں اہم نیں؟"
    },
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
    "keys": [
      "indus valley",
      "history"
    ],
    "className": "6",
    "subject": "History",
    "chapter": "Early Civilisations",
    "page": "Starter",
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
    "keys": [
      "directions on a map",
      "geography"
    ],
    "className": "6",
    "subject": "Geography",
    "chapter": "Maps",
    "page": "Starter",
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
    "keys": [
      "understanding meaning",
      "translation of quran"
    ],
    "className": "7",
    "subject": "Translation of Quran",
    "chapter": "Understanding",
    "page": "Starter",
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
    "keys": [
      "honesty",
      "islamiat"
    ],
    "className": "6",
    "subject": "Islamiat",
    "chapter": "Character",
    "page": "Starter",
    "topic": "Honesty",
    "label": "Class 6 / Islamiat / Honesty",
    "en": "Honesty means telling the truth and keeping promises. An honest student does their own work.",
    "ur": "ایمانداری کا مطلب سچ بولنا اور وعدہ پورا کرنا ہے۔ ایماندار بچے اپنا کام خود کرتے ہیں۔",
    "pa": "ایمانداری دا مطلب سچ بولنا تے وعدہ پورا کرنا اے۔ ایماندار بچے اپنا کم آپ کردے نیں۔",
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
    "keys": [
      "arabic greetings",
      "arabic"
    ],
    "className": "6",
    "subject": "Arabic",
    "chapter": "Greetings",
    "page": "Starter",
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
    "keys": [
      "a healthy home",
      "home economics"
    ],
    "className": "7",
    "subject": "Home Economics",
    "chapter": "Healthy Home",
    "page": "Starter",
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
    "keys": [
      "safe use of tools",
      "introduction to technologies"
    ],
    "className": "8",
    "subject": "Introduction to Technologies",
    "chapter": "Tools",
    "page": "Starter",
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
    "keys": [
      "soil and plants",
      "agriculture"
    ],
    "className": "7",
    "subject": "Agriculture",
    "chapter": "Soil",
    "page": "Starter",
    "topic": "Soil and plants",
    "label": "Class 7 / Agriculture / Soil and plants",
    "en": "Plants need soil, water, sunlight and air. Good soil holds water and food for roots.",
    "ur": "پودوں کو مٹی، پانی، دھوپ اور ہوا چاہیے۔ اچھی مٹی جڑوں کے لیے پانی اور خوراک رکھتی ہے۔",
    "pa": "پودیاں نوں مٹی، پانی، دھپ تے ہوا چاہیدی اے۔ چنگی مٹی جڑاں لئی پانی تے خوراک رکھدی اے۔",
    "example": {
      "en": "Example: farmers add compost to make soil richer.",
      "ur": "مثال: کسان مٹی کو بہتر بنانے کے لیے نامیاتی کھاد (کمپوسٹ) ملاتے ہیں۔",
      "pa": "مثال: کسان مٹی نوں بہتر بنان لئی نامیاتی کھاد (کمپوسٹ) ملاندے نیں۔"
    },
    "check": {
      "en": "What four things do plants need?",
      "ur": "پودوں کو کون سی چار چیزیں چاہئیں؟",
      "pa": "پودیاں نوں کیہڑیاں چار چیزاں چاہیدیاں نیں؟"
    },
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
    "keys": [
      "daily exercise",
      "health & physical education"
    ],
    "className": "8",
    "subject": "Health & Physical Education",
    "chapter": "Fitness",
    "page": "Starter",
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
    "keys": [
      "patterns in art",
      "art"
    ],
    "className": "6",
    "subject": "Art",
    "chapter": "Pattern",
    "page": "Starter",
    "topic": "Patterns in art",
    "label": "Class 6 / Art / Patterns in art",
    "en": "A pattern repeats shapes or colours. Patterns are seen in cloth, tiles and building designs.",
    "ur": "پیٹرن شکلوں یا رنگوں کو دہراتا ہے۔ پیٹرن کپڑے، ٹائلوں اور عمارتوں کے ڈیزائن میں نظر آتے ہیں۔",
    "pa": "پیٹرن شکلاں یا رنگاں نوں دہراندا اے۔ پیٹرن کپڑے، ٹائلاں تے عمارتاں دے ڈیزائن وچ نظر آندے نیں۔",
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
  },
  {
    "id": "persian-7-greetings-introduction",
    "keys": [
      "greetings and introducing yourself",
      "persian"
    ],
    "className": "7",
    "subject": "Persian",
    "chapter": "Getting Started",
    "page": "Starter",
    "topic": "Greetings and Introducing Yourself",
    "label": "Class 7 / Persian / Greetings and Introducing Yourself",
    "en": "Persian is written from right to left, and many of its everyday words are familiar to Urdu speakers. A polite conversation can begin with سلام, meaning peace, followed by من ... هستم, which means “I am ...”.",
    "ur": "فارسی دائیں سے بائیں لکھی جاتی ہے اور اس کے بہت سے روزمرہ الفاظ اردو بولنے والوں کے لیے مانوس ہوتے ہیں۔ شائستہ گفتگو کا آغاز سلام سے ہو سکتا ہے، جس کے بعد من ... ہستم کہا جاتا ہے، یعنی ”میں ... ہوں“۔",
    "pa": "فارسی سجے پاسے توں کھبے پاسے لکھی جاندی اے تے اوہدے بوہتے روز وارے لفظ اردو بولن والیاں لئی جانے پچھانے ہوندے نیں۔ چنگی گل بات سلام توں شروع ہو سکدی اے، اوہدے مگروں من ... ہستم آکھیا جاندا اے، مطلب ”میں ... ہاں“۔",
    "example": {
      "en": "Example: سلام! من علی هستم۔ means “Hello! I am Ali.”",
      "pa": "مثال: سلام! من علی ہستم۔ دا مطلب اے ”السلام علیکم! میں علی ہاں۔“",
      "ur": "مثال: سلام! من علی ہستم۔ کا مطلب ہے ”السلام علیکم! میں علی ہوں۔“"
    },
    "check": {
      "en": "How would you say “I am Sara” in Persian?",
      "pa": "تسی فارسی وچ ”میں سارہ ہاں“ کِویں آکھو گے؟",
      "ur": "آپ فارسی میں ”میں سارہ ہوں“ کیسے کہیں گے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Greetings and Introducing Yourself with the example, then try again.",
      "ur": "مثال کے ساتھ Greetings and Introducing Yourself دوبارہ پڑھیں۔",
      "pa": "مثال نال Greetings and Introducing Yourself دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Greetings and Introducing Yourself educational diagram",
      "description": "Age-appropriate educational visual for Greetings and Introducing Yourself",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "pakistan-studies-9-land-and-location",
    "keys": [
      "location and physical features",
      "pakistan studies"
    ],
    "className": "9",
    "subject": "Pakistan Studies",
    "chapter": "Land of Pakistan",
    "page": "Starter",
    "topic": "Location and Physical Features",
    "label": "Class 9 / Pakistan Studies / Location and Physical Features",
    "en": "Pakistan lies in South Asia, with the Arabian Sea to its south and high mountain ranges in the north. Its plains, deserts and plateaus create different climates, which affect farming and daily life in each region.",
    "ur": "پاکستان جنوبی ایشیا میں واقع ہے، اس کے جنوب میں بحیرۂ عرب اور شمال میں بلند پہاڑی سلسلے ہیں۔ اس کے میدان، صحرا اور سطح مرتفع مختلف آب و ہوا پیدا کرتے ہیں، جس سے ہر علاقے کی کاشتکاری اور روزمرہ زندگی متاثر ہوتی ہے۔",
    "pa": "پاکستان دکھنی ایشیا وچ اے، اوہدے دکھن ول بحیرۂ عرب تے اتر ول اچے پہاڑی سلسلے نیں۔ اوہدے میدان، صحرا تے پٹھار وکھ وکھ موسم بناؤندے نیں، جیہدا اثر ہر علاقے دی کھیتی باڑی تے روز دی زندگی اُتے پیندا اے۔",
    "example": {
      "en": "Example: The Indus plain supports major crops, while the Thar region is much drier.",
      "pa": "مثال: سندھ دریا دا میدان وڈیاں فصلاں لئی ٹھیک اے، جد کہ تھر والا علاقہ اوہدے نالوں بوہتا خشک اے۔",
      "ur": "مثال: دریائے سندھ کا میدان بڑی فصلوں کے لیے موزوں ہے، جبکہ تھر کا علاقہ نسبتاً زیادہ خشک ہے۔"
    },
    "check": {
      "en": "Why do farming conditions differ between regions of Pakistan?",
      "pa": "پاکستان دے علاقیاں وچ کھیتی باڑی دے حالات وکھ وکھ کیوں ہوندے نیں؟",
      "ur": "پاکستان کے علاقوں میں کاشتکاری کے حالات مختلف کیوں ہوتے ہیں؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Location and Physical Features with the example, then try again.",
      "ur": "مثال کے ساتھ Location and Physical Features دوبارہ پڑھیں۔",
      "pa": "مثال نال Location and Physical Features دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Location and Physical Features educational diagram",
      "description": "Age-appropriate educational visual for Location and Physical Features",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "physics-9-measurement-and-si-units",
    "keys": [
      "measurement and si units",
      "physics"
    ],
    "className": "9",
    "subject": "Physics",
    "chapter": "Physical Quantities and Measurement",
    "page": "Starter",
    "topic": "Measurement and SI Units",
    "label": "Class 9 / Physics / Measurement and SI Units",
    "en": "Physics studies matter, energy, motion and the changes that take place around us. A complete measurement needs both a number and a unit, and the SI system uses the metre for length, the kilogram for mass and the second for time.",
    "ur": "طبیعیات مادے، توانائی، حرکت اور ہمارے اردگرد ہونے والی تبدیلیوں کا مطالعہ کرتی ہے۔ مکمل پیمائش کے لیے عدد اور اکائی دونوں ضروری ہیں، اور ایس آئی نظام میں لمبائی کے لیے میٹر، کمیت کے لیے کلوگرام اور وقت کے لیے سیکنڈ استعمال ہوتا ہے۔",
    "pa": "طبیعیات مادے، توانائی، حرکت تے ساڈے آلے دوالے ہون والیاں تبدیلیاں نوں سمجھدی اے۔ پوری ناپ لئی عدد تے اکائی دوویں چاہیدے نیں، تے ایس آئی نظام وچ لمبائی لئی میٹر، کمیت لئی کلوگرام تے ویلے لئی سیکنڈ ورتیا جاندا اے۔",
    "example": {
      "en": "Example: Saying a desk is 1.2 metres long gives both the size and the unit used to measure it.",
      "pa": "مثال: ایہہ آکھنا کہ میز 1.2 میٹر لمبی اے، اوہدا سائز تے ناپن دی اکائی دوویں دسدا اے۔",
      "ur": "مثال: یہ کہنا کہ میز 1.2 میٹر لمبی ہے، سائز اور اسے ناپنے کی اکائی دونوں بتاتا ہے۔"
    },
    "check": {
      "en": "Why is writing only “5” incomplete as a measurement?",
      "pa": "ناپ دے طور تے صرف ”5“ لکھنا ادھورا کیوں اے؟",
      "ur": "پیمائش کے طور پر صرف ”5“ لکھنا نامکمل کیوں ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Measurement and SI Units with the example, then try again.",
      "ur": "مثال کے ساتھ Measurement and SI Units دوبارہ پڑھیں۔",
      "pa": "مثال نال Measurement and SI Units دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Measurement and SI Units educational diagram",
      "description": "Age-appropriate educational visual for Measurement and SI Units",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "biology-9-the-cell",
    "keys": [
      "the cell as a unit of life",
      "biology"
    ],
    "className": "9",
    "subject": "Biology",
    "chapter": "Cell Structure and Function",
    "page": "Starter",
    "topic": "The Cell as a Unit of Life",
    "label": "Class 9 / Biology / The Cell as a Unit of Life",
    "en": "The cell is the smallest working unit of a living body, and its membrane controls what enters and leaves. Inside the cell, the nucleus helps control activities, while mitochondria release energy that the cell can use.",
    "ur": "خلیہ جاندار جسم کی سب سے چھوٹی عملی اکائی ہے اور اس کی جھلی اندر آنے اور باہر جانے والی چیزوں کو قابو میں رکھتی ہے۔ خلیے کے اندر مرکزہ سرگرمیوں کو قابو میں رکھنے میں مدد دیتا ہے، جبکہ مائٹوکونڈریا قابلِ استعمال توانائی خارج کرتے ہیں۔",
    "pa": "خلیہ جیوندے جسم دی سب توں نکّی کم کرن والی اکائی اے تے اوہدی جھلی اندر آن تے باہر جان والیاں چیزاں نوں قابو وچ رکھدی اے۔ خلیے دے اندر مرکزہ کماں نوں سنبھالن وچ مدد دیندا اے، جد کہ مائٹوکونڈریا ورتن جوگی توانائی کڈھدے نیں۔",
    "example": {
      "en": "Example: A leaf cell contains chloroplasts, which help the plant make food using sunlight.",
      "pa": "مثال: پتے دے خلیے وچ کلوروپلاسٹ ہوندے نیں جیہڑے بوٹے نوں سورج دی لو نال خوراک بناؤن وچ مدد دیندے نیں۔",
      "ur": "مثال: پتے کے خلیے میں کلوروپلاسٹ ہوتے ہیں جو پودے کو سورج کی روشنی سے خوراک بنانے میں مدد دیتے ہیں۔"
    },
    "check": {
      "en": "Which part of the cell controls what enters and leaves it?",
      "pa": "خلیے دا کیہڑا حصہ اندر آن تے باہر جان والیاں چیزاں نوں قابو وچ رکھدا اے؟",
      "ur": "خلیے کا کون سا حصہ اندر آنے اور باہر جانے والی چیزوں کو قابو میں رکھتا ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise The Cell as a Unit of Life with the example, then try again.",
      "ur": "مثال کے ساتھ The Cell as a Unit of Life دوبارہ پڑھیں۔",
      "pa": "مثال نال The Cell as a Unit of Life دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "The Cell as a Unit of Life educational diagram",
      "description": "Age-appropriate educational visual for The Cell as a Unit of Life",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "islamic-studies-9-honesty-and-trust",
    "keys": [
      "honesty and trustworthiness",
      "islamic studies"
    ],
    "className": "9",
    "subject": "Islamic Studies",
    "chapter": "Character and Conduct",
    "page": "Starter",
    "topic": "Honesty and Trustworthiness",
    "label": "Class 9 / Islamic Studies / Honesty and Trustworthiness",
    "en": "Islam teaches honesty in speech, promises and dealings with other people. Keeping a trust safely and returning what belongs to someone else builds respect, confidence and peace in society.",
    "ur": "اسلام گفتگو، وعدوں اور دوسرے لوگوں کے ساتھ معاملات میں سچائی اور دیانت داری کی تعلیم دیتا ہے۔ امانت کی حفاظت کرنا اور دوسرے کی چیز واپس کرنا معاشرے میں عزت، اعتماد اور امن پیدا کرتا ہے۔",
    "pa": "اسلام گل بات، وعدیاں تے دوجے لوکاں نال معاملیاں وچ سچائی تے دیانت داری سکھاؤندا اے۔ امانت نوں سنبھال کے رکھنا تے دوجے دی چیز موڑ دینا سماج وچ عزت، بھروسا تے امن بناؤندا اے۔",
    "example": {
      "en": "Example: If you borrow a book, return it on time and honestly tell the owner if it is damaged.",
      "pa": "مثال: جے تسی کوئی کتاب ادھار لوو تے اوہنوں ویلے سر موڑو، تے نقصان ہو جاوے تے مالک نوں سچ دس دیو۔",
      "ur": "مثال: اگر آپ کوئی کتاب ادھار لیں تو اسے وقت پر واپس کریں اور نقصان پہنچنے پر مالک کو سچائی سے بتا دیں۔"
    },
    "check": {
      "en": "How does returning a trust help society?",
      "pa": "امانت موڑنا سماج لئی کِویں فائدے مند اے؟",
      "ur": "امانت واپس کرنا معاشرے کے لیے کیسے فائدہ مند ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Honesty and Trustworthiness with the example, then try again.",
      "ur": "مثال کے ساتھ Honesty and Trustworthiness دوبارہ پڑھیں۔",
      "pa": "مثال نال Honesty and Trustworthiness دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Honesty and Trustworthiness educational diagram",
      "description": "Age-appropriate educational visual for Honesty and Trustworthiness",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "physiology-hygiene-9-clean-hands-safe-water",
    "keys": [
      "clean hands and safe water",
      "physiology & hygiene"
    ],
    "className": "9",
    "subject": "Physiology & Hygiene",
    "chapter": "Personal Hygiene",
    "page": "Starter",
    "topic": "Clean Hands and Safe Water",
    "label": "Class 9 / Physiology & Hygiene / Clean Hands and Safe Water",
    "en": "The body works better when we keep clean, drink safe water, eat regularly and get enough rest. Washing hands with soap before eating and after using the toilet helps prevent germs from spreading.",
    "ur": "جسم اس وقت بہتر کام کرتا ہے جب ہم صفائی رکھیں، محفوظ پانی پئیں، باقاعدگی سے کھانا کھائیں اور مناسب آرام کریں۔ کھانے سے پہلے اور بیت الخلا استعمال کرنے کے بعد صابن سے ہاتھ دھونا جراثیم پھیلنے سے روکنے میں مدد دیتا ہے۔",
    "pa": "جسم اودوں چنگا کم کردا اے جد اسیں صفائی رکھئیے، صاف محفوظ پانی پیئیے، ویلے سر کھانا کھائیے تے لوڑ جنا آرام کریے۔ کھان توں پہلاں تے بیت الخلا ورتن مگروں صابن نال ہتھ دھونا جراثیماں نوں پھیلن توں روکن وچ مدد دیندا اے۔",
    "example": {
      "en": "Example: Wash both hands, including between the fingers, then rinse and dry them with a clean towel.",
      "pa": "مثال: دوویں ہتھ انگلاں دے وچکار سمیت دھوو، فیر پانی نال صاف کر کے صاف تولیے نال سکاؤ۔",
      "ur": "مثال: دونوں ہاتھ انگلیوں کے درمیان سمیت دھوئیں، پھر پانی سے صاف کر کے صاف تولیے سے خشک کریں۔"
    },
    "check": {
      "en": "Name two times when hands should be washed with soap.",
      "pa": "اوہ دو ویلے دسو جد ہتھ صابن نال دھونے چاہیدے نیں۔",
      "ur": "وہ دو مواقع بتائیں جب ہاتھ صابن سے دھونے چاہئیں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Clean Hands and Safe Water with the example, then try again.",
      "ur": "مثال کے ساتھ Clean Hands and Safe Water دوبارہ پڑھیں۔",
      "pa": "مثال نال Clean Hands and Safe Water دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Clean Hands and Safe Water educational diagram",
      "description": "Age-appropriate educational visual for Clean Hands and Safe Water",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "islamic-history-9-charter-of-madinah",
    "keys": [
      "community building in madinah",
      "islamic history"
    ],
    "className": "9",
    "subject": "Islamic History",
    "chapter": "The Madinan Period",
    "page": "Starter",
    "topic": "Community Building in Madinah",
    "label": "Class 9 / Islamic History / Community Building in Madinah",
    "en": "After the migration to Madinah, the Prophet Muhammad ﷺ helped build a community based on faith, brotherhood and fair agreements. The Charter of Madinah set shared rules so different groups could live together and help protect the city.",
    "ur": "مدینہ ہجرت کے بعد نبی کریم ﷺ نے ایمان، بھائی چارے اور منصفانہ معاہدوں پر مبنی معاشرہ قائم کرنے میں رہنمائی فرمائی۔ میثاقِ مدینہ نے مشترکہ اصول مقرر کیے تاکہ مختلف گروہ مل کر رہ سکیں اور شہر کی حفاظت میں حصہ لے سکیں۔",
    "pa": "مدینے ہجرت مگروں نبی کریم ﷺ نے ایمان، بھراواں چارے تے انصاف والے معاہدیاں اُتے کھڑا سماج بناؤن وچ رہنمائی فرمائی۔ میثاقِ مدینہ نے سانجھے اصول بنا دتے تاں جے وکھ وکھ گروہ رل کے رہ سکن تے شہر دی رکھیا وچ حصہ پا سکن۔",
    "example": {
      "en": "Example: The Muhajirun and Ansar supported one another as brothers in the new community.",
      "pa": "مثال: نویں سماج وچ مہاجرین تے انصار نے بھراواں وانگ اک دوجے دا ساتھ دتا۔",
      "ur": "مثال: نئے معاشرے میں مہاجرین اور انصار نے بھائیوں کی طرح ایک دوسرے کا ساتھ دیا۔"
    },
    "check": {
      "en": "What was one purpose of the Charter of Madinah?",
      "pa": "میثاقِ مدینہ دا اک مقصد کی سی؟",
      "ur": "میثاقِ مدینہ کا ایک مقصد کیا تھا؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Community Building in Madinah with the example, then try again.",
      "ur": "مثال کے ساتھ Community Building in Madinah دوبارہ پڑھیں۔",
      "pa": "مثال نال Community Building in Madinah دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Community Building in Madinah educational diagram",
      "description": "Age-appropriate educational visual for Community Building in Madinah",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "arts-model-drawing-9-line-shape-proportion",
    "keys": [
      "line, shape and proportion",
      "arts & model drawing"
    ],
    "className": "9",
    "subject": "Arts & Model Drawing",
    "chapter": "Drawing Foundations",
    "page": "Starter",
    "topic": "Line, Shape and Proportion",
    "label": "Class 9 / Arts & Model Drawing / Line, Shape and Proportion",
    "en": "Good drawing begins with careful observation of an object's shape, size and position before small details are added. Light guide lines help place the main parts correctly, while shading shows light, shadow and depth.",
    "ur": "اچھی ڈرائنگ کسی چیز کی شکل، جسامت اور جگہ کو غور سے دیکھنے سے شروع ہوتی ہے، اس کے بعد چھوٹی تفصیلات شامل کی جاتی ہیں۔ ہلکی رہنما لکیریں اہم حصوں کو درست جگہ پر رکھنے میں مدد دیتی ہیں، جبکہ سایہ روشنی، تاریکی اور گہرائی ظاہر کرتا ہے۔",
    "pa": "چنگی ڈرائنگ کسے چیز دی شکل، ناپ تے تھاں نوں غور نال ویکھن توں شروع ہوندی اے، اوہدے مگروں نکیاں تفصیلاں پائیاں جاندیاں نیں۔ ہلکیاں رہنما لکیراں وڈے حصیاں نوں ٹھیک تھاں اُتے رکھن وچ مدد دیندیاں نیں، جد کہ سایہ لو، ہنیرا تے ڈونگھائی وکھاؤندا اے۔",
    "example": {
      "en": "Example: Draw a cup first as a simple cylinder with an oval opening, then add its handle and shading.",
      "pa": "مثال: کپ نوں پہلاں بیضوی منہ والے سادہ سلنڈر دی شکل وچ بناؤ، فیر اوہدا دستہ تے سایہ پاؤ۔",
      "ur": "مثال: کپ کو پہلے بیضوی منہ والے سادہ سلنڈر کی شکل میں بنائیں، پھر اس کا دستہ اور سایہ شامل کریں۔"
    },
    "check": {
      "en": "Why should light guide lines be drawn before details?",
      "pa": "تفصیلاں توں پہلاں ہلکیاں رہنما لکیراں کیوں واہنیاں چاہیدیاں نیں؟",
      "ur": "تفصیلات سے پہلے ہلکی رہنما لکیریں کیوں کھینچنی چاہئیں؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Line, Shape and Proportion with the example, then try again.",
      "ur": "مثال کے ساتھ Line, Shape and Proportion دوبارہ پڑھیں۔",
      "pa": "مثال نال Line, Shape and Proportion دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Line, Shape and Proportion educational diagram",
      "description": "Age-appropriate educational visual for Line, Shape and Proportion",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "food-nutrition-9-balanced-plate",
    "keys": [
      "building a balanced plate",
      "food & nutrition"
    ],
    "className": "9",
    "subject": "Food & Nutrition",
    "chapter": "Balanced Diet",
    "page": "Starter",
    "topic": "Building a Balanced Plate",
    "label": "Class 9 / Food & Nutrition / Building a Balanced Plate",
    "en": "A balanced meal gives the body energy, materials for growth and repair, and nutrients that help protect health. Roti or rice provides energy, dal, egg, milk or meat provides protein, and vegetables and fruit provide vitamins and fibre.",
    "ur": "متوازن کھانا جسم کو توانائی، نشوونما اور مرمت کے لیے ضروری اجزا اور صحت کی حفاظت میں مدد دینے والے غذائی اجزا فراہم کرتا ہے۔ روٹی یا چاول توانائی دیتے ہیں، دال، انڈا، دودھ یا گوشت پروٹین فراہم کرتے ہیں، اور سبزیاں اور پھل وٹامن اور ریشہ دیتے ہیں۔",
    "pa": "متوازن کھانا جسم نوں توانائی، ودھن تے مرمت لئی لوڑیندے اجزا تے صحت دی رکھیا وچ مدد دین والے غذائی اجزا دیندا اے۔ روٹی یا چاول توانائی دیندے نیں، دال، انڈا، دودھ یا گوشت پروٹین دیندے نیں، تے سبزیاں تے پھل وٹامن تے ریشہ دیندے نیں۔",
    "example": {
      "en": "Example: A plate with roti, dal, cooked vegetables, salad and a glass of water is more balanced than snacks alone.",
      "pa": "مثال: روٹی، دال، پکی سبزی، سلاد تے اک گلاس پانی والا کھانا صرف اسنیکس نالوں بوہتا متوازن اے۔",
      "ur": "مثال: روٹی، دال، پکی ہوئی سبزی، سلاد اور ایک گلاس پانی پر مشتمل کھانا صرف اسنیکس کے مقابلے میں زیادہ متوازن ہے۔"
    },
    "check": {
      "en": "Which foods in the lesson provide protein?",
      "pa": "سبق وچ کیہڑیاں خوراکاں پروٹین دیندیاں نیں؟",
      "ur": "سبق میں کون سی غذائیں پروٹین فراہم کرتی ہیں؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Building a Balanced Plate with the example, then try again.",
      "ur": "مثال کے ساتھ Building a Balanced Plate دوبارہ پڑھیں۔",
      "pa": "مثال نال Building a Balanced Plate دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Building a Balanced Plate educational diagram",
      "description": "Age-appropriate educational visual for Building a Balanced Plate",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "civics-9-rights-and-responsibilities",
    "keys": [
      "rights and responsibilities",
      "civics"
    ],
    "className": "9",
    "subject": "Civics",
    "chapter": "Citizenship",
    "page": "Starter",
    "topic": "Rights and Responsibilities",
    "label": "Class 9 / Civics / Rights and Responsibilities",
    "en": "Citizens have rights such as education, safety and fair treatment under the law. They also have responsibilities, including obeying laws, respecting other people and caring for public property and places.",
    "ur": "شہریوں کو تعلیم، تحفظ اور قانون کے تحت منصفانہ سلوک جیسے حقوق حاصل ہوتے ہیں۔ ان کی ذمہ داریاں بھی ہوتی ہیں، جن میں قوانین کی پابندی، دوسروں کا احترام اور عوامی املاک و مقامات کی حفاظت شامل ہے۔",
    "pa": "شہریاں نوں تعلیم، رکھیا تے قانون ہیٹھ انصاف والے سلوک ورگے حق ملدے نیں۔ اوہناں دیاں ذمہ داریاں وی ہوندیاں نیں، جیہناں وچ قانون مننا، دوجیاں دی عزت کرنا تے سرکاری مال تے تھاواں دی سنبھال شامل اے۔",
    "example": {
      "en": "Example: A student has the right to use the school library and the responsibility to return its books undamaged.",
      "pa": "مثال: طالب علم نوں سکول دی لائبریری ورتن دا حق اے تے اوہدیاں کتاباں بنا نقصان کیتے موڑنا اوہدی ذمہ داری اے۔",
      "ur": "مثال: طالب علم کو اسکول کی لائبریری استعمال کرنے کا حق ہے اور اس کی کتابیں بغیر نقصان پہنچائے واپس کرنا اس کی ذمہ داری ہے۔"
    },
    "check": {
      "en": "Name one right and one responsibility of a citizen.",
      "pa": "شہری دا اک حق تے اک ذمہ داری دسو۔",
      "ur": "شہری کا ایک حق اور ایک ذمہ داری بتائیں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Rights and Responsibilities with the example, then try again.",
      "ur": "مثال کے ساتھ Rights and Responsibilities دوبارہ پڑھیں۔",
      "pa": "مثال نال Rights and Responsibilities دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Rights and Responsibilities educational diagram",
      "description": "Age-appropriate educational visual for Rights and Responsibilities",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "economics-class9-scarcity-choice",
    "keys": [
      "scarcity and choice",
      "economics"
    ],
    "className": "9",
    "subject": "Economics",
    "chapter": "Chapter 1: Introduction to Economics",
    "page": "Starter",
    "topic": "Scarcity and Choice",
    "label": "Class 9 / Economics / Scarcity and Choice",
    "en": "Economics studies how people use limited resources to meet their needs and wants. Because resources are scarce, every choice means giving up another possible use of time, money, or materials.",
    "ur": "معاشیات میں ہم سیکھتے ہیں کہ لوگ محدود وسائل سے اپنی ضروریات اور خواہشات کیسے پوری کرتے ہیں۔ وسائل کم ہونے کی وجہ سے ہر انتخاب کا مطلب ہے کہ وقت، رقم یا سامان کا کوئی دوسرا استعمال چھوڑنا پڑتا ہے۔",
    "pa": "معاشیات وچ اسیں سکھدے آں کہ لوک گھٹ وسائل نال اپنیاں لوڑاں تے چاہتاں کیویں پوریاں کردے نیں۔ وسائل گھٹ ہون کرکے ہر چون دا مطلب اے کہ ویلے، پیسے یا سامان دا کوئی ہور استعمال چھڈنا پیندا اے۔",
    "example": {
      "en": "If a student has one free hour, choosing to revise means giving up that hour for a game.",
      "pa": "جے طالب علم کول اک ویلھا گھنٹہ ہووے تے دہرائی چنن دا مطلب اے کہ اوہ گھنٹہ کھیڈ لئی نہیں بچے گا۔",
      "ur": "اگر طالب علم کے پاس ایک فارغ گھنٹہ ہو تو دہرائی کا انتخاب کرنے کا مطلب ہے کہ وہ گھنٹہ کھیل کے لیے نہیں بچے گا۔"
    },
    "check": {
      "en": "Why does scarcity force people to make choices?",
      "pa": "وسائل دی گھاٹ لوکاں نوں چون کرن تے کیوں مجبور کردی اے؟",
      "ur": "وسائل کی کمی لوگوں کو انتخاب کرنے پر کیوں مجبور کرتی ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Scarcity and Choice with the example, then try again.",
      "ur": "مثال کے ساتھ Scarcity and Choice دوبارہ پڑھیں۔",
      "pa": "مثال نال Scarcity and Choice دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Scarcity and Choice educational diagram",
      "description": "Age-appropriate educational visual for Scarcity and Choice",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "home-economics-class9-balanced-diet",
    "keys": [
      "a balanced diet at home",
      "essentials of home economics"
    ],
    "className": "9",
    "subject": "Essentials of Home Economics",
    "chapter": "Chapter 1: Food and Nutrition",
    "page": "Starter",
    "topic": "A Balanced Diet at Home",
    "label": "Class 9 / Essentials of Home Economics / A Balanced Diet at Home",
    "en": "A balanced diet includes foods from different groups in suitable amounts, such as grains, vegetables, fruit, protein, and dairy. Planning meals in this way helps the body get energy and nutrients for growth, study, and daily work.",
    "ur": "متوازن غذا میں مختلف گروہوں کی خوراک مناسب مقدار میں شامل ہوتی ہے، جیسے اناج، سبزیاں، پھل، پروٹین اور دودھ سے بنی اشیا۔ اس طرح کھانے کی منصوبہ بندی سے جسم کو بڑھوتری، پڑھائی اور روزمرہ کام کے لیے توانائی اور غذائی اجزا ملتے ہیں۔",
    "pa": "متوازن خوراک وچ وکھ وکھ گروپاں دی خوراک ٹھیک مقدار وچ ہوندی اے، جیویں اناج، سبزیاں، پھل، پروٹین تے ددھ توں بنیاں چیزاں۔ اینج کھانے دی منصوبہ بندی نال جسم نوں ودھن، پڑھائی تے روز دے کم لئی توانائی تے غذائی جز ملدے نیں۔",
    "example": {
      "en": "A plate with roti, lentils, cooked vegetables, and a glass of milk contains several food groups together.",
      "pa": "روٹی، دال، پکی سبزی تے اک گلاس ددھ والی پلیٹ وچ کئی غذائی گروپ اکٹھے ہوندے نیں۔",
      "ur": "روٹی، دال، پکی ہوئی سبزی اور ایک گلاس دودھ والی پلیٹ میں کئی غذائی گروہ ایک ساتھ موجود ہوتے ہیں۔"
    },
    "check": {
      "en": "What makes a meal balanced instead of depending on only one food group?",
      "pa": "کھانا صرف اک غذائی گروپ تے ٹکن دی بجائے متوازن کیویں بندا اے؟",
      "ur": "کھانا صرف ایک غذائی گروہ پر منحصر ہونے کے بجائے متوازن کیسے بنتا ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise A Balanced Diet at Home with the example, then try again.",
      "ur": "مثال کے ساتھ A Balanced Diet at Home دوبارہ پڑھیں۔",
      "pa": "مثال نال A Balanced Diet at Home دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "A Balanced Diet at Home educational diagram",
      "description": "Age-appropriate educational visual for A Balanced Diet at Home",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "pakistan-studies-class9-land-people",
    "keys": [
      "location and physical features",
      "history & geography of pakistan"
    ],
    "className": "9",
    "subject": "History & Geography of Pakistan",
    "chapter": "Indus Land and Its People",
    "page": "Starter",
    "topic": "Indus River System and Regions",
    "label": "Class 9 / History & Geography of Pakistan / Indus River System and Regions",
    "en": "The Indus River and its tributaries flow through Pakistan from the northern mountains to the Arabian Sea. Their plains support farming and cities, while the western plateaus and south-eastern desert have drier land and different ways of life.",
    "ur": "دریائے سندھ اور اس کے معاون دریا شمالی پہاڑوں سے بحیرۂ عرب تک پاکستان میں بہتے ہیں۔ ان کے میدان کاشتکاری اور شہروں کی مدد کرتے ہیں، جبکہ مغربی سطح مرتفع اور جنوب مشرقی صحرا خشک ہیں اور وہاں زندگی کا انداز مختلف ہے۔",
    "pa": "دریائے سندھ تے اوہدے معاون دریا اتری پہاڑاں توں بحیرہ عرب تک پاکستان وچ وگدے نیں۔ اوہناں دے میدان کھیتی باڑی تے شہراں دی مدد کردے نیں، جد کہ لہندی سطح مرتفع تے دکھن چڑھدا تھل خشک نیں تے اوتھے زندگی دا ڈھنگ وکھرا اے۔",
    "example": {
      "en": "Example: Lahore and Multan lie near rivers of the Indus system, while much of Tharparkar is desert.",
      "ur": "مثال: لاہور اور ملتان دریائے سندھ کے نظام کے دریاؤں کے قریب ہیں، جبکہ تھرپارکر کا بڑا حصہ صحرا ہے۔",
      "pa": "مثال: لہور تے ملتان دریائے سندھ دے نظام دے دریاواں دے نیڑے نیں، جد کہ تھرپارکر دا وڈا حصہ تھل اے۔"
    },
    "check": {
      "en": "How does the Indus River system help farming and cities?",
      "ur": "دریائے سندھ کا نظام کاشتکاری اور شہروں کی مدد کیسے کرتا ہے؟",
      "pa": "دریائے سندھ دا نظام کھیتی باڑی تے شہراں دی مدد کیویں کردا اے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Location and Physical Features with the example, then try again.",
      "ur": "مثال کے ساتھ Location and Physical Features دوبارہ پڑھیں۔",
      "pa": "مثال نال Location and Physical Features دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Location and Physical Features educational diagram",
      "description": "Age-appropriate educational visual for Location and Physical Features",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "islamic-education-class11-honesty-character",
    "keys": [
      "honesty in daily life",
      "islamic education"
    ],
    "className": "11",
    "subject": "Islamic Education",
    "chapter": "Chapter 1: Faith and Character",
    "page": "Starter",
    "topic": "Honesty in Daily Life",
    "label": "Class 11 / Islamic Education / Honesty in Daily Life",
    "en": "Islamic teachings link faith with good character, including truthfulness, keeping promises, and dealing fairly with others. Practising honesty in speech, study, and work builds trust and helps a person act responsibly in society.",
    "ur": "اسلامی تعلیمات ایمان کو اچھے اخلاق سے جوڑتی ہیں، جن میں سچ بولنا، وعدہ پورا کرنا اور دوسروں کے ساتھ انصاف سے پیش آنا شامل ہے۔ گفتگو، پڑھائی اور کام میں دیانت داری سے اعتماد پیدا ہوتا ہے اور انسان معاشرے میں ذمہ داری سے عمل کرتا ہے۔",
    "pa": "اسلامی تعلیمات ایمان نوں چنگے اخلاق نال جوڑدیاں نیں، جیہناں وچ سچ بولنا، وعدہ پورا کرنا تے دوجیاں نال انصاف نال پیش آنا شامل اے۔ گل بات، پڑھائی تے کم وچ دیانت داری نال بھروسا بندا اے تے بندہ سماج وچ ذمہ داری نال عمل کردا اے۔",
    "example": {
      "en": "Returning extra change to a shopkeeper, even when nobody noticed, is an act of honesty.",
      "pa": "دوکاندار نوں ودھ پیسے موڑ دینا، بھاویں کسے نے دھیان نہ دتا ہووے، دیانت داری دا کم اے۔",
      "ur": "دکاندار کو اضافی رقم واپس کرنا، چاہے کسی نے توجہ نہ دی ہو، دیانت داری کا عمل ہے۔"
    },
    "check": {
      "en": "How does honesty in daily actions strengthen trust between people?",
      "pa": "روز دے کماں وچ دیانت داری لوکاں دے وچکار بھروسے نوں کیویں پکا کردی اے؟",
      "ur": "روزمرہ اعمال میں دیانت داری لوگوں کے درمیان اعتماد کو کیسے مضبوط کرتی ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Honesty in Daily Life with the example, then try again.",
      "ur": "مثال کے ساتھ Honesty in Daily Life دوبارہ پڑھیں۔",
      "pa": "مثال نال Honesty in Daily Life دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Honesty in Daily Life educational diagram",
      "description": "Age-appropriate educational visual for Honesty in Daily Life",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "statistics-class11-data-types",
    "keys": [
      "types of data",
      "statistics"
    ],
    "className": "11",
    "subject": "Statistics",
    "chapter": "Chapter 1: Introduction to Statistics",
    "page": "Starter",
    "topic": "Types of Data",
    "label": "Class 11 / Statistics / Types of Data",
    "en": "Statistics is the study of collecting, organising, analysing, and interpreting data to answer questions. Data may be qualitative, such as favourite colour, or quantitative, such as height measured in centimetres.",
    "ur": "شماریات ڈیٹا جمع کرنے، ترتیب دینے، تجزیہ کرنے اور اس سے نتیجہ اخذ کرنے کا علم ہے تاکہ سوالات کے جواب مل سکیں۔ ڈیٹا کیفی ہو سکتا ہے، جیسے پسندیدہ رنگ، یا مقداری ہو سکتا ہے، جیسے سینٹی میٹر میں ناپا گیا قد۔",
    "pa": "شماریات ڈیٹا اکٹھا کرن، ترتیب دین، تجزیہ کرن تے اوہدے توں نتیجہ کڈھن دا علم اے تاں جے سوالاں دے جواب مل سکن۔ ڈیٹا کیفی ہو سکدا اے، جیویں پسندیدہ رنگ، یا مقداری ہو سکدا اے، جیویں سینٹی میٹر وچ ناپیا قد۔",
    "example": {
      "en": "Recording each student's mode of transport is qualitative data, while recording travel time in minutes is quantitative data.",
      "pa": "ہر طالب علم دا سفر دا ذریعہ لکھنا کیفی ڈیٹا اے، جد کہ سفر دا ویلہ منٹاں وچ لکھنا مقداری ڈیٹا اے۔",
      "ur": "ہر طالب علم کے ذریعہ سفر کو لکھنا کیفی ڈیٹا ہے، جبکہ سفر کا وقت منٹوں میں لکھنا مقداری ڈیٹا ہے۔"
    },
    "check": {
      "en": "Is the number of books a student owns qualitative or quantitative data, and why?",
      "pa": "طالب علم کول موجود کتاباں دی گنتی کیفی ڈیٹا اے یا مقداری، تے کیوں؟",
      "ur": "طالب علم کے پاس موجود کتابوں کی تعداد کیفی ڈیٹا ہے یا مقداری، اور کیوں؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Types of Data with the example, then try again.",
      "ur": "مثال کے ساتھ Types of Data دوبارہ پڑھیں۔",
      "pa": "مثال نال Types of Data دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Types of Data educational diagram",
      "description": "Age-appropriate educational visual for Types of Data",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "accounting-class11-accounting-equation",
    "keys": [
      "the accounting equation",
      "accounting"
    ],
    "className": "11",
    "subject": "Accounting",
    "chapter": "Chapter 1: Introduction to Accounting",
    "page": "Starter",
    "topic": "The Accounting Equation",
    "label": "Class 11 / Accounting / The Accounting Equation",
    "en": "Accounting records and summarises a business's financial transactions in an organised way. The basic accounting equation is Assets = Liabilities + Owner's Equity, showing what a business owns and how it was financed.",
    "ur": "اکاؤنٹنگ کسی کاروبار کے مالی معاملات کو منظم انداز میں درج اور خلاصہ کرتی ہے۔ بنیادی اکاؤنٹنگ مساوات یہ ہے: اثاثے = واجبات + مالک کا سرمایہ، جو بتاتی ہے کہ کاروبار کے پاس کیا ہے اور اس کی مالی فراہمی کیسے ہوئی۔",
    "pa": "اکاؤنٹنگ کسے کاروبار دے مالی معاملیاں نوں منظم ڈھنگ نال درج تے خلاصہ کردی اے۔ بنیادی اکاؤنٹنگ مساوات ایہ اے: اثاثے = واجبات + مالک دا سرمایہ، جیہڑی دسدی اے کہ کاروبار کول کی اے تے اوہدی مالی فراہمی کیویں ہوئی۔",
    "example": {
      "en": "If a small shop has assets of Rs 100,000 and liabilities of Rs 40,000, the owner's equity is Rs 60,000.",
      "pa": "جے اک نکّی دوکان دے اثاثے 100,000 روپے تے واجبات 40,000 روپے ہون تے مالک دا سرمایہ 60,000 روپے ہووے گا۔",
      "ur": "اگر ایک چھوٹی دکان کے اثاثے 100,000 روپے اور واجبات 40,000 روپے ہوں تو مالک کا سرمایہ 60,000 روپے ہوگا۔"
    },
    "check": {
      "en": "Using Assets = Liabilities + Owner's Equity, find equity when assets are Rs 80,000 and liabilities are Rs 30,000.",
      "pa": "اثاثے = واجبات + مالک دا سرمایہ ورت کے سرمایہ معلوم کرو جد اثاثے 80,000 روپے تے واجبات 30,000 روپے ہون۔",
      "ur": "اثاثے = واجبات + مالک کا سرمایہ استعمال کرتے ہوئے سرمایہ معلوم کریں جب اثاثے 80,000 روپے اور واجبات 30,000 روپے ہوں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise The Accounting Equation with the example, then try again.",
      "ur": "مثال کے ساتھ The Accounting Equation دوبارہ پڑھیں۔",
      "pa": "مثال نال The Accounting Equation دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "The Accounting Equation educational diagram",
      "description": "Age-appropriate educational visual for The Accounting Equation",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "commerce-class11-trade-types",
    "keys": [
      "trade and its types",
      "commerce"
    ],
    "className": "11",
    "subject": "Commerce",
    "chapter": "Chapter 1: Introduction to Commerce",
    "page": "Starter",
    "topic": "Trade and Its Types",
    "label": "Class 11 / Commerce / Trade and Its Types",
    "en": "Commerce covers the activities that help goods and services move from producers to consumers, including trade, transport, banking, and insurance. Trade itself is home trade within a country or foreign trade between countries, through imports and exports.",
    "ur": "کامرس ان سرگرمیوں پر مشتمل ہے جو اشیا اور خدمات کو پیدا کرنے والوں سے صارفین تک پہنچانے میں مدد دیتی ہیں، جن میں تجارت، نقل و حمل، بینکاری اور بیمہ شامل ہیں۔ تجارت خود ملکی تجارت ہوتی ہے جو ملک کے اندر ہو، یا غیر ملکی تجارت جو درآمدات اور برآمدات کے ذریعے ملکوں کے درمیان ہو۔",
    "pa": "کامرس اوہناں سرگرمیاں اتے مشتمل اے جیہڑیاں چیزاں تے خدمات نوں پیدا کرن والیاں توں صارفاں تک اپڑان وچ مدد دیندیاں نیں، جیہناں وچ تجارت، نقل و حمل، بینکاری تے بیمہ شامل نیں۔ تجارت آپ ملکی تجارت ہوندی اے جیہڑی ملک دے اندر ہووے، یا غیر ملکی تجارت جیہڑی درآمدات تے برآمدات راہیں ملکاں دے وچکار ہووے۔",
    "example": {
      "en": "Selling cloth from Faisalabad in Lahore is home trade, while exporting textiles to another country is foreign trade.",
      "pa": "فیصل آباد دا کپڑا لہور وچ ویچنا ملکی تجارت اے، جد کہ ٹیکسٹائل کسے ہور ملک نوں برآمد کرنا غیر ملکی تجارت اے۔",
      "ur": "فیصل آباد کا کپڑا لاہور میں فروخت کرنا ملکی تجارت ہے، جبکہ ٹیکسٹائل کسی دوسرے ملک کو برآمد کرنا غیر ملکی تجارت ہے۔"
    },
    "check": {
      "en": "What is the difference between home trade and foreign trade?",
      "pa": "ملکی تجارت تے غیر ملکی تجارت وچ کی فرق اے؟",
      "ur": "ملکی تجارت اور غیر ملکی تجارت میں کیا فرق ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Trade and Its Types with the example, then try again.",
      "ur": "مثال کے ساتھ Trade and Its Types دوبارہ پڑھیں۔",
      "pa": "مثال نال Trade and Its Types دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Trade and Its Types educational diagram",
      "description": "Age-appropriate educational visual for Trade and Its Types",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "business-maths-class11-percentage",
    "keys": [
      "calculating a percentage",
      "business maths"
    ],
    "className": "11",
    "subject": "Business Maths",
    "chapter": "Chapter 1: Percentages in Business",
    "page": "Starter",
    "topic": "Calculating a Percentage",
    "label": "Class 11 / Business Maths / Calculating a Percentage",
    "en": "A percentage expresses a part out of one hundred, so 25% means 25 out of every 100. To find a percentage of a quantity, multiply the quantity by the percentage and divide by 100.",
    "ur": "فیصد کسی حصے کو سو میں سے ظاہر کرتا ہے، اس لیے 25 فیصد کا مطلب ہے ہر 100 میں سے 25۔ کسی مقدار کا فیصد معلوم کرنے کے لیے مقدار کو فیصد سے ضرب دیں اور 100 پر تقسیم کریں۔",
    "pa": "فیصد کسے حصے نوں سو وچوں ظاہر کردا اے، ایس لئی 25 فیصد دا مطلب اے ہر 100 وچوں 25۔ کسے مقدار دا فیصد معلوم کرن لئی مقدار نوں فیصد نال ضرب دیو تے 100 اتے تقسیم کرو۔",
    "example": {
      "en": "20% of Rs 500 is 500 × 20 ÷ 100 = Rs 100.",
      "pa": "500 روپے دا 20 فیصد = 500 × 20 ÷ 100 = 100 روپے اے۔",
      "ur": "500 روپے کا 20 فیصد = 500 × 20 ÷ 100 = 100 روپے ہے۔"
    },
    "check": {
      "en": "Calculate 10% of 250 and show your working.",
      "pa": "250 دا 10 فیصد معلوم کرو تے اپنا طریقہ وکھاؤ۔",
      "ur": "250 کا 10 فیصد معلوم کریں اور اپنا طریقہ دکھائیں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Calculating a Percentage with the example, then try again.",
      "ur": "مثال کے ساتھ Calculating a Percentage دوبارہ پڑھیں۔",
      "pa": "مثال نال Calculating a Percentage دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Calculating a Percentage educational diagram",
      "description": "Age-appropriate educational visual for Calculating a Percentage",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "commercial-geography-class11-location-factors",
    "keys": [
      "factors affecting business location",
      "commercial geography"
    ],
    "className": "11",
    "subject": "Commercial Geography",
    "chapter": "Chapter 1: Geography and Economic Activity",
    "page": "Starter",
    "topic": "Factors Affecting Business Location",
    "label": "Class 11 / Commercial Geography / Factors Affecting Business Location",
    "en": "Commercial geography studies how place affects farming, industry, trade, and transport. A factory's location may depend on raw materials, labour, power, water, markets, and transport links.",
    "ur": "تجارتی جغرافیہ مطالعہ کرتا ہے کہ جگہ زراعت، صنعت، تجارت اور نقل و حمل کو کیسے متاثر کرتی ہے۔ کسی کارخانے کا مقام خام مال، مزدوروں، بجلی، پانی، منڈیوں اور نقل و حمل کے رابطوں پر منحصر ہو سکتا ہے۔",
    "pa": "تجارتی جغرافیہ مطالعہ کردا اے کہ تھاں زراعت، صنعت، تجارت تے نقل و حمل نوں کیویں متاثر کردی اے۔ کسے کارخانے دا مقام خام مال، مزدوراں، بجلی، پانی، منڈیاں تے نقل و حمل دے رابطیاں اتے منحصر ہو سکدا اے۔",
    "example": {
      "en": "A sugar mill is often built near sugarcane fields so the heavy raw material travels a shorter distance.",
      "pa": "کھنڈ دی مل اکثر گنے دے کھیتاں دے نیڑے بنائی جاندی اے تاں جے بھارا خام مال گھٹ فاصلہ طے کرے۔",
      "ur": "چینی کی مل اکثر گنے کے کھیتوں کے قریب بنائی جاتی ہے تاکہ بھاری خام مال کم فاصلہ طے کرے۔"
    },
    "check": {
      "en": "Give two reasons why transport links matter when choosing a factory site.",
      "pa": "کارخانے دی تھاں چنن ویلے نقل و حمل دے رابطے اہم ہون دیاں دو وجہاں لکھو۔",
      "ur": "کارخانے کی جگہ منتخب کرتے وقت نقل و حمل کے رابطے اہم ہونے کی دو وجوہات لکھیں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Factors Affecting Business Location with the example, then try again.",
      "ur": "مثال کے ساتھ Factors Affecting Business Location دوبارہ پڑھیں۔",
      "pa": "مثال نال Factors Affecting Business Location دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Factors Affecting Business Location educational diagram",
      "description": "Age-appropriate educational visual for Factors Affecting Business Location",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "computer-studies-class11-hardware-software",
    "keys": [
      "hardware and software",
      "computer studies"
    ],
    "className": "11",
    "subject": "Computer Studies",
    "chapter": "Chapter 1: Introduction to Computers",
    "page": "Starter",
    "topic": "Hardware and Software",
    "label": "Class 11 / Computer Studies / Hardware and Software",
    "en": "A computer system consists of hardware, the physical parts you can touch, and software, the programs that give instructions. Input devices send data in, the processor processes it, memory and storage hold it, and output devices present the result.",
    "ur": "کمپیوٹر نظام ہارڈ ویئر پر مشتمل ہوتا ہے، یعنی وہ جسمانی حصے جنہیں آپ چھو سکتے ہیں، اور سافٹ ویئر پر، یعنی وہ پروگرام جو ہدایات دیتے ہیں۔ ان پٹ آلات ڈیٹا اندر بھیجتے ہیں، پروسیسر اس پر عمل کرتا ہے، میموری اور اسٹوریج اسے محفوظ رکھتے ہیں اور آؤٹ پٹ آلات نتیجہ پیش کرتے ہیں۔",
    "pa": "کمپیوٹر نظام ہارڈ ویئر اتے مشتمل ہوندا اے، یعنی اوہ جسمانی حصے جیہناں نوں تسیں چھو سکدے او، تے سافٹ ویئر اتے، یعنی اوہ پروگرام جیہڑے ہدایتاں دیندے نیں۔ ان پٹ آلے ڈیٹا اندر گھلدے نیں، پروسیسر اوہدے اتے عمل کردا اے، میموری تے اسٹوریج اوہنوں محفوظ رکھدے نیں تے آؤٹ پٹ آلے نتیجہ پیش کردے نیں۔",
    "example": {
      "en": "A keyboard and monitor are hardware, while a word-processing program is software.",
      "pa": "کی بورڈ تے مانیٹر ہارڈ ویئر نیں، جد کہ ورڈ پروسیسنگ پروگرام سافٹ ویئر اے۔",
      "ur": "کی بورڈ اور مانیٹر ہارڈ ویئر ہیں، جبکہ ورڈ پروسیسنگ پروگرام سافٹ ویئر ہے۔"
    },
    "check": {
      "en": "Classify a mouse, an operating system, and a printer as hardware or software.",
      "pa": "ماؤس، آپریٹنگ سسٹم تے پرنٹر نوں ہارڈ ویئر یا سافٹ ویئر وچ ونڈو۔",
      "ur": "ماؤس، آپریٹنگ سسٹم اور پرنٹر کو ہارڈ ویئر یا سافٹ ویئر میں تقسیم کریں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Hardware and Software with the example, then try again.",
      "ur": "مثال کے ساتھ Hardware and Software دوبارہ پڑھیں۔",
      "pa": "مثال نال Hardware and Software دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Hardware and Software educational diagram",
      "description": "Age-appropriate educational visual for Hardware and Software",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-french-greetings-introduction",
    "keys": [
      "greeting and introducing yourself",
      "french"
    ],
    "className": "11",
    "subject": "French",
    "chapter": "Greetings",
    "page": "Starter",
    "topic": "Greeting and introducing yourself",
    "label": "Class 11 / French / Greeting and introducing yourself",
    "en": "In French, a polite greeting opens a conversation with respect. Saying 'Bonjour, je m'appelle Ali' means 'Hello, my name is Ali' and helps you introduce yourself clearly.",
    "ur": "فرانسیسی زبان میں شائستہ سلام گفتگو کا احترام سے آغاز کرتا ہے۔ 'Bonjour, je m'appelle Ali' کہنے کا مطلب ہے 'سلام، میرا نام علی ہے' اور اس سے آپ اپنا تعارف واضح طور پر کرا سکتے ہیں۔",
    "pa": "فرانسیسی بولی وچ چنگا سلام گل بات نوں عزت نال شروع کردا اے۔ 'Bonjour, je m'appelle Ali' آکھن دا مطلب اے 'سلام، میرا ناں علی اے' تے ایدے نال تسی اپنا تعارف صاف دس سکدے او۔",
    "example": {
      "en": "Example: 'Bonjour, je m'appelle Sara. Je suis étudiante' means 'Hello, my name is Sara. I am a student.'",
      "pa": "مثال: 'Bonjour, je m'appelle Sara. Je suis étudiante' دا مطلب اے 'سلام، میرا ناں سارہ اے۔ میں طالبہ آں۔'",
      "ur": "مثال: 'Bonjour, je m'appelle Sara. Je suis étudiante' کا مطلب ہے 'سلام، میرا نام سارہ ہے۔ میں طالبہ ہوں۔'"
    },
    "check": {
      "en": "How do you say 'Hello, my name is Ahmed' in French?",
      "pa": "فرانسیسی وچ 'سلام، میرا ناں احمد اے' کیویں آکھو گے؟",
      "ur": "فرانسیسی میں 'سلام، میرا نام احمد ہے' کیسے کہیں گے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Greeting and introducing yourself with the example, then try again.",
      "ur": "مثال کے ساتھ Greeting and introducing yourself دوبارہ پڑھیں۔",
      "pa": "مثال نال Greeting and introducing yourself دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Greeting and introducing yourself educational diagram",
      "description": "Age-appropriate educational visual for Greeting and introducing yourself",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-english-elective-theme",
    "keys": [
      "theme and plot in a story",
      "english elective"
    ],
    "className": "11",
    "subject": "English Elective",
    "chapter": "Literary Ideas",
    "page": "Starter",
    "topic": "Theme and plot in a story",
    "label": "Class 11 / English Elective / Theme and plot in a story",
    "en": "A theme is the central idea about life that a literary work explores through its characters and events. It is different from the plot, because the plot tells what happens while the theme explains what those happenings mean.",
    "ur": "موضوع کسی ادبی تخلیق کا وہ مرکزی خیال ہوتا ہے جو کرداروں اور واقعات کے ذریعے زندگی کے بارے میں پیش کیا جاتا ہے۔ یہ پلاٹ سے مختلف ہے، کیونکہ پلاٹ بتاتا ہے کہ کیا ہوا جبکہ موضوع سمجھاتا ہے کہ ان واقعات کا مطلب کیا ہے۔",
    "pa": "موضوع کسے ادبی لکھت دا اوہ وڈا خیال ہوندا اے جیہڑا کرداراں تے واقعیاں راہیں زندگی بارے دسیا جاندا اے۔ ایہ پلاٹ توں وکھرا اے، کیوں جے پلاٹ دسدا اے کہ کی ہویا تے موضوع سمجھاندا اے کہ اوہناں واقعیاں دا مطلب کی اے۔",
    "example": {
      "en": "Example: in an original story, a girl shares her lunch with a new classmate and later receives help from her; the plot is the sharing, while the theme is that kindness returns.",
      "pa": "مثال: اک اصل کہانی وچ کڑی نویں جماعتی نال روٹی ونڈدی اے تے مگروں اوہدے کولوں مدد لیندی اے؛ روٹی ونڈنا پلاٹ اے تے مہربانی دا مڑنا موضوع اے۔",
      "ur": "مثال: ایک اصل کہانی میں لڑکی نئی ہم جماعت کے ساتھ کھانا بانٹتی ہے اور بعد میں اس سے مدد پاتی ہے؛ کھانا بانٹنا پلاٹ ہے جبکہ مہربانی کا لوٹنا موضوع ہے۔"
    },
    "check": {
      "en": "What is the difference between a theme and a plot?",
      "pa": "موضوع تے پلاٹ وچ کی فرق اے؟",
      "ur": "موضوع اور پلاٹ میں کیا فرق ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Theme and plot in a story with the example, then try again.",
      "ur": "مثال کے ساتھ Theme and plot in a story دوبارہ پڑھیں۔",
      "pa": "مثال نال Theme and plot in a story دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Theme and plot in a story educational diagram",
      "description": "Age-appropriate educational visual for Theme and plot in a story",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-urdu-elective-nazm-ghazal",
    "keys": [
      "difference between nazm and ghazal",
      "urdu elective"
    ],
    "className": "11",
    "subject": "Urdu Elective",
    "chapter": "Poetic Forms",
    "page": "Starter",
    "topic": "Difference between nazm and ghazal",
    "label": "Class 11 / Urdu Elective / Difference between nazm and ghazal",
    "en": "A nazm usually develops one connected subject from beginning to end, so its verses follow a single line of thought. A ghazal is made of separate couplets that share a rhyme pattern, yet each couplet can carry its own complete feeling.",
    "ur": "نظم عام طور پر آغاز سے اختتام تک ایک مربوط موضوع کو آگے بڑھاتی ہے، اس لیے اس کے اشعار ایک ہی خیال کی لڑی میں ہوتے ہیں۔ غزل الگ الگ اشعار سے بنتی ہے جن کا قافیہ مشترک ہوتا ہے، مگر ہر شعر اپنا مکمل احساس رکھ سکتا ہے۔",
    "pa": "نظم عام طور تے شروع توں اخیر تیکر اک جڑے ہوئے موضوع نوں اگے ودھاندی اے، اس لئی اوہدے شعر اکو خیال دی لڑی وچ ہوندے نیں۔ غزل وکھ وکھ شعروں نال بندی اے جیہناں دا قافیہ سانجھا ہوندا اے، پر ہر شعر اپنا پورا احساس رکھ سکدا اے۔",
    "example": {
      "en": "Example: a poem that describes rain from the first cloud to the wet streets is following one subject like a nazm, while separate couplets on love, loss and hope belong to the ghazal pattern.",
      "pa": "مثال: جیہڑی نظم پہلے بدل توں گلیاں گلیاں تیکر مینہ بیان کرے اوہ اک موضوع نوں پھڑ کے ٹردی اے، جد کہ محبت، وچھوڑے تے آس بارے وکھ وکھ شعر غزل دے ڈھنگ وچ آندے نیں۔",
      "ur": "مثال: جو نظم پہلے بادل سے گیلی گلیوں تک بارش بیان کرے وہ ایک موضوع کی پیروی کرتی ہے، جبکہ محبت، جدائی اور امید پر الگ الگ اشعار غزل کے انداز میں آتے ہیں۔"
    },
    "check": {
      "en": "In which form can each couplet carry a separate complete feeling?",
      "pa": "کیہڑی صنف وچ ہر شعر وکھرا پورا احساس رکھ سکدا اے؟",
      "ur": "کس صنف میں ہر شعر الگ مکمل احساس رکھ سکتا ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Difference between nazm and ghazal with the example, then try again.",
      "ur": "مثال کے ساتھ Difference between nazm and ghazal دوبارہ پڑھیں۔",
      "pa": "مثال نال Difference between nazm and ghazal دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Difference between nazm and ghazal educational diagram",
      "description": "Age-appropriate educational visual for Difference between nazm and ghazal",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-fine-arts-line-colour",
    "keys": [
      "line and colour in a picture",
      "fine arts"
    ],
    "className": "11",
    "subject": "Fine Arts",
    "chapter": "Elements of Art",
    "page": "Starter",
    "topic": "Line and colour in a picture",
    "label": "Class 11 / Fine Arts / Line and colour in a picture",
    "en": "Line and colour are basic elements that an artist uses to build a picture. A strong line can guide the eye, while warm and cool colours can create feelings of energy or calm.",
    "ur": "لکیر اور رنگ وہ بنیادی عناصر ہیں جن سے فن کار تصویر بناتا ہے۔ مضبوط لکیر نظر کی رہنمائی کر سکتی ہے، جبکہ گرم اور ٹھنڈے رنگ توانائی یا سکون کا احساس پیدا کر سکتے ہیں۔",
    "pa": "لکیر تے رنگ اوہ مڈھلے عنصر نیں جیہناں نال فن کار تصویر بناندا اے۔ تکڑی لکیر نظر نوں راہ وکھا سکدی اے، جد کہ گرم تے ٹھنڈے رنگ جوش یا سکون دا احساس پیدا کر سکدے نیں۔",
    "example": {
      "en": "Example: in a painting of a courtyard, diagonal lines lead the eye to a door, orange walls feel warm, and blue shadows feel cool.",
      "pa": "مثال: ویہڑے دی تصویر وچ ٹیڈھیاں لکیراں نظر نوں بوہے تیکر لے جاندیاں نیں، نارنجی کندھاں گرم لگدیاں نیں تے نیلے پرچھاویں ٹھنڈے محسوس ہوندے نیں۔",
      "ur": "مثال: صحن کی تصویر میں ترچھی لکیریں نظر کو دروازے تک لے جاتی ہیں، نارنجی دیواریں گرم لگتی ہیں اور نیلے سائے ٹھنڈے محسوس ہوتے ہیں۔"
    },
    "check": {
      "en": "How can warm and cool colours change the feeling of a picture?",
      "pa": "گرم تے ٹھنڈے رنگ تصویر دے احساس نوں کیویں بدل سکدے نیں؟",
      "ur": "گرم اور ٹھنڈے رنگ تصویر کے احساس کو کیسے بدل سکتے ہیں؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Line and colour in a picture with the example, then try again.",
      "ur": "مثال کے ساتھ Line and colour in a picture دوبارہ پڑھیں۔",
      "pa": "مثال نال Line and colour in a picture دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Line and colour in a picture educational diagram",
      "description": "Age-appropriate educational visual for Line and colour in a picture",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-philosophy-argument",
    "keys": [
      "premises and conclusion in an argument",
      "philosophy"
    ],
    "className": "11",
    "subject": "Philosophy",
    "chapter": "Reasoning",
    "page": "Starter",
    "topic": "Premises and conclusion in an argument",
    "label": "Class 11 / Philosophy / Premises and conclusion in an argument",
    "en": "In philosophy, an argument is a set of reasons given to support a conclusion. The reasons are called premises, and a good argument makes the link between its premises and conclusion clear.",
    "ur": "فلسفے میں دلیل ان وجوہات کا مجموعہ ہے جو کسی نتیجے کی حمایت کے لیے دی جاتی ہیں۔ ان وجوہات کو مقدمات کہتے ہیں، اور اچھی دلیل مقدمات اور نتیجے کا تعلق واضح کرتی ہے۔",
    "pa": "فلسفے وچ دلیل اوہناں وجہاں دا اکٹھ اے جیہڑیاں کسے نتیجے دی حمایت لئی دتیاں جاندیاں نیں۔ اوہناں وجہاں نوں مقدمے آکھدے نیں، تے چنگی دلیل مقدمے تے نتیجے دا جوڑ صاف وکھاندی اے۔",
    "example": {
      "en": "Example: all mammals breathe air and a whale is a mammal, so the conclusion is that a whale breathes air.",
      "pa": "مثال: سارے ممالیے ہوا وچ ساہ لیندے نیں تے وہیل ممالیہ اے، اس لئی نتیجہ ایہ اے کہ وہیل ہوا وچ ساہ لیندی اے۔",
      "ur": "مثال: تمام ممالیہ ہوا میں سانس لیتے ہیں اور وہیل ممالیہ ہے، اس لیے نتیجہ یہ ہے کہ وہیل ہوا میں سانس لیتی ہے۔"
    },
    "check": {
      "en": "In the whale example, which sentence is the conclusion?",
      "pa": "وہیل والی مثال وچ کیہڑا جملہ نتیجہ اے؟",
      "ur": "وہیل والی مثال میں کون سا جملہ نتیجہ ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Premises and conclusion in an argument with the example, then try again.",
      "ur": "مثال کے ساتھ Premises and conclusion in an argument دوبارہ پڑھیں۔",
      "pa": "مثال نال Premises and conclusion in an argument دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Premises and conclusion in an argument educational diagram",
      "description": "Age-appropriate educational visual for Premises and conclusion in an argument",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-psychology-sensation-perception",
    "keys": [
      "sensation and perception",
      "psychology"
    ],
    "className": "11",
    "subject": "Psychology",
    "chapter": "Sensing and Perceiving",
    "page": "Starter",
    "topic": "Sensation and perception",
    "label": "Class 11 / Psychology / Sensation and perception",
    "en": "Sensation is the process by which our senses receive information such as light, sound and touch. Perception is how the brain organises and interprets that information so we recognise objects and situations.",
    "ur": "احساس وہ عمل ہے جس سے ہماری حسیں روشنی، آواز اور لمس جیسی معلومات حاصل کرتی ہیں۔ ادراک وہ طریقہ ہے جس سے دماغ اس معلومات کو ترتیب دے کر سمجھتا ہے تاکہ ہم چیزوں اور حالات کو پہچان سکیں۔",
    "pa": "احساس اوہ عمل اے جس نال ساڈیاں حساں روشنی، آواز تے چھوہ ورگی معلومات لیندیاں نیں۔ ادراک اوہ ڈھنگ اے جس نال دماغ اوس معلومات نوں ترتیب دے کے سمجھدا اے تاں جے اسی چیزاں تے حالتاں نوں پچھان سکئے۔",
    "example": {
      "en": "Example: your ears receive the sound of a bell as sensation, and your brain recognises it as the school bell through perception.",
      "pa": "مثال: تہاڈے کن گھنٹی دی آواز نوں احساس وچ لیندے نیں، تے دماغ ادراک راہیں اوہنوں اسکول دی گھنٹی سمجھدا اے۔",
      "ur": "مثال: آپ کے کان گھنٹی کی آواز کو احساس کے طور پر حاصل کرتے ہیں، اور دماغ ادراک کے ذریعے اسے اسکول کی گھنٹی سمجھتا ہے۔"
    },
    "check": {
      "en": "What does perception add to sensation?",
      "pa": "ادراک احساس وچ کی وادھا کردا اے؟",
      "ur": "ادراک احساس میں کیا اضافہ کرتا ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Sensation and perception with the example, then try again.",
      "ur": "مثال کے ساتھ Sensation and perception دوبارہ پڑھیں۔",
      "pa": "مثال نال Sensation and perception دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Sensation and perception educational diagram",
      "description": "Age-appropriate educational visual for Sensation and perception",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-education-learning-objectives",
    "keys": [
      "writing a learning objective",
      "education"
    ],
    "className": "11",
    "subject": "Education",
    "chapter": "Teaching and Learning",
    "page": "Starter",
    "topic": "Writing a learning objective",
    "label": "Class 11 / Education / Writing a learning objective",
    "en": "A learning objective states clearly what a student should be able to do after a lesson. A good objective is observable, so a teacher can check learning through a task, question or demonstration.",
    "ur": "سیکھنے کا مقصد واضح طور پر بتاتا ہے کہ سبق کے بعد طالب علم کیا کرنے کے قابل ہونا چاہیے۔ اچھا مقصد قابلِ مشاہدہ ہوتا ہے، اس لیے استاد کام، سوال یا عملی مظاہرے سے سیکھنے کی جانچ کر سکتا ہے۔",
    "pa": "سکھن دا مقصد صاف دسدا اے کہ سبق مگروں طالب علم کی کرن جوگا ہونا چاہیدا اے۔ چنگا مقصد ویکھن جوگا ہوندا اے، اس لئی استاد کم، سوال یا کر کے وکھان راہیں سکھیا پرکھ سکدا اے۔",
    "example": {
      "en": "Example: 'By the end of the lesson, students will label the root, stem and leaf of a plant' can be checked with a labelled diagram.",
      "pa": "مثال: 'سبق دے اخیر تے طالب علم بوٹے دی جڑ، تنے تے پتے تے ناں لکھن گے' نوں ناواں والی شکل نال پرکھیا جا سکدا اے۔",
      "ur": "مثال: 'سبق کے اختتام پر طلبہ پودے کی جڑ، تنے اور پتے پر نام لکھیں گے' کو نام والی شکل سے جانچا جا سکتا ہے۔"
    },
    "check": {
      "en": "Why should a learning objective be observable?",
      "pa": "سکھن دا مقصد ویکھن جوگا کیوں ہونا چاہیدا اے؟",
      "ur": "سیکھنے کا مقصد قابلِ مشاہدہ کیوں ہونا چاہیے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Writing a learning objective with the example, then try again.",
      "ur": "مثال کے ساتھ Writing a learning objective دوبارہ پڑھیں۔",
      "pa": "مثال نال Writing a learning objective دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Writing a learning objective educational diagram",
      "description": "Age-appropriate educational visual for Writing a learning objective",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-sociology-social-norms",
    "keys": [
      "social norms",
      "sociology"
    ],
    "className": "11",
    "subject": "Sociology",
    "chapter": "Society and Culture",
    "page": "Starter",
    "topic": "Social norms",
    "label": "Class 11 / Sociology / Social norms",
    "en": "Social norms are shared expectations that guide behaviour in a group or society. They may be written rules, such as traffic laws, or unwritten customs, such as waiting for your turn to speak.",
    "ur": "سماجی اصول وہ مشترکہ توقعات ہیں جو کسی گروہ یا معاشرے میں رویے کی رہنمائی کرتی ہیں۔ یہ ٹریفک قوانین جیسے لکھے ہوئے اصول بھی ہو سکتے ہیں اور بولنے کی باری کا انتظار کرنے جیسی غیر تحریری روایات بھی۔",
    "pa": "سماجی اصول اوہ سانجھیاں آساں نیں جیہڑیاں کسے گروہ یا معاشرے وچ رویے نوں راہ وکھاندیاں نیں۔ ایہ ٹریفک قانوناں ورگے لکھے اصول وی ہو سکدے نیں تے بولن دی واری اڈیکن ورگیاں بنا لکھیاں ریتاں وی۔",
    "example": {
      "en": "Example: standing in a queue at a bus stop is an unwritten norm that keeps waiting fair and orderly.",
      "pa": "مثال: بس اڈے تے قطار وچ کھڑا ہونا اک بنا لکھیا اصول اے جیہڑا اڈیکن نوں انصاف تے ترتیب نال رکھدا اے۔",
      "ur": "مثال: بس اسٹاپ پر قطار میں کھڑا ہونا ایک غیر تحریری اصول ہے جو انتظار کو منصفانہ اور منظم رکھتا ہے۔"
    },
    "check": {
      "en": "Give one written norm and one unwritten norm.",
      "pa": "اک لکھیا تے اک بنا لکھیا سماجی اصول دسو۔",
      "ur": "ایک تحریری اور ایک غیر تحریری سماجی اصول بتائیں۔"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Social norms with the example, then try again.",
      "ur": "مثال کے ساتھ Social norms دوبارہ پڑھیں۔",
      "pa": "مثال نال Social norms دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Social norms educational diagram",
      "description": "Age-appropriate educational visual for Social norms",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-islamic-culture-knowledge-character",
    "keys": [
      "knowledge, character and service",
      "islamic culture"
    ],
    "className": "11",
    "subject": "Islamic Culture",
    "chapter": "Values in Community Life",
    "page": "Starter",
    "topic": "Knowledge, character and service",
    "label": "Class 11 / Islamic Culture / Knowledge, character and service",
    "en": "Islamic culture has long valued learning, good character and care for the community. Libraries, schools, art and architecture in many Muslim societies reflect a respect for knowledge and service to others.",
    "ur": "اسلامی ثقافت میں طویل عرصے سے علم، اچھے اخلاق اور معاشرے کی دیکھ بھال کو اہمیت دی گئی ہے۔ بہت سے مسلم معاشروں میں کتب خانے، اسکول، فن اور فنِ تعمیر علم کی عزت اور دوسروں کی خدمت کو ظاہر کرتے ہیں۔",
    "pa": "اسلامی ثقافت وچ لمے چر توں علم، چنگے اخلاق تے معاشرے دی سنبھال نوں اہمیت دتی گئی اے۔ بہتے مسلم معاشریاں وچ کتب خانے، اسکول، فن تے عمارت سازی علم دی عزت تے دوجیاں دی سیوا نوں وکھاندے نیں۔",
    "example": {
      "en": "Example: a community library that lends books to all neighbours shows both respect for learning and service to others.",
      "pa": "مثال: محلے دا کتب خانہ جیہڑا سارے گوانڈھیاں نوں کتاباں دیندا اے، علم دی عزت تے دوجیاں دی سیوا دوویں وکھاندا اے۔",
      "ur": "مثال: محلے کا کتب خانہ جو تمام پڑوسیوں کو کتابیں دیتا ہے، علم کی عزت اور دوسروں کی خدمت دونوں کو ظاہر کرتا ہے۔"
    },
    "check": {
      "en": "Which two values are shown by a community library in the example?",
      "pa": "مثال وچ محلے دا کتب خانہ کیہڑیاں دو قدراں وکھاندا اے؟",
      "ur": "مثال میں محلے کا کتب خانہ کون سی دو اقدار ظاہر کرتا ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Knowledge, character and service with the example, then try again.",
      "ur": "مثال کے ساتھ Knowledge, character and service دوبارہ پڑھیں۔",
      "pa": "مثال نال Knowledge, character and service دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Knowledge, character and service educational diagram",
      "description": "Age-appropriate educational visual for Knowledge, character and service",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "class11-library-science-catalogue",
    "keys": [
      "catalogue and call number",
      "library science"
    ],
    "className": "11",
    "subject": "Library Science",
    "chapter": "Finding Books",
    "page": "Starter",
    "topic": "Catalogue and call number",
    "label": "Class 11 / Library Science / Catalogue and call number",
    "en": "A library catalogue is an organised record that helps readers find books by title, author or subject. A call number is the code on a book's spine that shows its exact place on the shelves.",
    "ur": "کتب خانے کی فہرست ایک منظم ریکارڈ ہے جو قارئین کو عنوان، مصنف یا موضوع کے ذریعے کتابیں تلاش کرنے میں مدد دیتی ہے۔ کال نمبر کتاب کی پشت پر لکھا وہ کوڈ ہے جو شیلف پر اس کی درست جگہ بتاتا ہے۔",
    "pa": "کتب خانے دی فہرست اک ترتیب والا ریکارڈ اے جیہڑا پڑھن والیاں نوں عنوان، لکھاری یا موضوع راہیں کتاباں لبھن وچ مدد دیندی اے۔ کال نمبر کتاب دی پٹھ تے لکھیا اوہ کوڈ اے جیہڑا شیلف تے اوہدی ٹھیک تھاں دسدا اے۔",
    "example": {
      "en": "Example: search the catalogue under the subject 'plants', note the call number, then follow that number to the correct shelf.",
      "pa": "مثال: فہرست وچ موضوع 'بوٹے' لبھو، کال نمبر لکھ لو، فیر اوسے نمبر دی مدد نال ٹھیک شیلف تیکر جاؤ۔",
      "ur": "مثال: فہرست میں موضوع 'پودے' تلاش کریں، کال نمبر نوٹ کریں، پھر اسی نمبر کی مدد سے درست شیلف تک جائیں۔"
    },
    "check": {
      "en": "By which three ways can a catalogue help you search for a book?",
      "pa": "فہرست کیہڑے تن ڈھنگاں نال کتاب لبھن وچ مدد دے سکدی اے؟",
      "ur": "فہرست کن تین طریقوں سے کتاب تلاش کرنے میں مدد دے سکتی ہے؟"
    },
    "answerKeys": [],
    "weakNext": {
      "en": "Revise Catalogue and call number with the example, then try again.",
      "ur": "مثال کے ساتھ Catalogue and call number دوبارہ پڑھیں۔",
      "pa": "مثال نال Catalogue and call number دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Catalogue and call number educational diagram",
      "description": "Age-appropriate educational visual for Catalogue and call number",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-communication-skills-taking-turns-to-speak-and-listen",
    "keys": [
      "taking turns to speak and listen",
      "communication skills"
    ],
    "className": "1",
    "subject": "Communication Skills",
    "chapter": "Talking and Listening",
    "page": "Starter",
    "topic": "Taking Turns to Speak and Listen",
    "label": "Class 1 / Communication Skills / Taking Turns to Speak and Listen",
    "en": "Good talking means one person speaks while others listen. Wait for your turn, look at the speaker, and use a kind voice. Listening carefully helps you understand and answer well.",
    "ur": "اچھی گفتگو کا مطلب ہے کہ ایک شخص بولے اور باقی سنیں۔ اپنی باری کا انتظار کریں، بولنے والے کی طرف دیکھیں اور نرم آواز استعمال کریں۔ غور سے سننے سے آپ کو بات سمجھنے اور اچھا جواب دینے میں مدد ملتی ہے۔",
    "pa": "چنگی گل بات دا مطلب اے کہ اک بندہ بولے تے باقی سُنن۔ اپنی واری دا انتظار کرو، بولن والے ول ویکھو تے نرم آواز ورتو۔ غور نال سُنن نال تہانوں گل سمجھن تے چنگا جواب دین وچ مدد ملدی اے۔",
    "example": {
      "en": "Example: Ali speaks first, then Sara waits and shares her idea.",
      "pa": "مثال: علی پہلاں بولدا اے، فیر سارہ انتظار کر کے اپنا خیال دسدی اے۔",
      "ur": "مثال: علی پہلے بولتا ہے، پھر سارہ انتظار کر کے اپنا خیال بتاتی ہے۔"
    },
    "check": {
      "en": "What should you do while another person is speaking?",
      "pa": "جدوں کوئی دوجا بندہ بول رہیا ہووے تے تہانوں کی کرنا چاہیدا اے؟",
      "ur": "جب کوئی دوسرا شخص بول رہا ہو تو آپ کو کیا کرنا چاہیے؟"
    },
    "answerKeys": [
      "taking turns to speak and listen"
    ],
    "weakNext": {
      "en": "Revise Taking Turns to Speak and Listen with the example, then try again.",
      "ur": "مثال کے ساتھ Taking Turns to Speak and Listen دوبارہ پڑھیں۔",
      "pa": "مثال نال Taking Turns to Speak and Listen دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Taking Turns to Speak and Listen educational diagram",
      "description": "Age-appropriate educational visual for Taking Turns to Speak and Listen",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-computer-main-parts-of-a-computer",
    "keys": [
      "main parts of a computer",
      "computer"
    ],
    "className": "1",
    "subject": "Computer",
    "chapter": "Meet the Computer",
    "page": "Starter",
    "topic": "Main Parts of a Computer",
    "label": "Class 1 / Computer / Main Parts of a Computer",
    "en": "A computer has a screen that shows pictures and words. The keyboard helps us type letters, and the mouse helps us point and click. We should touch computer parts gently and with clean hands.",
    "ur": "کمپیوٹر کی اسکرین تصویریں اور الفاظ دکھاتی ہے۔ کی بورڈ ہمیں حروف لکھنے میں مدد دیتا ہے اور ماؤس اشارہ کرنے اور کلک کرنے میں مدد دیتا ہے۔ ہمیں کمپیوٹر کے حصوں کو نرمی سے اور صاف ہاتھوں سے چھونا چاہیے۔",
    "pa": "کمپیوٹر دی سکرین تصویراں تے لفظ وکھاندی اے۔ کی بورڈ سانوں اکھر لکھن وچ مدد دیندا اے تے ماؤس اشارہ کرن تے کلک کرن وچ مدد دیندا اے۔ سانوں کمپیوٹر دے حصیاں نوں نرمی نال تے صاف ہتھاں نال چھونا چاہیدا اے۔",
    "example": {
      "en": "Example: We see a drawing on the screen and move the mouse to point at it.",
      "pa": "مثال: اسیں سکرین تے اک تصویر ویکھدے آں تے اوہدے ول اشارہ کرن لئی ماؤس ہلاندے آں۔",
      "ur": "مثال: ہم اسکرین پر ایک تصویر دیکھتے ہیں اور اس کی طرف اشارہ کرنے کے لیے ماؤس حرکت دیتے ہیں۔"
    },
    "check": {
      "en": "Which part of the computer shows pictures and words?",
      "pa": "کمپیوٹر دا کہڑا حصہ تصویراں تے لفظ وکھاندا اے؟",
      "ur": "کمپیوٹر کا کون سا حصہ تصویریں اور الفاظ دکھاتا ہے؟"
    },
    "answerKeys": [
      "main parts of a computer"
    ],
    "weakNext": {
      "en": "Revise Main Parts of a Computer with the example, then try again.",
      "ur": "مثال کے ساتھ Main Parts of a Computer دوبارہ پڑھیں۔",
      "pa": "مثال نال Main Parts of a Computer دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Main Parts of a Computer educational diagram",
      "description": "Age-appropriate educational visual for Main Parts of a Computer",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-current-affairs-looking-at-the-date-and-source-of-news",
    "keys": [
      "looking at the date and source of news",
      "current affairs"
    ],
    "className": "1",
    "subject": "Current Affairs",
    "chapter": "Understanding News",
    "page": "Starter",
    "topic": "Looking at the Date and Source of News",
    "label": "Class 1 / Current Affairs / Looking at the Date and Source of News",
    "en": "News tells us about things happening around us. Before believing news, look at its date and see who shared it. If you are not sure, ask a teacher or another trusted adult.",
    "ur": "خبریں ہمیں اپنے آس پاس ہونے والی باتوں کے بارے میں بتاتی ہیں۔ خبر پر یقین کرنے سے پہلے اس کی تاریخ دیکھیں اور یہ جانیں کہ اسے کس نے بتایا ہے۔ اگر یقین نہ ہو تو استاد یا کسی بھروسے والے بڑے سے پوچھیں۔",
    "pa": "خبراں سانوں اپنے آلے دوالے ہون والیاں گلاں بارے دسدیاں نیں۔ خبر تے یقین کرن توں پہلاں اوہدی تاریخ ویکھو تے ایہہ جانو کہ اوہنوں کس نے دسیا اے۔ جے یقین نہ ہووے تے استاد یا کسے بھروسے والے وڈے کولوں پچھو۔",
    "example": {
      "en": "Example: A news page shows today's date and the name of the newspaper.",
      "pa": "مثال: خبر والے صفحے تے اج دی تاریخ تے اخبار دا ناں لکھیا ہوندا اے۔",
      "ur": "مثال: خبر والے صفحے پر آج کی تاریخ اور اخبار کا نام لکھا ہوتا ہے۔"
    },
    "check": {
      "en": "What two things should you look at before believing news?",
      "pa": "خبر تے یقین کرن توں پہلاں تہانوں کہڑیاں دو چیزاں ویکھنیاں چاہیدیاں نیں؟",
      "ur": "خبر پر یقین کرنے سے پہلے آپ کو کون سی دو چیزیں دیکھنی چاہئیں؟"
    },
    "answerKeys": [
      "looking at the date and source of news"
    ],
    "weakNext": {
      "en": "Revise Looking at the Date and Source of News with the example, then try again.",
      "ur": "مثال کے ساتھ Looking at the Date and Source of News دوبارہ پڑھیں۔",
      "pa": "مثال نال Looking at the Date and Source of News دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Looking at the Date and Source of News educational diagram",
      "description": "Age-appropriate educational visual for Looking at the Date and Source of News",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-digital-literacy-using-devices-with-a-trusted-adult",
    "keys": [
      "using devices with a trusted adult",
      "digital literacy"
    ],
    "className": "1",
    "subject": "Digital Literacy",
    "chapter": "Safe Device Use",
    "page": "Starter",
    "topic": "Using Devices with a Trusted Adult",
    "label": "Class 1 / Digital Literacy / Using Devices with a Trusted Adult",
    "en": "Young children should use phones, tablets, and computers with a trusted adult nearby. Ask before tapping a new button or opening a new game. Stop and tell an adult if something looks strange or scary.",
    "ur": "چھوٹے بچوں کو فون، ٹیبلیٹ اور کمپیوٹر کسی بھروسے والے بڑے کے قریب رہ کر استعمال کرنے چاہئیں۔ نیا بٹن دبانے یا نئی گیم کھولنے سے پہلے پوچھیں۔ اگر کوئی چیز عجیب یا ڈراؤنی لگے تو رک جائیں اور کسی بڑے کو بتائیں۔",
    "pa": "نکے بچیاں نوں فون، ٹیبلیٹ تے کمپیوٹر کسے بھروسے والے وڈے دے نیڑے رہ کے ورتنے چاہیدے نیں۔ نواں بٹن دبن یا نویں گیم کھولن توں پہلاں پچھو۔ جے کوئی چیز عجیب یا ڈراؤنی لگے تے رک جاؤ تے کسے وڈے نوں دسو۔",
    "example": {
      "en": "Example: Before opening a new drawing app, Ahmed asks his teacher.",
      "pa": "مثال: نویں ڈرائنگ ایپ کھولن توں پہلاں احمد اپنے استاد کولوں پچھدا اے۔",
      "ur": "مثال: نئی ڈرائنگ ایپ کھولنے سے پہلے احمد اپنے استاد سے پوچھتا ہے۔"
    },
    "check": {
      "en": "What should you do if something on a screen looks scary?",
      "pa": "جے سکرین تے کوئی چیز ڈراؤنی لگے تے تہانوں کی کرنا چاہیدا اے؟",
      "ur": "اگر اسکرین پر کوئی چیز ڈراؤنی لگے تو آپ کو کیا کرنا چاہیے؟"
    },
    "answerKeys": [
      "using devices with a trusted adult"
    ],
    "weakNext": {
      "en": "Revise Using Devices with a Trusted Adult with the example, then try again.",
      "ur": "مثال کے ساتھ Using Devices with a Trusted Adult دوبارہ پڑھیں۔",
      "pa": "مثال نال Using Devices with a Trusted Adult دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Using Devices with a Trusted Adult educational diagram",
      "description": "Age-appropriate educational visual for Using Devices with a Trusted Adult",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-english-linguistics-beginning-sounds-of-words",
    "keys": [
      "beginning sounds of words",
      "english linguistics"
    ],
    "className": "1",
    "subject": "English Linguistics",
    "chapter": "Sounds of English",
    "page": "Starter",
    "topic": "Beginning Sounds of Words",
    "label": "Class 1 / English Linguistics / Beginning Sounds of Words",
    "en": "Every word begins with a sound. The word cat begins with the sound /k/, and the word sun begins with the sound /s/. Listening to the first sound helps us read and spell words.",
    "ur": "ہر لفظ ایک آواز سے شروع ہوتا ہے۔ لفظ cat کی پہلی آواز /k/ ہے اور لفظ sun کی پہلی آواز /s/ ہے۔ پہلی آواز سننے سے ہمیں الفاظ پڑھنے اور ان کے ہجے کرنے میں مدد ملتی ہے۔",
    "pa": "ہر لفظ اک آواز توں شروع ہوندا اے۔ لفظ cat دی پہلی آواز /k/ اے تے لفظ sun دی پہلی آواز /s/ اے۔ پہلی آواز سُنن نال سانوں لفظ پڑھن تے اوہناں دے ہجے کرن وچ مدد ملدی اے۔",
    "example": {
      "en": "Example: Ball and book both begin with the sound /b/.",
      "pa": "مثال: Ball تے book دونویں /b/ دی آواز توں شروع ہوندے نیں۔",
      "ur": "مثال: Ball اور book دونوں /b/ کی آواز سے شروع ہوتے ہیں۔"
    },
    "check": {
      "en": "What is the beginning sound of the word sun?",
      "pa": "لفظ sun دی پہلی آواز کی اے؟",
      "ur": "لفظ sun کی پہلی آواز کیا ہے؟"
    },
    "answerKeys": [
      "beginning sounds of words"
    ],
    "weakNext": {
      "en": "Revise Beginning Sounds of Words with the example, then try again.",
      "ur": "مثال کے ساتھ Beginning Sounds of Words دوبارہ پڑھیں۔",
      "pa": "مثال نال Beginning Sounds of Words دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Beginning Sounds of Words educational diagram",
      "description": "Age-appropriate educational visual for Beginning Sounds of Words",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-financial-literacy-needs-and-wants",
    "keys": [
      "needs and wants",
      "financial literacy"
    ],
    "className": "1",
    "subject": "Financial Literacy",
    "chapter": "Smart Choices",
    "page": "Starter",
    "topic": "Needs and Wants",
    "label": "Class 1 / Financial Literacy / Needs and Wants",
    "en": "A need is something we must have, like food, water, and clothes. A want is something we would like but can live without, like a new toy. We should take care of our needs first.",
    "ur": "ضرورت وہ چیز ہے جو ہمارے لیے لازمی ہو، جیسے کھانا، پانی اور کپڑے۔ خواہش وہ چیز ہے جو ہم چاہتے ہوں لیکن اس کے بغیر بھی رہ سکتے ہوں، جیسے نیا کھلونا۔ ہمیں پہلے اپنی ضرورتوں کا خیال رکھنا چاہیے۔",
    "pa": "لوڑ اوہ چیز اے جہڑی ساڈے لئی لازمی ہووے، جیویں کھانا، پانی تے کپڑے۔ چاہت اوہ چیز اے جہڑی اسیں چاہندے ہوئیے پر اوہدے بغیر وی رہ سکدے ہوئیے، جیویں نواں کھڈونا۔ سانوں پہلاں اپنیاں لوڑاں دا خیال رکھنا چاہیدا اے۔",
    "example": {
      "en": "Example: Drinking water is a need, and a shiny sticker is a want.",
      "pa": "مثال: پین والا پانی لوڑ اے تے چمکدار سٹیکر چاہت اے۔",
      "ur": "مثال: پینے کا پانی ضرورت ہے اور چمک دار اسٹیکر خواہش ہے۔"
    },
    "check": {
      "en": "Is food a need or a want?",
      "pa": "کھانا لوڑ اے یا چاہت؟",
      "ur": "کھانا ضرورت ہے یا خواہش؟"
    },
    "answerKeys": [
      "needs and wants"
    ],
    "weakNext": {
      "en": "Revise Needs and Wants with the example, then try again.",
      "ur": "مثال کے ساتھ Needs and Wants دوبارہ پڑھیں۔",
      "pa": "مثال نال Needs and Wants دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Needs and Wants educational diagram",
      "description": "Age-appropriate educational visual for Needs and Wants",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-science-what-plants-need-to-grow",
    "keys": [
      "what plants need to grow",
      "science"
    ],
    "className": "1",
    "subject": "Science",
    "chapter": "Plants Around Us",
    "page": "Starter",
    "topic": "What Plants Need to Grow",
    "label": "Class 1 / Science / What Plants Need to Grow",
    "en": "Plants need sunlight, water, and air to grow. Their roots take water from the soil, and their leaves use sunlight to make food. We should care for plants and not pull their leaves.",
    "ur": "پودوں کو بڑھنے کے لیے دھوپ، پانی اور ہوا کی ضرورت ہوتی ہے۔ ان کی جڑیں مٹی سے پانی لیتی ہیں اور پتے دھوپ سے خوراک بناتے ہیں۔ ہمیں پودوں کی دیکھ بھال کرنی چاہیے اور ان کے پتے نہیں توڑنے چاہئیں۔",
    "pa": "بوٹیاں نوں وڈا ہون لئی دھپ، پانی تے ہوا دی لوڑ ہوندی اے۔ اوہناں دیاں جڑاں مٹی وچوں پانی لیندیاں نیں تے پتے دھپ نال خوراک بناندے نیں۔ سانوں بوٹیاں دی دیکھ بھال کرنی چاہیدی اے تے اوہناں دے پتے نہیں توڑنے چاہیدے۔",
    "example": {
      "en": "Example: A small plant near a window grows well when we water it.",
      "pa": "مثال: باری دے کول رکھیا نکا بوٹا پانی دین نال چنگی طرح وڈا ہوندا اے۔",
      "ur": "مثال: کھڑکی کے پاس رکھا چھوٹا پودا پانی دینے سے اچھی طرح بڑھتا ہے۔"
    },
    "check": {
      "en": "Name two things a plant needs to grow.",
      "pa": "بوٹے دے وڈا ہون لئی لوڑیندیاں دو چیزاں دے ناں دسو۔",
      "ur": "پودے کے بڑھنے کے لیے درکار دو چیزوں کے نام بتائیں۔"
    },
    "answerKeys": [
      "what plants need to grow"
    ],
    "weakNext": {
      "en": "Revise What Plants Need to Grow with the example, then try again.",
      "ur": "مثال کے ساتھ What Plants Need to Grow دوبارہ پڑھیں۔",
      "pa": "مثال نال What Plants Need to Grow دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "What Plants Need to Grow educational diagram",
      "description": "Age-appropriate educational visual for What Plants Need to Grow",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-social-studies-helpers-in-our-community",
    "keys": [
      "helpers in our community",
      "social studies"
    ],
    "className": "1",
    "subject": "Social Studies",
    "chapter": "People Around Us",
    "page": "Starter",
    "topic": "Helpers in Our Community",
    "label": "Class 1 / Social Studies / Helpers in Our Community",
    "en": "Many people help us in our community. Teachers help us learn, doctors help us stay healthy, and cleaners help keep places tidy. We should thank helpers and treat them with respect.",
    "ur": "ہماری برادری میں بہت سے لوگ ہماری مدد کرتے ہیں۔ اساتذہ ہمیں سیکھنے میں مدد دیتے ہیں، ڈاکٹر ہماری صحت کا خیال رکھتے ہیں اور صفائی کرنے والے جگہوں کو صاف رکھتے ہیں۔ ہمیں مددگاروں کا شکریہ ادا کرنا اور ان کی عزت کرنی چاہیے۔",
    "pa": "ساڈے علاقے وچ بہت سارے لوک ساڈی مدد کردے نیں۔ استاد سانوں سکھن وچ مدد دیندے نیں، ڈاکٹر ساڈی صحت دا خیال رکھدے نیں تے صفائی کرن والے تھاواں نوں صاف رکھدے نیں۔ سانوں مددگاراں دا شکریہ ادا کرنا تے اوہناں دی عزت کرنی چاہیدی اے۔",
    "example": {
      "en": "Example: A teacher helps children read, write, and ask questions.",
      "pa": "مثال: استاد بچیاں نوں پڑھن، لکھن تے سوال پچھن وچ مدد دیندا اے۔",
      "ur": "مثال: استاد بچوں کو پڑھنے، لکھنے اور سوال پوچھنے میں مدد دیتا ہے۔"
    },
    "check": {
      "en": "Who helps us learn at school?",
      "pa": "سکول وچ سانوں سکھن وچ کون مدد دیندا اے؟",
      "ur": "اسکول میں ہمیں سیکھنے میں کون مدد دیتا ہے؟"
    },
    "answerKeys": [
      "helpers in our community"
    ],
    "weakNext": {
      "en": "Revise Helpers in Our Community with the example, then try again.",
      "ur": "مثال کے ساتھ Helpers in Our Community دوبارہ پڑھیں۔",
      "pa": "مثال نال Helpers in Our Community دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Helpers in Our Community educational diagram",
      "description": "Age-appropriate educational visual for Helpers in Our Community",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-1-tarbiyat-using-kind-and-honest-words",
    "keys": [
      "using kind and honest words",
      "tarbiyat"
    ],
    "className": "1",
    "subject": "Tarbiyat",
    "chapter": "Good Manners",
    "page": "Starter",
    "topic": "Using Kind and Honest Words",
    "label": "Class 1 / Tarbiyat / Using Kind and Honest Words",
    "en": "Kind words make other people feel happy and safe. We should say please, thank you, and sorry when needed. We should also tell the truth, even when it feels difficult.",
    "ur": "نرم الفاظ دوسرے لوگوں کو خوش اور محفوظ محسوس کراتے ہیں۔ ہمیں ضرورت کے وقت براہ کرم، شکریہ اور معذرت کہنا چاہیے۔ ہمیں سچ بھی بولنا چاہیے، چاہے وہ مشکل لگے۔",
    "pa": "نرم لفظ دوجے لوکاں نوں خوش تے محفوظ محسوس کراندے نیں۔ سانوں لوڑ ویلے مہربانی، شکریہ تے معافی کہنا چاہیدا اے۔ سانوں سچ وی بولنا چاہیدا اے، بھاویں اوہ اوکھا لگے۔",
    "example": {
      "en": "Example: When a friend gives you a pencil, say thank you with a smile.",
      "pa": "مثال: جدوں دوست تہانوں پنسل دیوے تے مسکرا کے شکریہ کہو۔",
      "ur": "مثال: جب دوست آپ کو پنسل دے تو مسکرا کر شکریہ کہیں۔"
    },
    "check": {
      "en": "What kind words can you say when someone helps you?",
      "pa": "جدوں کوئی تہاڈی مدد کرے تے تسیں کہڑے نرم لفظ کہہ سکدے او؟",
      "ur": "جب کوئی آپ کی مدد کرے تو آپ کون سے نرم الفاظ کہہ سکتے ہیں؟"
    },
    "answerKeys": [
      "using kind and honest words"
    ],
    "weakNext": {
      "en": "Revise Using Kind and Honest Words with the example, then try again.",
      "ur": "مثال کے ساتھ Using Kind and Honest Words دوبارہ پڑھیں۔",
      "pa": "مثال نال Using Kind and Honest Words دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Using Kind and Honest Words educational diagram",
      "description": "Age-appropriate educational visual for Using Kind and Honest Words",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-communication-skills-asking-polite-questions",
    "keys": [
      "asking polite questions",
      "communication skills"
    ],
    "className": "2",
    "subject": "Communication Skills",
    "chapter": "Asking and Answering",
    "page": "Starter",
    "topic": "Asking Polite Questions",
    "label": "Class 2 / Communication Skills / Asking Polite Questions",
    "en": "Polite questions help us learn without hurting anyone's feelings. Use words like please and may I, and listen to the full answer. If you do not understand, calmly ask again.",
    "ur": "شائستہ سوال ہمیں کسی کا دل دکھائے بغیر سیکھنے میں مدد دیتے ہیں۔ براہ کرم اور کیا میں جیسے الفاظ استعمال کریں اور پورا جواب سنیں۔ اگر بات سمجھ نہ آئے تو سکون سے دوبارہ پوچھیں۔",
    "pa": "شائستہ سوال سانوں کسے دا دل دکھائے بغیر سکھن وچ مدد دیندے نیں۔ مہربانی تے کی میں جہے لفظ ورتو تے پورا جواب سُنو۔ جے گل سمجھ نہ آوے تے سکون نال دوبارہ پچھو۔",
    "example": {
      "en": "Example: Please may I borrow your ruler for a minute?",
      "pa": "مثال: مہربانی کر کے، کی میں اک منٹ لئی تہاڈا سکیل لے سکدا آں؟",
      "ur": "مثال: براہ کرم، کیا میں ایک منٹ کے لیے آپ کا اسکیل لے سکتا ہوں؟"
    },
    "check": {
      "en": "Which polite words can you use when asking for help?",
      "pa": "مدد منگدے ویلے تسیں کہڑے شائستہ لفظ ورت سکدے او؟",
      "ur": "مدد مانگتے وقت آپ کون سے شائستہ الفاظ استعمال کر سکتے ہیں؟"
    },
    "answerKeys": [
      "asking polite questions"
    ],
    "weakNext": {
      "en": "Revise Asking Polite Questions with the example, then try again.",
      "ur": "مثال کے ساتھ Asking Polite Questions دوبارہ پڑھیں۔",
      "pa": "مثال نال Asking Polite Questions دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Asking Polite Questions educational diagram",
      "description": "Age-appropriate educational visual for Asking Polite Questions",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-computer-letters-numbers-and-the-space-bar",
    "keys": [
      "letters, numbers, and the space bar",
      "computer"
    ],
    "className": "2",
    "subject": "Computer",
    "chapter": "Using the Keyboard",
    "page": "Starter",
    "topic": "Letters, Numbers, and the Space Bar",
    "label": "Class 2 / Computer / Letters, Numbers, and the Space Bar",
    "en": "The keyboard has letter keys, number keys, and a long space bar. The space bar makes a gap between words so sentences are easy to read. Press keys gently and keep your fingers ready to type.",
    "ur": "کی بورڈ میں حروف کی کنجیاں، اعداد کی کنجیاں اور ایک لمبی اسپیس بار ہوتی ہے۔ اسپیس بار الفاظ کے درمیان فاصلہ بناتی ہے تاکہ جملے آسانی سے پڑھے جا سکیں۔ کنجیاں نرمی سے دبائیں اور انگلیاں لکھنے کے لیے تیار رکھیں۔",
    "pa": "کی بورڈ وچ اکھراں دیاں کنجیاں، عدداں دیاں کنجیاں تے اک لمبی سپیس بار ہوندی اے۔ سپیس بار لفظاں دے وچکار فاصلہ بناندی اے تاں جو جملے آسانی نال پڑھے جا سکن۔ کنجیاں نرمی نال دباؤ تے انگلیاں لکھن لئی تیار رکھو۔",
    "example": {
      "en": "Example: Typing my cat uses the space bar between the two words.",
      "pa": "مثال: my cat لکھدے ویلے دونواں لفظاں دے وچکار سپیس بار ورتی جاندی اے۔",
      "ur": "مثال: my cat لکھتے وقت دونوں الفاظ کے درمیان اسپیس بار استعمال ہوتی ہے۔"
    },
    "check": {
      "en": "Which key makes a gap between words?",
      "pa": "کہڑی کنجی لفظاں دے وچکار فاصلہ بناندی اے؟",
      "ur": "کون سی کنجی الفاظ کے درمیان فاصلہ بناتی ہے؟"
    },
    "answerKeys": [
      "letters, numbers, and the space bar"
    ],
    "weakNext": {
      "en": "Revise Letters, Numbers, and the Space Bar with the example, then try again.",
      "ur": "مثال کے ساتھ Letters, Numbers, and the Space Bar دوبارہ پڑھیں۔",
      "pa": "مثال نال Letters, Numbers, and the Space Bar دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Letters, Numbers, and the Space Bar educational diagram",
      "description": "Age-appropriate educational visual for Letters, Numbers, and the Space Bar",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-current-affairs-headlines-pictures-and-who-wrote-the-news",
    "keys": [
      "headlines, pictures, and who wrote the news",
      "current affairs"
    ],
    "className": "2",
    "subject": "Current Affairs",
    "chapter": "Reading News Carefully",
    "page": "Starter",
    "topic": "Headlines, Pictures, and Who Wrote the News",
    "label": "Class 2 / Current Affairs / Headlines, Pictures, and Who Wrote the News",
    "en": "A headline gives a short idea about a news story, but it does not tell everything. Look at the picture, read the full story, and check who wrote it. A picture alone may not explain what really happened.",
    "ur": "سرخی خبر کے بارے میں مختصر خیال دیتی ہے، لیکن وہ سب کچھ نہیں بتاتی۔ تصویر دیکھیں، پوری خبر پڑھیں اور یہ دیکھیں کہ اسے کس نے لکھا ہے۔ صرف تصویر سے یہ واضح نہیں ہوتا کہ اصل میں کیا ہوا۔",
    "pa": "سرخی خبر بارے نکا جہیا خیال دیندی اے، پر اوہ سب کجھ نہیں دسدی۔ تصویر ویکھو، پوری خبر پڑھو تے ایہہ ویکھو کہ اوہنوں کس نے لکھیا اے۔ صرف تصویر نال ایہہ صاف نہیں ہوندا کہ اصل وچ کی ہویا۔",
    "example": {
      "en": "Example: A headline about rain becomes clearer after reading where and when it rained.",
      "pa": "مثال: مینہہ دی سرخی ایہہ پڑھن مگروں صاف ہو جاندی اے کہ مینہہ کتھے تے کدوں پیا۔",
      "ur": "مثال: بارش کی سرخی یہ پڑھنے کے بعد واضح ہو جاتی ہے کہ بارش کہاں اور کب ہوئی۔"
    },
    "check": {
      "en": "Why should we read more than only the headline?",
      "pa": "سانوں صرف سرخی توں ودھ کیوں پڑھنا چاہیدا اے؟",
      "ur": "ہمیں صرف سرخی سے زیادہ کیوں پڑھنا چاہیے؟"
    },
    "answerKeys": [
      "headlines, pictures, and who wrote the news"
    ],
    "weakNext": {
      "en": "Revise Headlines, Pictures, and Who Wrote the News with the example, then try again.",
      "ur": "مثال کے ساتھ Headlines, Pictures, and Who Wrote the News دوبارہ پڑھیں۔",
      "pa": "مثال نال Headlines, Pictures, and Who Wrote the News دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Headlines, Pictures, and Who Wrote the News educational diagram",
      "description": "Age-appropriate educational visual for Headlines, Pictures, and Who Wrote the News",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-digital-literacy-keeping-personal-information-private",
    "keys": [
      "keeping personal information private",
      "digital literacy"
    ],
    "className": "2",
    "subject": "Digital Literacy",
    "chapter": "Staying Safe Online",
    "page": "Starter",
    "topic": "Keeping Personal Information Private",
    "label": "Class 2 / Digital Literacy / Keeping Personal Information Private",
    "en": "Personal information includes your full name, home address, school name, and photos. Do not share these things with people you do not know online. Always ask a trusted adult before sharing anything.",
    "ur": "ذاتی معلومات میں آپ کا پورا نام، گھر کا پتہ، اسکول کا نام اور تصویریں شامل ہیں۔ یہ چیزیں آن لائن ان لوگوں کے ساتھ نہ بانٹیں جنہیں آپ نہیں جانتے۔ کچھ بھی بانٹنے سے پہلے ہمیشہ کسی بھروسے والے بڑے سے پوچھیں۔",
    "pa": "ذاتی معلومات وچ تہاڈا پورا ناں، گھر دا پتہ، سکول دا ناں تے تصویراں شامل نیں۔ ایہہ چیزاں آن لائن اوہناں لوکاں نال نہ ونڈو جنہاں نوں تسیں نہیں جاندے۔ کجھ وی ونڈن توں پہلاں ہمیشہ کسے بھروسے والے وڈے کولوں پچھو۔",
    "example": {
      "en": "Example: If a game asks for your home address, stop and tell an adult.",
      "pa": "مثال: جے کوئی گیم تہاڈے گھر دا پتہ منگے تے رک جاؤ تے کسے وڈے نوں دسو۔",
      "ur": "مثال: اگر کوئی گیم آپ کے گھر کا پتہ مانگے تو رک جائیں اور کسی بڑے کو بتائیں۔"
    },
    "check": {
      "en": "Name one kind of personal information you should keep private.",
      "pa": "ذاتی معلومات دی اک قسم دسو جہنوں تہانوں خفیہ رکھنا چاہیدا اے۔",
      "ur": "ذاتی معلومات کی ایک قسم بتائیں جسے آپ کو خفیہ رکھنا چاہیے۔"
    },
    "answerKeys": [
      "keeping personal information private"
    ],
    "weakNext": {
      "en": "Revise Keeping Personal Information Private with the example, then try again.",
      "ur": "مثال کے ساتھ Keeping Personal Information Private دوبارہ پڑھیں۔",
      "pa": "مثال نال Keeping Personal Information Private دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Keeping Personal Information Private educational diagram",
      "description": "Age-appropriate educational visual for Keeping Personal Information Private",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-english-nouns-for-people-places-animals-and-things",
    "keys": [
      "nouns for people, places, animals, and things",
      "english"
    ],
    "className": "2",
    "subject": "English",
    "chapter": "Naming Words",
    "page": "Starter",
    "topic": "Nouns for People, Places, Animals, and Things",
    "label": "Class 2 / English / Nouns for People, Places, Animals, and Things",
    "en": "A noun is a naming word. It can name a person, a place, an animal, or a thing. Finding nouns helps us understand who or what a sentence is about.",
    "ur": "اسم نام بتانے والا لفظ ہوتا ہے۔ یہ کسی شخص، جگہ، جانور یا چیز کا نام ہو سکتا ہے۔ اسم تلاش کرنے سے ہمیں سمجھ آتا ہے کہ جملہ کس کے یا کس چیز کے بارے میں ہے۔",
    "pa": "اسم ناں دسن والا لفظ ہوندا اے۔ ایہہ کسے بندے، تھاں، جانور یا چیز دا ناں ہو سکدا اے۔ اسم لبھن نال سانوں سمجھ آندا اے کہ جملہ کس دے یا کس چیز بارے اے۔",
    "example": {
      "en": "Example: In The dog runs in the park, dog and park are nouns.",
      "pa": "مثال: جملے The dog runs in the park وچ dog تے park اسم نیں۔",
      "ur": "مثال: جملے The dog runs in the park میں dog اور park اسم ہیں۔"
    },
    "check": {
      "en": "Which word is a noun in the sentence Sara reads a book?",
      "pa": "جملے Sara reads a book وچ کہڑا لفظ اسم اے؟",
      "ur": "جملے Sara reads a book میں کون سا لفظ اسم ہے؟"
    },
    "answerKeys": [
      "nouns for people, places, animals, and things"
    ],
    "weakNext": {
      "en": "Revise Nouns for People, Places, Animals, and Things with the example, then try again.",
      "ur": "مثال کے ساتھ Nouns for People, Places, Animals, and Things دوبارہ پڑھیں۔",
      "pa": "مثال نال Nouns for People, Places, Animals, and Things دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Nouns for People, Places, Animals, and Things educational diagram",
      "description": "Age-appropriate educational visual for Nouns for People, Places, Animals, and Things",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-english-linguistics-word-order-in-simple-sentences",
    "keys": [
      "word order in simple sentences",
      "english linguistics"
    ],
    "className": "2",
    "subject": "English Linguistics",
    "chapter": "How Sentences Work",
    "page": "Starter",
    "topic": "Word Order in Simple Sentences",
    "label": "Class 2 / English Linguistics / Word Order in Simple Sentences",
    "en": "English sentences usually put the person or thing first and the action after it. We say The bird sings, not Sings the bird. Correct word order makes our meaning clear.",
    "ur": "انگریزی جملوں میں عام طور پر شخص یا چیز پہلے آتی ہے اور عمل اس کے بعد آتا ہے۔ ہم The bird sings کہتے ہیں، Sings the bird نہیں کہتے۔ الفاظ کی درست ترتیب ہمارے مطلب کو واضح کرتی ہے۔",
    "pa": "انگریزی جملےآں وچ عام طور تے بندہ یا چیز پہلاں آندی اے تے کم اوہدے مگروں آندا اے۔ اسیں The bird sings کہندے آں، Sings the bird نہیں کہندے۔ لفظاں دی درست ترتیب ساڈے مطلب نوں صاف کردی اے۔",
    "example": {
      "en": "Example: The baby sleeps is a clear sentence because the words are in order.",
      "pa": "مثال: The baby sleeps صاف جملہ اے کیوں جے لفظ درست ترتیب وچ نیں۔",
      "ur": "مثال: The baby sleeps واضح جملہ ہے کیونکہ الفاظ درست ترتیب میں ہیں۔"
    },
    "check": {
      "en": "Which sentence has the correct word order: The cat runs or Runs the cat?",
      "pa": "کس جملے وچ لفظاں دی ترتیب درست اے: The cat runs یا Runs the cat؟",
      "ur": "کس جملے میں الفاظ کی ترتیب درست ہے: The cat runs یا Runs the cat؟"
    },
    "answerKeys": [
      "word order in simple sentences"
    ],
    "weakNext": {
      "en": "Revise Word Order in Simple Sentences with the example, then try again.",
      "ur": "مثال کے ساتھ Word Order in Simple Sentences دوبارہ پڑھیں۔",
      "pa": "مثال نال Word Order in Simple Sentences دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Word Order in Simple Sentences educational diagram",
      "description": "Age-appropriate educational visual for Word Order in Simple Sentences",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-financial-literacy-saving-small-amounts-step-by-step",
    "keys": [
      "saving small amounts step by step",
      "financial literacy"
    ],
    "className": "2",
    "subject": "Financial Literacy",
    "chapter": "Saving for a Goal",
    "page": "Starter",
    "topic": "Saving Small Amounts Step by Step",
    "label": "Class 2 / Financial Literacy / Saving Small Amounts Step by Step",
    "en": "Saving means keeping some money for later instead of spending it all at once. Saving a little again and again can help us reach a small goal. Keep saved money in a safe place with an adult's help.",
    "ur": "بچت کا مطلب ہے سارا پیسہ ایک ہی وقت میں خرچ کرنے کے بجائے کچھ پیسہ بعد کے لیے رکھنا۔ بار بار تھوڑی بچت کرنے سے ہم چھوٹا مقصد حاصل کر سکتے ہیں۔ بچایا ہوا پیسہ کسی بڑے کی مدد سے محفوظ جگہ پر رکھیں۔",
    "pa": "بچت دا مطلب اے سارا پیسہ اکو ویلے خرچ کرن دی تھاں کجھ پیسہ مگروں لئی رکھنا۔ بار بار تھوڑی بچت کرن نال اسیں نکا مقصد حاصل کر سکدے آں۔ بچایا ہویا پیسہ کسے وڈے دی مدد نال محفوظ تھاں تے رکھو۔",
    "example": {
      "en": "Example: Saving a few coins each week can help buy a storybook later.",
      "pa": "مثال: ہر ہفتے کجھ سکے بچان نال مگروں کہانی دی کتاب خریدن وچ مدد مل سکدی اے۔",
      "ur": "مثال: ہر ہفتے چند سکے بچانے سے بعد میں کہانی کی کتاب خریدنے میں مدد مل سکتی ہے۔"
    },
    "check": {
      "en": "What does saving money mean?",
      "pa": "پیسہ بچان دا کی مطلب اے؟",
      "ur": "پیسہ بچانے کا کیا مطلب ہے؟"
    },
    "answerKeys": [
      "saving small amounts step by step"
    ],
    "weakNext": {
      "en": "Revise Saving Small Amounts Step by Step with the example, then try again.",
      "ur": "مثال کے ساتھ Saving Small Amounts Step by Step دوبارہ پڑھیں۔",
      "pa": "مثال نال Saving Small Amounts Step by Step دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Saving Small Amounts Step by Step educational diagram",
      "description": "Age-appropriate educational visual for Saving Small Amounts Step by Step",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-general-knowledge-days-months-and-the-calendar",
    "keys": [
      "days, months, and the calendar",
      "general knowledge"
    ],
    "className": "2",
    "subject": "General Knowledge",
    "chapter": "Time and Seasons",
    "page": "Starter",
    "topic": "Days, Months, and the Calendar",
    "label": "Class 2 / General Knowledge / Days, Months, and the Calendar",
    "en": "A week has seven days, and a year has twelve months. A calendar helps us find dates, plan school days, and remember special days. We can check the calendar to know what day it is today.",
    "ur": "ایک ہفتے میں سات دن ہوتے ہیں اور ایک سال میں بارہ مہینے ہوتے ہیں۔ کیلنڈر ہمیں تاریخیں تلاش کرنے، اسکول کے دنوں کی منصوبہ بندی کرنے اور خاص دن یاد رکھنے میں مدد دیتا ہے۔ ہم کیلنڈر دیکھ کر جان سکتے ہیں کہ آج کون سا دن ہے۔",
    "pa": "اک ہفتے وچ ست دن ہوندے نیں تے اک سال وچ باراں مہینے ہوندے نیں۔ کیلنڈر سانوں تاریخاں لبھن، سکول دے دناں دی منصوبہ بندی کرن تے خاص دن یاد رکھن وچ مدد دیندا اے۔ اسیں کیلنڈر ویکھ کے جان سکدے آں کہ اج کہڑا دن اے۔",
    "example": {
      "en": "Example: If today is Monday, tomorrow will be Tuesday.",
      "pa": "مثال: جے اج پیر اے تے کل منگل ہووے گا۔",
      "ur": "مثال: اگر آج پیر ہے تو کل منگل ہوگا۔"
    },
    "check": {
      "en": "How many days are there in one week?",
      "pa": "اک ہفتے وچ کنے دن ہوندے نیں؟",
      "ur": "ایک ہفتے میں کتنے دن ہوتے ہیں؟"
    },
    "answerKeys": [
      "days, months, and the calendar"
    ],
    "weakNext": {
      "en": "Revise Days, Months, and the Calendar with the example, then try again.",
      "ur": "مثال کے ساتھ Days, Months, and the Calendar دوبارہ پڑھیں۔",
      "pa": "مثال نال Days, Months, and the Calendar دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Days, Months, and the Calendar educational diagram",
      "description": "Age-appropriate educational visual for Days, Months, and the Calendar",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-islamiyat-cleanliness-and-helping-others",
    "keys": [
      "cleanliness and helping others",
      "islamiyat"
    ],
    "className": "2",
    "subject": "Islamiyat",
    "chapter": "Good Character",
    "page": "Starter",
    "topic": "Cleanliness and Helping Others",
    "label": "Class 2 / Islamiyat / Cleanliness and Helping Others",
    "en": "Islam teaches us to keep ourselves and our surroundings clean. We should wash our hands, keep our classroom tidy, and help people who need support. Small kind actions show good character.",
    "ur": "اسلام ہمیں خود کو اور اپنے اردگرد کو صاف رکھنے کی تعلیم دیتا ہے۔ ہمیں اپنے ہاتھ دھونے چاہئیں، اپنی جماعت کو صاف ستھرا رکھنا چاہیے اور ضرورت مند لوگوں کی مدد کرنی چاہیے۔ چھوٹے نیک عمل اچھے اخلاق کو ظاہر کرتے ہیں۔",
    "pa": "اسلام سانوں اپنے آپ نوں تے اپنے آلے دوالے نوں صاف رکھن دی تعلیم دیندا اے۔ سانوں اپنے ہتھ دھونے چاہیدے نیں، اپنی جماعت نوں صاف ستھرا رکھنا چاہیدا اے تے لوڑ مند لوکاں دی مدد کرنی چاہیدی اے۔ نکے چنگے کم چنگے اخلاق وکھاندے نیں۔",
    "example": {
      "en": "Example: Putting litter in the bin keeps the school clean for everyone.",
      "pa": "مثال: کوڑا کوڑے دان وچ پان نال سکول سب لئی صاف رہندا اے۔",
      "ur": "مثال: کوڑا کوڑے دان میں ڈالنے سے اسکول سب کے لیے صاف رہتا ہے۔"
    },
    "check": {
      "en": "What is one way to keep your classroom clean?",
      "pa": "اپنی جماعت نوں صاف رکھن دا اک طریقہ کی اے؟",
      "ur": "اپنی جماعت کو صاف رکھنے کا ایک طریقہ کیا ہے؟"
    },
    "answerKeys": [
      "cleanliness and helping others"
    ],
    "weakNext": {
      "en": "Revise Cleanliness and Helping Others with the example, then try again.",
      "ur": "مثال کے ساتھ Cleanliness and Helping Others دوبارہ پڑھیں۔",
      "pa": "مثال نال Cleanliness and Helping Others دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Cleanliness and Helping Others educational diagram",
      "description": "Age-appropriate educational visual for Cleanliness and Helping Others",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-social-studies-using-a-simple-classroom-map",
    "keys": [
      "using a simple classroom map",
      "social studies"
    ],
    "className": "2",
    "subject": "Social Studies",
    "chapter": "Places and Directions",
    "page": "Starter",
    "topic": "Using a Simple Classroom Map",
    "label": "Class 2 / Social Studies / Using a Simple Classroom Map",
    "en": "A map is a drawing that shows where things are. A classroom map can show the door, board, desks, and windows from above. Maps help us find places and understand directions.",
    "ur": "نقشہ ایک تصویر ہوتی ہے جو دکھاتی ہے کہ چیزیں کہاں ہیں۔ جماعت کا نقشہ دروازہ، تختہ، میزیں اور کھڑکیاں اوپر سے دکھا سکتا ہے۔ نقشے ہمیں جگہیں تلاش کرنے اور سمتوں کو سمجھنے میں مدد دیتے ہیں۔",
    "pa": "نقشہ اک تصویر ہوندی اے جہڑی وکھاندی اے کہ چیزاں کتھے نیں۔ جماعت دا نقشہ بوہا، تختہ، میزاں تے باریاں اتوں وکھا سکدا اے۔ نقشے سانوں تھاواں لبھن تے سمتاں سمجھن وچ مدد دیندے نیں۔",
    "example": {
      "en": "Example: On the map, the board is at the front and the door is on the side.",
      "pa": "مثال: نقشے وچ تختہ سامنے اے تے بوہا اک پاسے اے۔",
      "ur": "مثال: نقشے میں تختہ سامنے ہے اور دروازہ ایک طرف ہے۔"
    },
    "check": {
      "en": "What does a map show us?",
      "pa": "نقشہ سانوں کی وکھاندا اے؟",
      "ur": "نقشہ ہمیں کیا دکھاتا ہے؟"
    },
    "answerKeys": [
      "using a simple classroom map"
    ],
    "weakNext": {
      "en": "Revise Using a Simple Classroom Map with the example, then try again.",
      "ur": "مثال کے ساتھ Using a Simple Classroom Map دوبارہ پڑھیں۔",
      "pa": "مثال نال Using a Simple Classroom Map دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Using a Simple Classroom Map educational diagram",
      "description": "Age-appropriate educational visual for Using a Simple Classroom Map",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-tarbiyat-taking-care-of-our-belongings",
    "keys": [
      "taking care of our belongings",
      "tarbiyat"
    ],
    "className": "2",
    "subject": "Tarbiyat",
    "chapter": "Responsibility",
    "page": "Starter",
    "topic": "Taking Care of Our Belongings",
    "label": "Class 2 / Tarbiyat / Taking Care of Our Belongings",
    "en": "Responsible children take care of their books, bags, and clothes. Put things back in their place after using them. Caring for belongings helps them last longer and keeps our space tidy.",
    "ur": "ذمہ دار بچے اپنی کتابوں، بستوں اور کپڑوں کی دیکھ بھال کرتے ہیں۔ چیزیں استعمال کرنے کے بعد انہیں ان کی جگہ پر واپس رکھیں۔ چیزوں کی دیکھ بھال سے وہ زیادہ عرصہ چلتی ہیں اور ہماری جگہ صاف ستھری رہتی ہے۔",
    "pa": "ذمہ دار بچے اپنیاں کتاباں، بستیاں تے کپڑیاں دی دیکھ بھال کردے نیں۔ چیزاں ورتن مگروں اوہناں نوں اوہناں دی تھاں تے واپس رکھو۔ چیزاں دی دیکھ بھال نال اوہ ودھ چر چلدیاں نیں تے ساڈی تھاں صاف ستھری رہندی اے۔",
    "example": {
      "en": "Example: After reading, place the book neatly on the shelf.",
      "pa": "مثال: پڑھن مگروں کتاب نوں شیلف تے صاف ستھرے انداز وچ رکھو۔",
      "ur": "مثال: پڑھنے کے بعد کتاب کو شیلف پر صاف ستھرے انداز میں رکھیں۔"
    },
    "check": {
      "en": "Where should you put a book after reading it?",
      "pa": "کتاب پڑھن مگروں تہانوں اوہنوں کتھے رکھنا چاہیدا اے؟",
      "ur": "کتاب پڑھنے کے بعد آپ کو اسے کہاں رکھنا چاہیے؟"
    },
    "answerKeys": [
      "taking care of our belongings"
    ],
    "weakNext": {
      "en": "Revise Taking Care of Our Belongings with the example, then try again.",
      "ur": "مثال کے ساتھ Taking Care of Our Belongings دوبارہ پڑھیں۔",
      "pa": "مثال نال Taking Care of Our Belongings دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Taking Care of Our Belongings educational diagram",
      "description": "Age-appropriate educational visual for Taking Care of Our Belongings",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-2-urdu-urdu-naming-words",
    "keys": [
      "urdu naming words",
      "urdu"
    ],
    "className": "2",
    "subject": "Urdu",
    "chapter": "اسم کی پہچان",
    "page": "Starter",
    "topic": "Urdu Naming Words",
    "label": "Class 2 / Urdu / Urdu Naming Words",
    "en": "In Urdu, a naming word is called an ism. Words for people, places, animals, and things are nouns, such as teacher, school, cat, and book. Naming words help us say who or what we are talking about.",
    "ur": "اردو میں نام بتانے والے لفظ کو اسم کہتے ہیں۔ لوگوں، جگہوں، جانوروں اور چیزوں کے نام اسم ہوتے ہیں، جیسے استاد، اسکول، بلی اور کتاب۔ اسم ہمیں بتاتا ہے کہ ہم کس کے یا کس چیز کے بارے میں بات کر رہے ہیں۔",
    "pa": "اردو وچ ناں دسن والے لفظ نوں اسم کہندے نیں۔ لوکاں، تھاواں، جانوراں تے چیزاں دے ناں اسم ہوندے نیں، جیویں استاد، سکول، بلی تے کتاب۔ اسم سانوں دسدا اے کہ اسیں کس دے یا کس چیز بارے گل کر رہے آں۔",
    "example": {
      "en": "Example: In Urdu, kitab is a noun because it names a thing.",
      "pa": "مثال: اردو وچ کتاب اسم اے کیوں جے ایہہ اک چیز دا ناں اے۔",
      "ur": "مثال: اردو میں کتاب اسم ہے کیونکہ یہ ایک چیز کا نام ہے۔"
    },
    "check": {
      "en": "Is the Urdu word billi, meaning cat, a noun?",
      "pa": "کی اردو لفظ بلی اسم اے؟",
      "ur": "کیا اردو لفظ بلی اسم ہے؟"
    },
    "answerKeys": [
      "urdu naming words"
    ],
    "weakNext": {
      "en": "Revise Urdu Naming Words with the example, then try again.",
      "ur": "مثال کے ساتھ Urdu Naming Words دوبارہ پڑھیں۔",
      "pa": "مثال نال Urdu Naming Words دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Urdu Naming Words educational diagram",
      "description": "Age-appropriate educational visual for Urdu Naming Words",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-communication-skills-speaking-in-order-first-next-and-finally",
    "keys": [
      "speaking in order: first, next, and finally",
      "communication skills"
    ],
    "className": "3",
    "subject": "Communication Skills",
    "chapter": "Sharing Ideas Clearly",
    "page": "Starter",
    "topic": "Speaking in Order: First, Next, and Finally",
    "label": "Class 3 / Communication Skills / Speaking in Order: First, Next, and Finally",
    "en": "Clear speaking puts ideas in a helpful order. Words like first, next, and finally show the listener how events or steps follow each other. Speak slowly, face your listeners, and finish with your main point.",
    "ur": "واضح گفتگو خیالات کو مفید ترتیب میں رکھتی ہے۔ پہلے، پھر اور آخر میں جیسے الفاظ سننے والے کو بتاتے ہیں کہ واقعات یا مراحل کس ترتیب سے آتے ہیں۔ آہستہ بولیں، سننے والوں کی طرف دیکھیں اور اپنی اہم بات پر گفتگو ختم کریں۔",
    "pa": "صاف گل بات خیالاں نوں فائدے والی ترتیب وچ رکھدی اے۔ پہلاں، فیر تے آخر وچ جہے لفظ سُنن والے نوں دسدے نیں کہ واقعے یا مرحلے کس ترتیب نال آندے نیں۔ ہولی بولو، سُنن والیاں ول ویکھو تے اپنی اہم گل تے گل بات مکاؤ۔",
    "example": {
      "en": "Example: First we planted the seed, next we watered it, and finally a leaf appeared.",
      "pa": "مثال: پہلاں اسیں بیج بویا، فیر اوہنوں پانی دتا تے آخر وچ اک پتا نکلیا۔",
      "ur": "مثال: پہلے ہم نے بیج بویا، پھر اسے پانی دیا اور آخر میں ایک پتا نکلا۔"
    },
    "check": {
      "en": "Which words help you show the order of steps?",
      "pa": "کہڑے لفظ مرحلےآں دی ترتیب وکھان وچ مدد دیندے نیں؟",
      "ur": "کون سے الفاظ مراحل کی ترتیب دکھانے میں مدد دیتے ہیں؟"
    },
    "answerKeys": [
      "speaking in order: first, next, and finally"
    ],
    "weakNext": {
      "en": "Revise Speaking in Order: First, Next, and Finally with the example, then try again.",
      "ur": "مثال کے ساتھ Speaking in Order: First, Next, and Finally دوبارہ پڑھیں۔",
      "pa": "مثال نال Speaking in Order: First, Next, and Finally دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Speaking in Order: First, Next, and Finally educational diagram",
      "description": "Age-appropriate educational visual for Speaking in Order: First, Next, and Finally",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-computer-files-and-folders",
    "keys": [
      "files and folders",
      "computer"
    ],
    "className": "3",
    "subject": "Computer",
    "chapter": "Organising Work",
    "page": "Starter",
    "topic": "Files and Folders",
    "label": "Class 3 / Computer / Files and Folders",
    "en": "A file stores work such as a drawing, story, or picture. A folder is like a box that keeps related files together. Giving files clear names makes them easier to find later.",
    "ur": "فائل میں ڈرائنگ، کہانی یا تصویر جیسا کام محفوظ ہوتا ہے۔ فولڈر ایک ڈبے کی طرح ہوتا ہے جو متعلقہ فائلوں کو ایک ساتھ رکھتا ہے۔ فائلوں کو واضح نام دینے سے انہیں بعد میں تلاش کرنا آسان ہو جاتا ہے۔",
    "pa": "فائل وچ ڈرائنگ، کہانی یا تصویر جہیا کم محفوظ ہوندا اے۔ فولڈر اک ڈبے وانگ ہوندا اے جہڑا متعلقہ فائلاں نوں اکٹھیاں رکھدا اے۔ فائلاں نوں صاف ناں دین نال اوہناں نوں مگروں لبھنا آسان ہو جاندا اے۔",
    "example": {
      "en": "Example: A folder called My Stories can hold three story files.",
      "pa": "مثال: میریاں کہانیاں ناں والے فولڈر وچ تن کہانیاں دیاں فائلاں رکھیاں جا سکدیاں نیں۔",
      "ur": "مثال: میری کہانیاں نامی فولڈر میں تین کہانیوں کی فائلیں رکھی جا سکتی ہیں۔"
    },
    "check": {
      "en": "What is the difference between a file and a folder?",
      "pa": "فائل تے فولڈر وچ کی فرق اے؟",
      "ur": "فائل اور فولڈر میں کیا فرق ہے؟"
    },
    "answerKeys": [
      "files and folders"
    ],
    "weakNext": {
      "en": "Revise Files and Folders with the example, then try again.",
      "ur": "مثال کے ساتھ Files and Folders دوبارہ پڑھیں۔",
      "pa": "مثال نال Files and Folders دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Files and Folders educational diagram",
      "description": "Age-appropriate educational visual for Files and Folders",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-current-affairs-facts-opinions-and-comparing-sources",
    "keys": [
      "facts, opinions, and comparing sources",
      "current affairs"
    ],
    "className": "3",
    "subject": "Current Affairs",
    "chapter": "Checking Information",
    "page": "Starter",
    "topic": "Facts, Opinions, and Comparing Sources",
    "label": "Class 3 / Current Affairs / Facts, Opinions, and Comparing Sources",
    "en": "A fact can be checked, but an opinion shows what someone thinks or feels. When news is important, compare it with another trusted source and check the date. If sources disagree, wait and ask a trusted adult before sharing.",
    "ur": "حقیقت کو جانچا جا سکتا ہے، لیکن رائے ظاہر کرتی ہے کہ کوئی کیا سوچتا یا محسوس کرتا ہے۔ جب خبر اہم ہو تو اسے کسی اور بھروسے والے ذریعے سے ملائیں اور تاریخ دیکھیں۔ اگر ذرائع متفق نہ ہوں تو بانٹنے سے پہلے انتظار کریں اور کسی بھروسے والے بڑے سے پوچھیں۔",
    "pa": "حقیقت نوں جانچیا جا سکدا اے، پر رائے وکھاندی اے کہ کوئی کی سوچدا یا محسوس کردا اے۔ جدوں خبر اہم ہووے تے اوہنوں کسے ہور بھروسے والے ذریعے نال ملاؤ تے تاریخ ویکھو۔ جے ذریعے متفق نہ ہون تے ونڈن توں پہلاں انتظار کرو تے کسے بھروسے والے وڈے کولوں پچھو۔",
    "example": {
      "en": "Example: The match starts at four is a fact, while it will be the best match is an opinion.",
      "pa": "مثال: میچ چار بجے شروع ہووے گا حقیقت اے، جد کہ ایہہ سب توں چنگا میچ ہووے گا رائے اے۔",
      "ur": "مثال: میچ چار بجے شروع ہوگا حقیقت ہے، جبکہ یہ بہترین میچ ہوگا رائے ہے۔"
    },
    "check": {
      "en": "How is a fact different from an opinion?",
      "pa": "حقیقت رائے توں کس طرح وکھری اے؟",
      "ur": "حقیقت رائے سے کس طرح مختلف ہے؟"
    },
    "answerKeys": [
      "facts, opinions, and comparing sources"
    ],
    "weakNext": {
      "en": "Revise Facts, Opinions, and Comparing Sources with the example, then try again.",
      "ur": "مثال کے ساتھ Facts, Opinions, and Comparing Sources دوبارہ پڑھیں۔",
      "pa": "مثال نال Facts, Opinions, and Comparing Sources دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Facts, Opinions, and Comparing Sources educational diagram",
      "description": "Age-appropriate educational visual for Facts, Opinions, and Comparing Sources",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-digital-literacy-thinking-before-clicking",
    "keys": [
      "thinking before clicking",
      "digital literacy"
    ],
    "className": "3",
    "subject": "Digital Literacy",
    "chapter": "Passwords and Links",
    "page": "Starter",
    "topic": "Thinking Before Clicking",
    "label": "Class 3 / Digital Literacy / Thinking Before Clicking",
    "en": "A password is a secret that protects an account, so it should not be shared with friends. Unexpected links and messages may try to trick us into clicking. Pause, do not click, and show the message to a trusted adult.",
    "ur": "پاس ورڈ ایک راز ہوتا ہے جو اکاؤنٹ کی حفاظت کرتا ہے، اس لیے اسے دوستوں کے ساتھ نہیں بانٹنا چاہیے۔ غیر متوقع لنک اور پیغامات ہمیں کلک کرنے کے لیے دھوکا دینے کی کوشش کر سکتے ہیں۔ رک جائیں، کلک نہ کریں اور پیغام کسی بھروسے والے بڑے کو دکھائیں۔",
    "pa": "پاس ورڈ اک راز ہوندا اے جہڑا اکاؤنٹ دی حفاظت کردا اے، ایس لئی اوہنوں دوستاں نال نہیں ونڈنا چاہیدا۔ غیر متوقع لنک تے پیغام سانوں کلک کرن لئی دھوکا دین دی کوشش کر سکدے نیں۔ رک جاؤ، کلک نہ کرو تے پیغام کسے بھروسے والے وڈے نوں وکھاؤ۔",
    "example": {
      "en": "Example: A message promising a free prize for clicking quickly should be shown to an adult.",
      "pa": "مثال: چھیتی کلک کرن تے مفت انعام دا وعدہ کرن والا پیغام کسے وڈے نوں وکھانا چاہیدا اے۔",
      "ur": "مثال: جلدی کلک کرنے پر مفت انعام کا وعدہ کرنے والا پیغام کسی بڑے کو دکھانا چاہیے۔"
    },
    "check": {
      "en": "What should you do when an unexpected link asks you to click quickly?",
      "pa": "جدوں کوئی غیر متوقع لنک تہانوں چھیتی کلک کرن نوں کہے تے تہانوں کی کرنا چاہیدا اے؟",
      "ur": "جب کوئی غیر متوقع لنک آپ کو جلدی کلک کرنے کو کہے تو آپ کو کیا کرنا چاہیے؟"
    },
    "answerKeys": [
      "thinking before clicking"
    ],
    "weakNext": {
      "en": "Revise Thinking Before Clicking with the example, then try again.",
      "ur": "مثال کے ساتھ Thinking Before Clicking دوبارہ پڑھیں۔",
      "pa": "مثال نال Thinking Before Clicking دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Thinking Before Clicking educational diagram",
      "description": "Age-appropriate educational visual for Thinking Before Clicking",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-english-verbs-in-the-present-and-past",
    "keys": [
      "verbs in the present and past",
      "english"
    ],
    "className": "3",
    "subject": "English",
    "chapter": "Action Words",
    "page": "Starter",
    "topic": "Verbs in the Present and Past",
    "label": "Class 3 / English / Verbs in the Present and Past",
    "en": "A verb is an action word, such as run, read, or jump. Present-tense verbs tell what happens now, and past-tense verbs tell what already happened. For many verbs, we add ed to make the past form.",
    "ur": "فعل عمل بتانے والا لفظ ہوتا ہے، جیسے دوڑنا، پڑھنا یا کودنا۔ حال کے فعل بتاتے ہیں کہ اب کیا ہو رہا ہے اور ماضی کے فعل بتاتے ہیں کہ پہلے کیا ہو چکا ہے۔ بہت سے افعال کی ماضی شکل بنانے کے لیے ہم ed شامل کرتے ہیں۔",
    "pa": "فعل کم دسن والا لفظ ہوندا اے، جیویں دوڑنا، پڑھنا یا کودنا۔ حال دے فعل دسدے نیں کہ ہن کی ہو رہیا اے تے ماضی دے فعل دسدے نیں کہ پہلاں کی ہو چکیا اے۔ بہت سارے فعلاں دی ماضی شکل بنان لئی اسیں ed شامل کردے آں۔",
    "example": {
      "en": "Example: Today we play outside, but yesterday we played inside.",
      "pa": "مثال: اج اسیں باہر کھیڈدے آں، پر کل اسیں اندر کھیڈے ساں۔",
      "ur": "مثال: آج ہم باہر کھیلتے ہیں، لیکن کل ہم اندر کھیلے تھے۔"
    },
    "check": {
      "en": "What is the past form of the verb jump?",
      "pa": "فعل jump دی ماضی شکل کی اے؟",
      "ur": "فعل jump کی ماضی شکل کیا ہے؟"
    },
    "answerKeys": [
      "verbs in the present and past"
    ],
    "weakNext": {
      "en": "Revise Verbs in the Present and Past with the example, then try again.",
      "ur": "مثال کے ساتھ Verbs in the Present and Past دوبارہ پڑھیں۔",
      "pa": "مثال نال Verbs in the Present and Past دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Verbs in the Present and Past educational diagram",
      "description": "Age-appropriate educational visual for Verbs in the Present and Past",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-english-linguistics-prefixes-and-suffixes",
    "keys": [
      "prefixes and suffixes",
      "english linguistics"
    ],
    "className": "3",
    "subject": "English Linguistics",
    "chapter": "Building Words",
    "page": "Starter",
    "topic": "Prefixes and Suffixes",
    "label": "Class 3 / English Linguistics / Prefixes and Suffixes",
    "en": "A prefix is added to the beginning of a word, and a suffix is added to the end. The prefix un can mean not, as in unhappy, while the suffix ful can mean full of, as in helpful. These parts help us guess the meanings of new words.",
    "ur": "سابقہ لفظ کے شروع میں شامل کیا جاتا ہے اور لاحقہ لفظ کے آخر میں شامل کیا جاتا ہے۔ سابقہ un کا مطلب نہیں ہو سکتا ہے، جیسے unhappy میں، جبکہ لاحقہ ful کا مطلب بھرا ہوا ہو سکتا ہے، جیسے helpful میں۔ یہ حصے نئے الفاظ کے معنی سمجھنے میں ہماری مدد کرتے ہیں۔",
    "pa": "سابقہ لفظ دے شروع وچ شامل کیتا جاندا اے تے لاحقہ لفظ دے آخر وچ شامل کیتا جاندا اے۔ سابقہ un دا مطلب نہیں ہو سکدا اے، جیویں unhappy وچ، جد کہ لاحقہ ful دا مطلب بھریا ہویا ہو سکدا اے، جیویں helpful وچ۔ ایہہ حصے نویں لفظاں دے معنی سمجھن وچ ساڈی مدد کردے نیں۔",
    "example": {
      "en": "Example: Careful means full of care because it ends with ful.",
      "pa": "مثال: Careful دا مطلب احتیاط نال بھریا ہویا اے کیوں جے ایہہ ful تے مکدا اے۔",
      "ur": "مثال: Careful کا مطلب احتیاط سے بھرا ہوا ہے کیونکہ یہ ful پر ختم ہوتا ہے۔"
    },
    "check": {
      "en": "Is un in unhappy a prefix or a suffix?",
      "pa": "unhappy وچ un سابقہ اے یا لاحقہ؟",
      "ur": "unhappy میں un سابقہ ہے یا لاحقہ؟"
    },
    "answerKeys": [
      "prefixes and suffixes"
    ],
    "weakNext": {
      "en": "Revise Prefixes and Suffixes with the example, then try again.",
      "ur": "مثال کے ساتھ Prefixes and Suffixes دوبارہ پڑھیں۔",
      "pa": "مثال نال Prefixes and Suffixes دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Prefixes and Suffixes educational diagram",
      "description": "Age-appropriate educational visual for Prefixes and Suffixes",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-financial-literacy-spend-save-and-share",
    "keys": [
      "spend, save, and share",
      "financial literacy"
    ],
    "className": "3",
    "subject": "Financial Literacy",
    "chapter": "Planning Money",
    "page": "Starter",
    "topic": "Spend, Save, and Share",
    "label": "Class 3 / Financial Literacy / Spend, Save, and Share",
    "en": "A simple money plan can divide money into spending, saving, and sharing. Spending covers things we choose now, saving keeps money for later, and sharing helps others. Planning before spending helps us make thoughtful choices.",
    "ur": "پیسے کا سادہ منصوبہ پیسے کو خرچ، بچت اور بانٹنے میں تقسیم کر سکتا ہے۔ خرچ ان چیزوں کے لیے ہوتا ہے جو ہم اب منتخب کرتے ہیں، بچت پیسہ بعد کے لیے رکھتی ہے اور بانٹنا دوسروں کی مدد کرتا ہے۔ خرچ کرنے سے پہلے منصوبہ بندی ہمیں سوچ سمجھ کر انتخاب کرنے میں مدد دیتی ہے۔",
    "pa": "پیسے دا سادہ منصوبہ پیسے نوں خرچ، بچت تے ونڈن وچ ونڈ سکدا اے۔ خرچ اوہناں چیزاں لئی ہوندا اے جہڑیاں اسیں ہن چُندے آں، بچت پیسہ مگروں لئی رکھدی اے تے ونڈنا دوجیاں دی مدد کردا اے۔ خرچ کرن توں پہلاں منصوبہ بندی سانوں سوچ سمجھ کے چنن وچ مدد دیندی اے۔",
    "example": {
      "en": "Example: From ten rupees, a child might spend five, save three, and share two.",
      "pa": "مثال: دس روپیاں وچوں بچہ پنج خرچ کر سکدا اے، تن بچا سکدا اے تے دو ونڈ سکدا اے۔",
      "ur": "مثال: دس روپوں میں سے بچہ پانچ خرچ کر سکتا ہے، تین بچا سکتا ہے اور دو بانٹ سکتا ہے۔"
    },
    "check": {
      "en": "What are the three parts of this simple money plan?",
      "pa": "ایس سادہ مالی منصوبے دے تن حصے کہڑے نیں؟",
      "ur": "اس سادہ مالی منصوبے کے تین حصے کون سے ہیں؟"
    },
    "answerKeys": [
      "spend, save, and share"
    ],
    "weakNext": {
      "en": "Revise Spend, Save, and Share with the example, then try again.",
      "ur": "مثال کے ساتھ Spend, Save, and Share دوبارہ پڑھیں۔",
      "pa": "مثال نال Spend, Save, and Share دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Spend, Save, and Share educational diagram",
      "description": "Age-appropriate educational visual for Spend, Save, and Share",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-general-knowledge-the-sun-earth-and-moon",
    "keys": [
      "the sun, earth, and moon",
      "general knowledge"
    ],
    "className": "3",
    "subject": "General Knowledge",
    "chapter": "Earth and Space",
    "page": "Starter",
    "topic": "The Sun, Earth, and Moon",
    "label": "Class 3 / General Knowledge / The Sun, Earth, and Moon",
    "en": "The Sun is a star that gives Earth light and warmth. Earth travels around the Sun, and the Moon travels around Earth. The Moon does not make its own light; it reflects sunlight.",
    "ur": "سورج ایک ستارہ ہے جو زمین کو روشنی اور گرمی دیتا ہے۔ زمین سورج کے گرد گھومتی ہے اور چاند زمین کے گرد گھومتا ہے۔ چاند اپنی روشنی خود نہیں بناتا؛ وہ سورج کی روشنی کو منعکس کرتا ہے۔",
    "pa": "سورج اک ستارہ اے جہڑا زمین نوں روشنی تے گرمی دیندا اے۔ زمین سورج دے آلے دوالے گھمدی اے تے چن زمین دے آلے دوالے گھمدا اے۔ چن اپنی روشنی آپ نہیں بناندا؛ اوہ سورج دی روشنی نوں منعکس کردا اے۔",
    "example": {
      "en": "Example: At night, we may see the Moon shining because sunlight reaches it.",
      "pa": "مثال: رات نوں اسیں چن نوں چمکدا ویکھ سکدے آں کیوں جے سورج دی روشنی اوہدے تک اپڑدی اے۔",
      "ur": "مثال: رات کو ہم چاند کو چمکتا دیکھ سکتے ہیں کیونکہ سورج کی روشنی اس تک پہنچتی ہے۔"
    },
    "check": {
      "en": "Does the Moon make its own light?",
      "pa": "کی چن اپنی روشنی آپ بناندا اے؟",
      "ur": "کیا چاند اپنی روشنی خود بناتا ہے؟"
    },
    "answerKeys": [
      "the sun, earth, and moon"
    ],
    "weakNext": {
      "en": "Revise The Sun, Earth, and Moon with the example, then try again.",
      "ur": "مثال کے ساتھ The Sun, Earth, and Moon دوبارہ پڑھیں۔",
      "pa": "مثال نال The Sun, Earth, and Moon دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "The Sun, Earth, and Moon educational diagram",
      "description": "Age-appropriate educational visual for The Sun, Earth, and Moon",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-tarbiyat-solving-disagreements-calmly",
    "keys": [
      "solving disagreements calmly",
      "tarbiyat"
    ],
    "className": "3",
    "subject": "Tarbiyat",
    "chapter": "Understanding Feelings",
    "page": "Starter",
    "topic": "Solving Disagreements Calmly",
    "label": "Class 3 / Tarbiyat / Solving Disagreements Calmly",
    "en": "People sometimes disagree, but we can still speak respectfully. Listen to the other person, explain your feelings without blaming, and look for a fair solution. If voices become too loud, take a pause and ask an adult for help.",
    "ur": "لوگ کبھی کبھی اختلاف کرتے ہیں، لیکن ہم پھر بھی عزت سے بات کر سکتے ہیں۔ دوسرے شخص کی بات سنیں، الزام لگائے بغیر اپنے جذبات بتائیں اور منصفانہ حل تلاش کریں۔ اگر آوازیں بہت بلند ہو جائیں تو رک جائیں اور کسی بڑے سے مدد مانگیں۔",
    "pa": "لوک کدی کدی اختلاف کردے نیں، پر اسیں فیر وی عزت نال گل کر سکدے آں۔ دوجے بندے دی گل سُنو، الزام لائے بغیر اپنے جذبات دسو تے انصاف والا حل لبھو۔ جے آوازاں بہت اُچیاں ہو جان تے رک جاؤ تے کسے وڈے کولوں مدد منگو۔",
    "example": {
      "en": "Example: Two friends can take turns using a ball instead of arguing over it.",
      "pa": "مثال: دو دوست گیند تے لڑن دی تھاں واری واری اوہنوں ورت سکدے نیں۔",
      "ur": "مثال: دو دوست گیند پر جھگڑنے کے بجائے باری باری اسے استعمال کر سکتے ہیں۔"
    },
    "check": {
      "en": "What can you do when a disagreement becomes too loud?",
      "pa": "جدوں اختلاف بہت اُچی آواز وچ ہون لگے تے تسیں کی کر سکدے او؟",
      "ur": "جب اختلاف بہت بلند آواز میں ہونے لگے تو آپ کیا کر سکتے ہیں؟"
    },
    "answerKeys": [
      "solving disagreements calmly"
    ],
    "weakNext": {
      "en": "Revise Solving Disagreements Calmly with the example, then try again.",
      "ur": "مثال کے ساتھ Solving Disagreements Calmly دوبارہ پڑھیں۔",
      "pa": "مثال نال Solving Disagreements Calmly دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Solving Disagreements Calmly educational diagram",
      "description": "Age-appropriate educational visual for Solving Disagreements Calmly",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-3-urdu-making-complete-urdu-sentences",
    "keys": [
      "making complete urdu sentences",
      "urdu"
    ],
    "className": "3",
    "subject": "Urdu",
    "chapter": "جملہ سازی",
    "page": "Starter",
    "topic": "Making Complete Urdu Sentences",
    "label": "Class 3 / Urdu / Making Complete Urdu Sentences",
    "en": "A complete Urdu sentence gives a full meaning and usually ends with a full stop. It tells who does something and what happens, as in the sentence meaning The child reads a book. Adding clear words makes the sentence easier to understand.",
    "ur": "مکمل اردو جملہ پورا مطلب دیتا ہے اور عام طور پر ختمے پر ختم ہوتا ہے۔ یہ بتاتا ہے کہ کون کچھ کرتا ہے اور کیا ہوتا ہے، جیسے بچہ کتاب پڑھتا ہے۔ واضح الفاظ شامل کرنے سے جملہ سمجھنا آسان ہو جاتا ہے۔",
    "pa": "مکمل اردو جملہ پورا مطلب دیندا اے تے عام طور تے ختمے تے مکدا اے۔ ایہہ دسدا اے کہ کون کجھ کردا اے تے کی ہوندا اے، جیویں بچہ کتاب پڑھدا اے۔ صاف لفظ شامل کرن نال جملہ سمجھنا آسان ہو جاندا اے۔",
    "example": {
      "en": "Example: The Urdu sentence meaning Sara writes neatly is a complete sentence.",
      "pa": "مثال: سارہ صاف لکھدی اے اک مکمل جملہ اے۔",
      "ur": "مثال: سارہ صاف لکھتی ہے ایک مکمل جملہ ہے۔"
    },
    "check": {
      "en": "What does a complete sentence give us?",
      "pa": "مکمل جملہ سانوں کی دیندا اے؟",
      "ur": "مکمل جملہ ہمیں کیا دیتا ہے؟"
    },
    "answerKeys": [
      "making complete urdu sentences"
    ],
    "weakNext": {
      "en": "Revise Making Complete Urdu Sentences with the example, then try again.",
      "ur": "مثال کے ساتھ Making Complete Urdu Sentences دوبارہ پڑھیں۔",
      "pa": "مثال نال Making Complete Urdu Sentences دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Making Complete Urdu Sentences educational diagram",
      "description": "Age-appropriate educational visual for Making Complete Urdu Sentences",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-communication-skills-listening-carefully-and-replying-politely",
    "keys": [
      "listening carefully and replying politely",
      "communication skills"
    ],
    "className": "4",
    "subject": "Communication Skills",
    "chapter": "Speaking and Listening",
    "page": "Starter",
    "topic": "Listening Carefully and Replying Politely",
    "label": "Class 4 / Communication Skills / Listening Carefully and Replying Politely",
    "en": "Good communication begins with listening without interrupting. Look at the speaker, understand the main idea, and then reply in a calm and polite voice. Asking a short question can show that you were listening carefully.",
    "ur": "اچھی گفتگو کی ابتدا بغیر ٹوکے سننے سے ہوتی ہے۔ بولنے والے کی طرف دیکھیں، اصل بات سمجھیں اور پھر پرسکون اور شائستہ آواز میں جواب دیں۔ چھوٹا سا سوال پوچھنا ظاہر کرتا ہے کہ آپ نے توجہ سے سنا۔",
    "pa": "چنگی گل بات دی شروعات بغیر ٹوکے سنن توں ہوندی اے۔ بولن والے ول ویکھو، اصل گل سمجھو تے فیر ٹھنڈی تے شائستہ آواز وچ جواب دیو۔ نکا جیا سوال پچھنا دسدا اے کہ تسیں دھیان نال سنیا۔",
    "example": {
      "en": "Example: A friend says, 'I lost my pencil.' You reply, 'I am sorry. Would you like to borrow mine?'",
      "pa": "مثال: دوست آکھدا اے، ’میری پنسل گم ہو گئی۔‘ تسیں جواب دیندے او، ’افسوس ہویا۔ کی تسیں میری پنسل لینا چاہو گے؟‘",
      "ur": "مثال: دوست کہتا ہے، ’میری پنسل گم ہو گئی۔‘ آپ جواب دیتے ہیں، ’افسوس ہوا۔ کیا آپ میری پنسل لینا چاہیں گے؟‘"
    },
    "check": {
      "en": "Why should we listen before we reply?",
      "pa": "سانوں جواب دین توں پہلاں کیوں سننا چاہیدا اے؟",
      "ur": "ہمیں جواب دینے سے پہلے کیوں سننا چاہیے؟"
    },
    "answerKeys": [
      "listening carefully and replying politely"
    ],
    "weakNext": {
      "en": "Revise Listening Carefully and Replying Politely with the example, then try again.",
      "ur": "مثال کے ساتھ Listening Carefully and Replying Politely دوبارہ پڑھیں۔",
      "pa": "مثال نال Listening Carefully and Replying Politely دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Listening Carefully and Replying Politely educational diagram",
      "description": "Age-appropriate educational visual for Listening Carefully and Replying Politely",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-computer-input-and-output-devices",
    "keys": [
      "input and output devices",
      "computer"
    ],
    "className": "4",
    "subject": "Computer",
    "chapter": "Computer Parts",
    "page": "Starter",
    "topic": "Input and Output Devices",
    "label": "Class 4 / Computer / Input and Output Devices",
    "en": "Input devices send information into a computer, such as a keyboard, mouse, and microphone. Output devices show or play information from the computer, such as a monitor, printer, and speaker. Some devices, like a touchscreen, can do both jobs.",
    "ur": "ان پٹ آلات کمپیوٹر میں معلومات بھیجتے ہیں، جیسے کی بورڈ، ماؤس اور مائیکروفون۔ آؤٹ پٹ آلات کمپیوٹر کی معلومات دکھاتے یا سناتے ہیں، جیسے مانیٹر، پرنٹر اور اسپیکر۔ ٹچ اسکرین جیسے بعض آلات دونوں کام کر سکتے ہیں۔",
    "pa": "ان پٹ آلے کمپیوٹر وچ معلومات گھلدے نیں، جیویں کی بورڈ، ماؤس تے مائیکروفون۔ آؤٹ پٹ آلے کمپیوٹر دی معلومات وکھاندے یا سناندے نیں، جیویں مانیٹر، پرنٹر تے اسپیکر۔ ٹچ اسکرین ورگے کجھ آلے دوویں کم کر سکدے نیں۔",
    "example": {
      "en": "Example: You type with a keyboard, and the letters appear on the monitor.",
      "pa": "مثال: تسیں کی بورڈ نال لکھدے او تے اکھر مانیٹر اتے نظر آندے نیں۔",
      "ur": "مثال: آپ کی بورڈ سے لکھتے ہیں اور حروف مانیٹر پر نظر آتے ہیں۔"
    },
    "check": {
      "en": "Is a printer an input device or an output device?",
      "pa": "پرنٹر ان پٹ آلہ اے یا آؤٹ پٹ آلہ؟",
      "ur": "پرنٹر ان پٹ آلہ ہے یا آؤٹ پٹ آلہ؟"
    },
    "answerKeys": [
      "input and output devices"
    ],
    "weakNext": {
      "en": "Revise Input and Output Devices with the example, then try again.",
      "ur": "مثال کے ساتھ Input and Output Devices دوبارہ پڑھیں۔",
      "pa": "مثال نال Input and Output Devices دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Input and Output Devices educational diagram",
      "description": "Age-appropriate educational visual for Input and Output Devices",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-current-affairs-reading-a-news-headline-carefully",
    "keys": [
      "reading a news headline carefully",
      "current affairs"
    ],
    "className": "4",
    "subject": "Current Affairs",
    "chapter": "Understanding News",
    "page": "Starter",
    "topic": "Reading a News Headline Carefully",
    "label": "Class 4 / Current Affairs / Reading a News Headline Carefully",
    "en": "A headline gives the main idea of a news story in a few words. Before believing or sharing news, check who wrote it, when it was published, and whether another trusted source says the same thing. Never share a story only because its headline looks exciting.",
    "ur": "سرخی چند الفاظ میں خبر کا اصل خیال بتاتی ہے۔ خبر پر یقین کرنے یا آگے بھیجنے سے پہلے دیکھیں کہ اسے کس نے لکھا، کب شائع ہوئی اور کیا کوئی دوسرا قابلِ اعتماد ذریعہ بھی یہی کہتا ہے۔ صرف دلچسپ سرخی دیکھ کر خبر آگے نہ بھیجیں۔",
    "pa": "سرخی کجھ لفظاں وچ خبر دا اصل خیال دسدی اے۔ خبر اتے یقین کرن یا اگے گھلن توں پہلاں ویکھو کہ اوہنوں کنے لکھیا، کدوں چھپی تے کی کوئی دوجا بھروسے والا ذریعہ وی ایہو آکھدا اے۔ صرف دلچسپ سرخی ویکھ کے خبر اگے نہ گھلو۔",
    "example": {
      "en": "Example: If a message says school is closed, check the school notice or ask a teacher before sharing it.",
      "pa": "مثال: جے پیغام وچ سکول بند ہون دی خبر ہووے تے اگے گھلن توں پہلاں سکول دا نوٹس ویکھو یا استاد کولوں پچھو۔",
      "ur": "مثال: اگر پیغام میں اسکول بند ہونے کی خبر ہو تو آگے بھیجنے سے پہلے اسکول کا نوٹس دیکھیں یا استاد سے پوچھیں۔"
    },
    "check": {
      "en": "What three things should you check before sharing news?",
      "pa": "خبر اگے گھلن توں پہلاں کہڑیاں تن گلاں ویکھنیاں چاہیدیاں نیں؟",
      "ur": "خبر آگے بھیجنے سے پہلے کون سی تین باتیں دیکھنی چاہئیں؟"
    },
    "answerKeys": [
      "reading a news headline carefully"
    ],
    "weakNext": {
      "en": "Revise Reading a News Headline Carefully with the example, then try again.",
      "ur": "مثال کے ساتھ Reading a News Headline Carefully دوبارہ پڑھیں۔",
      "pa": "مثال نال Reading a News Headline Carefully دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Reading a News Headline Carefully educational diagram",
      "description": "Age-appropriate educational visual for Reading a News Headline Carefully",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-digital-literacy-keeping-passwords-and-private-information-safe",
    "keys": [
      "keeping passwords and private information safe",
      "digital literacy"
    ],
    "className": "4",
    "subject": "Digital Literacy",
    "chapter": "Staying Safe Online",
    "page": "Starter",
    "topic": "Keeping Passwords and Private Information Safe",
    "label": "Class 4 / Digital Literacy / Keeping Passwords and Private Information Safe",
    "en": "A password is like a key to your account and should not be shared with friends. Use a long password that is hard for others to guess, and tell a trusted adult if a website asks for private information. Log out when you finish using a shared device.",
    "ur": "پاس ورڈ آپ کے اکاؤنٹ کی چابی کی طرح ہے اور اسے دوستوں کو نہیں بتانا چاہیے۔ لمبا پاس ورڈ رکھیں جس کا اندازہ لگانا مشکل ہو، اور اگر کوئی ویب سائٹ نجی معلومات مانگے تو قابلِ اعتماد بڑے کو بتائیں۔ مشترکہ آلہ استعمال کرنے کے بعد لاگ آؤٹ کریں۔",
    "pa": "پاس ورڈ تہاڈے اکاؤنٹ دی چابی وانگ اے تے اوہنوں دوستاں نوں نہیں دسنا چاہیدا۔ لمبا پاس ورڈ رکھو جیہدا اندازہ لانا اوکھا ہووے، تے جے کوئی ویب سائٹ نجی معلومات منگے تے بھروسے والے وڈے نوں دسو۔ سانجھا آلہ ورتن مگروں لاگ آؤٹ کرو۔",
    "example": {
      "en": "Example: Do not use your name or birthday as a password because others may guess it easily.",
      "pa": "مثال: اپنا ناں یا جم دن پاس ورڈ نہ بناؤ کیوں جے دوجے اوہدا سوکھا اندازہ لا سکدے نیں۔",
      "ur": "مثال: اپنا نام یا تاریخِ پیدائش پاس ورڈ نہ بنائیں کیونکہ دوسرے اس کا آسانی سے اندازہ لگا سکتے ہیں۔"
    },
    "check": {
      "en": "Who should you tell if a website asks for private information?",
      "pa": "جے کوئی ویب سائٹ نجی معلومات منگے تے کنوں دسنا چاہیدا اے؟",
      "ur": "اگر کوئی ویب سائٹ نجی معلومات مانگے تو کس کو بتانا چاہیے؟"
    },
    "answerKeys": [
      "keeping passwords and private information safe"
    ],
    "weakNext": {
      "en": "Revise Keeping Passwords and Private Information Safe with the example, then try again.",
      "ur": "مثال کے ساتھ Keeping Passwords and Private Information Safe دوبارہ پڑھیں۔",
      "pa": "مثال نال Keeping Passwords and Private Information Safe دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Keeping Passwords and Private Information Safe educational diagram",
      "description": "Age-appropriate educational visual for Keeping Passwords and Private Information Safe",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-english-linguistics-nouns-verbs-and-adjectives",
    "keys": [
      "nouns, verbs, and adjectives",
      "english linguistics"
    ],
    "className": "4",
    "subject": "English Linguistics",
    "chapter": "Parts of Speech",
    "page": "Starter",
    "topic": "Nouns, Verbs, and Adjectives",
    "label": "Class 4 / English Linguistics / Nouns, Verbs, and Adjectives",
    "en": "A noun names a person, place, animal, or thing. A verb shows an action, and an adjective describes a noun. Finding these words helps us understand and build clear sentences.",
    "ur": "اسم کسی شخص، جگہ، جانور یا چیز کا نام ہوتا ہے۔ فعل کوئی کام ظاہر کرتا ہے اور صفت اسم کی خوبی بیان کرتی ہے۔ ان الفاظ کو پہچاننے سے واضح جملے سمجھنے اور بنانے میں مدد ملتی ہے۔",
    "pa": "اسم کسے بندے، تھاں، جانور یا چیز دا ناں ہوندا اے۔ فعل کوئی کم دسدا اے تے صفت اسم دی خوبی بیان کردی اے۔ ایہناں لفظاں نوں پچھانن نال صاف جملے سمجھن تے بنان وچ مدد ملدی اے۔",
    "example": {
      "en": "Example: In 'The small cat runs,' cat is a noun, runs is a verb, and small is an adjective.",
      "pa": "مثال: ’نکی بلی دوڑدی اے‘ وچ بلی اسم، دوڑدی اے فعل تے نکی صفت اے۔",
      "ur": "مثال: ’چھوٹی بلی دوڑتی ہے‘ میں بلی اسم، دوڑتی ہے فعل اور چھوٹی صفت ہے۔"
    },
    "check": {
      "en": "In 'The tall boy jumps,' which word is the verb?",
      "pa": "’لمبا منڈا ٹپدا اے‘ وچ فعل کہڑا لفظ اے؟",
      "ur": "’لمبا لڑکا کودتا ہے‘ میں فعل کون سا لفظ ہے؟"
    },
    "answerKeys": [
      "nouns, verbs, and adjectives"
    ],
    "weakNext": {
      "en": "Revise Nouns, Verbs, and Adjectives with the example, then try again.",
      "ur": "مثال کے ساتھ Nouns, Verbs, and Adjectives دوبارہ پڑھیں۔",
      "pa": "مثال نال Nouns, Verbs, and Adjectives دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Nouns, Verbs, and Adjectives educational diagram",
      "description": "Age-appropriate educational visual for Nouns, Verbs, and Adjectives",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-financial-literacy-needs-wants-and-saving",
    "keys": [
      "needs, wants, and saving",
      "financial literacy"
    ],
    "className": "4",
    "subject": "Financial Literacy",
    "chapter": "Money Choices",
    "page": "Starter",
    "topic": "Needs, Wants, and Saving",
    "label": "Class 4 / Financial Literacy / Needs, Wants, and Saving",
    "en": "Needs are things we must have, such as food, water, and school supplies. Wants are things we would like but can wait for, such as a new toy. Saving a small part of money regularly helps us reach a goal later.",
    "ur": "ضرورتیں وہ چیزیں ہیں جو ہمارے لیے لازم ہیں، جیسے کھانا، پانی اور اسکول کا سامان۔ خواہشات وہ چیزیں ہیں جو ہم چاہتے ہیں مگر ان کے لیے انتظار کر سکتے ہیں، جیسے نیا کھلونا۔ باقاعدگی سے تھوڑی رقم بچانا بعد میں مقصد پورا کرنے میں مدد دیتا ہے۔",
    "pa": "لوڑاں اوہ چیزاں نیں جیہڑیاں ساڈے لئی ضروری نیں، جیویں کھانا، پانی تے سکول دا سامان۔ چاہتاں اوہ چیزاں نیں جیہڑیاں اسی چاہندے آں پر اوہناں لئی اڈیک سکدے آں، جیویں نواں کھڈونا۔ باقاعدگی نال تھوڑی رقم بچانا بعد وچ مقصد پورا کرن وچ مدد دیندا اے۔",
    "example": {
      "en": "Example: Saving ten rupees each week can help you buy a notebook later.",
      "pa": "مثال: ہر ہفتے دس روپے بچان نال بعد وچ کاپی خریدن وچ مدد مل سکدی اے۔",
      "ur": "مثال: ہر ہفتے دس روپے بچانے سے بعد میں کاپی خریدنے میں مدد مل سکتی ہے۔"
    },
    "check": {
      "en": "Is drinking water a need or a want?",
      "pa": "پین والا پانی لوڑ اے یا چاہت؟",
      "ur": "پینے کا پانی ضرورت ہے یا خواہش؟"
    },
    "answerKeys": [
      "needs, wants, and saving"
    ],
    "weakNext": {
      "en": "Revise Needs, Wants, and Saving with the example, then try again.",
      "ur": "مثال کے ساتھ Needs, Wants, and Saving دوبارہ پڑھیں۔",
      "pa": "مثال نال Needs, Wants, and Saving دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Needs, Wants, and Saving educational diagram",
      "description": "Age-appropriate educational visual for Needs, Wants, and Saving",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-general-knowledge-continents-and-oceans",
    "keys": [
      "continents and oceans",
      "general knowledge"
    ],
    "className": "4",
    "subject": "General Knowledge",
    "chapter": "Our World",
    "page": "Starter",
    "topic": "Continents and Oceans",
    "label": "Class 4 / General Knowledge / Continents and Oceans",
    "en": "Earth has seven continents, which are very large areas of land. It also has five oceans, which are very large areas of salt water. Maps and globes help us find where continents and oceans are.",
    "ur": "زمین پر سات براعظم ہیں جو خشکی کے بہت بڑے حصے ہیں۔ اس پر پانچ سمندر بھی ہیں جو کھارے پانی کے بہت بڑے حصے ہیں۔ نقشے اور گلوب ہمیں براعظموں اور سمندروں کی جگہ تلاش کرنے میں مدد دیتے ہیں۔",
    "pa": "دھرتی اتے ست براعظم نیں جیہڑے خشکی دے بہت وڈے حصے نیں۔ اوہدے اتے پنج سمندر وی نیں جیہڑے کھارے پانی دے بہت وڈے حصے نیں۔ نقشے تے گلوب سانوں براعظماں تے سمندراں دی تھاں لبھن وچ مدد دیندے نیں۔",
    "example": {
      "en": "Example: Pakistan is in Asia, the largest continent.",
      "pa": "مثال: پاکستان ایشیا وچ اے جیہڑا سب توں وڈا براعظم اے۔",
      "ur": "مثال: پاکستان ایشیا میں ہے جو سب سے بڑا براعظم ہے۔"
    },
    "check": {
      "en": "How many continents are there on Earth?",
      "pa": "دھرتی اتے کنے براعظم نیں؟",
      "ur": "زمین پر کتنے براعظم ہیں؟"
    },
    "answerKeys": [
      "continents and oceans"
    ],
    "weakNext": {
      "en": "Revise Continents and Oceans with the example, then try again.",
      "ur": "مثال کے ساتھ Continents and Oceans دوبارہ پڑھیں۔",
      "pa": "مثال نال Continents and Oceans دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Continents and Oceans educational diagram",
      "description": "Age-appropriate educational visual for Continents and Oceans",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-islamiyat-honesty-and-kindness-in-daily-life",
    "keys": [
      "honesty and kindness in daily life",
      "islamiyat"
    ],
    "className": "4",
    "subject": "Islamiyat",
    "chapter": "Good Character",
    "page": "Starter",
    "topic": "Honesty and Kindness in Daily Life",
    "label": "Class 4 / Islamiyat / Honesty and Kindness in Daily Life",
    "en": "Islam teaches us to speak truthfully and treat others with kindness. We should return things that belong to others and help people who need support. Good manners at home, school, and in the community are part of a strong character.",
    "ur": "اسلام ہمیں سچ بولنے اور دوسروں کے ساتھ نرمی سے پیش آنے کی تعلیم دیتا ہے۔ ہمیں دوسروں کی چیزیں واپس کرنی چاہئیں اور ضرورت مند لوگوں کی مدد کرنی چاہیے۔ گھر، اسکول اور معاشرے میں اچھے اخلاق مضبوط کردار کا حصہ ہیں۔",
    "pa": "اسلام سانوں سچ بولن تے دوجیاں نال نرمی نال پیش آن دی تعلیم دیندا اے۔ سانوں دوجیاں دیاں چیزاں واپس کرنیاں چاہیدیاں نیں تے لوڑ مند لوکاں دی مدد کرنی چاہیدی اے۔ گھر، سکول تے معاشرے وچ چنگے اخلاق مضبوط کردار دا حصہ نیں۔",
    "example": {
      "en": "Example: If you find a classmate's book, return it to the owner or give it to your teacher.",
      "pa": "مثال: جے تہانوں ہم جماعت دی کتاب لبھے تے اوہنوں مالک نوں واپس کرو یا استاد نوں دے دیو۔",
      "ur": "مثال: اگر آپ کو ہم جماعت کی کتاب ملے تو اسے مالک کو واپس کریں یا استاد کو دے دیں۔"
    },
    "check": {
      "en": "What should you do when you find something that belongs to another person?",
      "pa": "جد تہانوں کسے دوجے دی چیز لبھے تے کی کرنا چاہیدا اے؟",
      "ur": "جب آپ کو کسی دوسرے کی چیز ملے تو کیا کرنا چاہیے؟"
    },
    "answerKeys": [
      "honesty and kindness in daily life"
    ],
    "weakNext": {
      "en": "Revise Honesty and Kindness in Daily Life with the example, then try again.",
      "ur": "مثال کے ساتھ Honesty and Kindness in Daily Life دوبارہ پڑھیں۔",
      "pa": "مثال نال Honesty and Kindness in Daily Life دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Honesty and Kindness in Daily Life educational diagram",
      "description": "Age-appropriate educational visual for Honesty and Kindness in Daily Life",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-science-food-chains-in-nature",
    "keys": [
      "food chains in nature",
      "science"
    ],
    "className": "4",
    "subject": "Science",
    "chapter": "Living Things",
    "page": "Starter",
    "topic": "Food Chains in Nature",
    "label": "Class 4 / Science / Food Chains in Nature",
    "en": "A food chain shows how energy moves from one living thing to another. Plants make their own food using sunlight, and animals get energy by eating plants or other animals. If one part of a food chain changes, other living things may also be affected.",
    "ur": "غذائی زنجیر دکھاتی ہے کہ توانائی ایک جاندار سے دوسرے جاندار تک کیسے پہنچتی ہے۔ پودے سورج کی روشنی سے اپنی خوراک بناتے ہیں اور جانور پودے یا دوسرے جانور کھا کر توانائی حاصل کرتے ہیں۔ اگر غذائی زنجیر کا ایک حصہ بدل جائے تو دوسرے جاندار بھی متاثر ہو سکتے ہیں۔",
    "pa": "خوراک دی زنجیر وکھاندی اے کہ توانائی اک جاندار توں دوجے جاندار تک کیویں اپڑدی اے۔ بوٹے سورج دی روشنی نال اپنی خوراک بناندے نیں تے جانور بوٹے یا دوجے جانور کھا کے توانائی لیندے نیں۔ جے خوراک دی زنجیر دا اک حصہ بدل جاوے تے دوجے جاندار وی متاثر ہو سکدے نیں۔",
    "example": {
      "en": "Example: Grass is eaten by a grasshopper, and the grasshopper may be eaten by a bird.",
      "pa": "مثال: گھاہ نوں ٹڈا کھاندا اے تے ٹڈے نوں پنچھی کھا سکدا اے۔",
      "ur": "مثال: گھاس کو ٹڈا کھاتا ہے اور ٹڈے کو پرندہ کھا سکتا ہے۔"
    },
    "check": {
      "en": "Where do plants get energy to make food?",
      "pa": "بوٹے خوراک بنان لئی توانائی کتھوں لیندے نیں؟",
      "ur": "پودے خوراک بنانے کے لیے توانائی کہاں سے حاصل کرتے ہیں؟"
    },
    "answerKeys": [
      "food chains in nature"
    ],
    "weakNext": {
      "en": "Revise Food Chains in Nature with the example, then try again.",
      "ur": "مثال کے ساتھ Food Chains in Nature دوبارہ پڑھیں۔",
      "pa": "مثال نال Food Chains in Nature دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Food Chains in Nature educational diagram",
      "description": "Age-appropriate educational visual for Food Chains in Nature",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-social-studies-using-directions-and-a-simple-map",
    "keys": [
      "using directions and a simple map",
      "social studies"
    ],
    "className": "4",
    "subject": "Social Studies",
    "chapter": "Maps and Places",
    "page": "Starter",
    "topic": "Using Directions and a Simple Map",
    "label": "Class 4 / Social Studies / Using Directions and a Simple Map",
    "en": "The four main directions are north, south, east, and west. A compass rose on a map shows these directions and helps us describe where places are. A map key explains the symbols used for places such as schools, roads, and parks.",
    "ur": "چار اہم سمتیں شمال، جنوب، مشرق اور مغرب ہیں۔ نقشے پر سمت نما ان سمتوں کو دکھاتا ہے اور جگہوں کی سمت بیان کرنے میں مدد دیتا ہے۔ نقشے کی کلید اسکول، سڑک اور پارک جیسی جگہوں کی علامتوں کی وضاحت کرتی ہے۔",
    "pa": "چار اہم سمتاں اتر، دکھن، چڑھدا تے لہندا نیں۔ نقشے اتے سمت وکھان والا نشان ایہناں سمتاں نوں وکھاندا اے تے تھاواں دی سمت دسن وچ مدد دیندا اے۔ نقشے دی کنجی سکول، سڑک تے پارک ورگیاں تھاواں دے نشاناں دی وضاحت کردی اے۔",
    "example": {
      "en": "Example: If the park is above the school on a map with north at the top, the park is north of the school.",
      "pa": "مثال: جے نقشے وچ اتر اتے ہووے تے پارک سکول توں اتے ہووے تے پارک سکول دے اتر وچ اے۔",
      "ur": "مثال: اگر نقشے میں شمال اوپر ہو اور پارک اسکول سے اوپر ہو تو پارک اسکول کے شمال میں ہے۔"
    },
    "check": {
      "en": "What are the four main directions?",
      "pa": "چار اہم سمتاں کہڑیاں نیں؟",
      "ur": "چار اہم سمتیں کون سی ہیں؟"
    },
    "answerKeys": [
      "using directions and a simple map"
    ],
    "weakNext": {
      "en": "Revise Using Directions and a Simple Map with the example, then try again.",
      "ur": "مثال کے ساتھ Using Directions and a Simple Map دوبارہ پڑھیں۔",
      "pa": "مثال نال Using Directions and a Simple Map دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Using Directions and a Simple Map educational diagram",
      "description": "Age-appropriate educational visual for Using Directions and a Simple Map",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-tarbiyat-responsibility-at-home-and-school",
    "keys": [
      "responsibility at home and school",
      "tarbiyat"
    ],
    "className": "4",
    "subject": "Tarbiyat",
    "chapter": "Character Building",
    "page": "Starter",
    "topic": "Responsibility at Home and School",
    "label": "Class 4 / Tarbiyat / Responsibility at Home and School",
    "en": "Being responsible means doing your duties without waiting to be reminded again and again. Keep your books and belongings in their place, finish homework on time, and admit mistakes honestly. Small responsible actions build trust.",
    "ur": "ذمہ دار ہونے کا مطلب ہے کہ بار بار یاد دلائے بغیر اپنے کام کرنا۔ اپنی کتابیں اور چیزیں ان کی جگہ پر رکھیں، گھر کا کام وقت پر مکمل کریں اور غلطی سچائی سے مان لیں۔ چھوٹے ذمہ دارانہ عمل اعتماد پیدا کرتے ہیں۔",
    "pa": "ذمہ دار ہون دا مطلب اے کہ بار بار یاد کرائے بغیر اپنے کم کرنا۔ اپنیاں کتاباں تے چیزاں اوہناں دی تھاں اتے رکھو، گھر دا کم ویلے سر پورا کرو تے غلطی سچائی نال من لو۔ نکے ذمہ دارانہ کم بھروسہ پیدا کردے نیں۔",
    "example": {
      "en": "Example: Pack your school bag at night so you are ready in the morning.",
      "pa": "مثال: رات نوں سکول دا بستہ تیار کر لو تاں جے سویرے تیار ہووو۔",
      "ur": "مثال: رات کو اسکول کا بستہ تیار کر لیں تاکہ صبح تیار ہوں۔"
    },
    "check": {
      "en": "Name one responsible action you can do at school.",
      "pa": "سکول وچ اک ذمہ دارانہ کم دسو جیہڑا تسیں کر سکدے او۔",
      "ur": "اسکول میں ایک ذمہ دارانہ عمل بتائیں جو آپ کر سکتے ہیں۔"
    },
    "answerKeys": [
      "responsibility at home and school"
    ],
    "weakNext": {
      "en": "Revise Responsibility at Home and School with the example, then try again.",
      "ur": "مثال کے ساتھ Responsibility at Home and School دوبارہ پڑھیں۔",
      "pa": "مثال نال Responsibility at Home and School دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Responsibility at Home and School educational diagram",
      "description": "Age-appropriate educational visual for Responsibility at Home and School",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-4-urdu-",
    "keys": [
      "جملہ اور اس کے حصے",
      "urdu"
    ],
    "className": "4",
    "subject": "Urdu",
    "chapter": "اردو قواعد",
    "page": "Starter",
    "topic": "جملہ اور اس کے حصے",
    "label": "Class 4 / Urdu / جملہ اور اس کے حصے",
    "en": "A sentence is a group of words that gives a complete meaning. In Urdu, a simple sentence usually tells who did something and what happened. A full stop or question mark helps show where the sentence ends.",
    "ur": "جملہ الفاظ کا ایسا مجموعہ ہے جو مکمل معنی دیتا ہے۔ اردو میں سادہ جملہ عموماً بتاتا ہے کہ کس نے کیا کام کیا اور کیا ہوا۔ ختمہ یا سوالیہ نشان جملے کے اختتام کو ظاہر کرنے میں مدد دیتا ہے۔",
    "pa": "جملہ لفظاں دا ایہو جیہا مجموعہ اے جیہڑا پورا مطلب دیندا اے۔ اردو وچ سادہ جملہ عام طور اتے دسدا اے کہ کنے کی کم کیتا تے کی ہویا۔ ختمہ یا سوالیہ نشان جملے دے مکن نوں وکھان وچ مدد دیندا اے۔",
    "example": {
      "en": "Example: 'Ali read a book.' is a complete sentence because it gives a full meaning.",
      "pa": "مثال: ’علی نے کتاب پڑھی۔‘ پورا جملہ اے کیوں جے ایہ پورا مطلب دیندا اے۔",
      "ur": "مثال: ’علی نے کتاب پڑھی۔‘ مکمل جملہ ہے کیونکہ یہ پورا معنی دیتا ہے۔"
    },
    "check": {
      "en": "What makes a group of words a complete sentence?",
      "pa": "لفظاں دا مجموعہ پورا جملہ کدوں بندا اے؟",
      "ur": "الفاظ کا مجموعہ مکمل جملہ کب بنتا ہے؟"
    },
    "answerKeys": [
      "جملہ اور اس کے حصے"
    ],
    "weakNext": {
      "en": "Revise جملہ اور اس کے حصے with the example, then try again.",
      "ur": "مثال کے ساتھ جملہ اور اس کے حصے دوبارہ پڑھیں۔",
      "pa": "مثال نال جملہ اور اس کے حصے دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "جملہ اور اس کے حصے educational diagram",
      "description": "Age-appropriate educational visual for جملہ اور اس کے حصے",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-communication-skills-organising-a-short-presentation",
    "keys": [
      "organising a short presentation",
      "communication skills"
    ],
    "className": "5",
    "subject": "Communication Skills",
    "chapter": "Presenting Ideas",
    "page": "Starter",
    "topic": "Organising a Short Presentation",
    "label": "Class 5 / Communication Skills / Organising a Short Presentation",
    "en": "A clear presentation has a beginning, a middle, and an ending. Start by telling your topic, give two or three main points with examples, and finish with a short summary. Speak slowly, look at your listeners, and answer questions politely.",
    "ur": "واضح پیشکش کا آغاز، درمیان اور اختتام ہوتا ہے۔ پہلے اپنا موضوع بتائیں، مثالوں کے ساتھ دو یا تین اہم نکات بیان کریں اور مختصر خلاصے پر ختم کریں۔ آہستہ بولیں، سننے والوں کی طرف دیکھیں اور سوالوں کا شائستگی سے جواب دیں۔",
    "pa": "صاف پیشکش دا مڈھ، وچکار تے اخیر ہوندا اے۔ پہلاں اپنا موضوع دسو، مثالاں نال دو یا تن اہم نکتے بیان کرو تے نکے خلاصے اتے مکاؤ۔ ہولی بولو، سنن والیاں ول ویکھو تے سوالاں دا شائستگی نال جواب دیو۔",
    "example": {
      "en": "Example: 'Today I will talk about saving water. First, close the tap while brushing.'",
      "pa": "مثال: ’اج میں پانی بچان اتے گل کراں گا۔ پہلاں، دند صاف کردیاں نل بند رکھو۔‘",
      "ur": "مثال: ’آج میں پانی بچانے پر بات کروں گا۔ پہلے، دانت صاف کرتے وقت نل بند رکھیں۔‘"
    },
    "check": {
      "en": "What are the three parts of a clear presentation?",
      "pa": "صاف پیشکش دے تن حصے کہڑے نیں؟",
      "ur": "واضح پیشکش کے تین حصے کون سے ہیں؟"
    },
    "answerKeys": [
      "organising a short presentation"
    ],
    "weakNext": {
      "en": "Revise Organising a Short Presentation with the example, then try again.",
      "ur": "مثال کے ساتھ Organising a Short Presentation دوبارہ پڑھیں۔",
      "pa": "مثال نال Organising a Short Presentation دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Organising a Short Presentation educational diagram",
      "description": "Age-appropriate educational visual for Organising a Short Presentation",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-computer-files-folders-and-saving-work",
    "keys": [
      "files, folders, and saving work",
      "computer"
    ],
    "className": "5",
    "subject": "Computer",
    "chapter": "Working with Files",
    "page": "Starter",
    "topic": "Files, Folders, and Saving Work",
    "label": "Class 5 / Computer / Files, Folders, and Saving Work",
    "en": "A file stores information such as a document, picture, or song. Folders help us organise files so they are easy to find later. Giving a file a clear name and saving it in the right folder prevents confusion.",
    "ur": "فائل دستاویز، تصویر یا گیت جیسی معلومات محفوظ کرتی ہے۔ فولڈر فائلوں کو منظم رکھنے میں مدد دیتے ہیں تاکہ بعد میں آسانی سے مل جائیں۔ فائل کو واضح نام دینا اور درست فولڈر میں محفوظ کرنا الجھن سے بچاتا ہے۔",
    "pa": "فائل دستاویز، تصویر یا گیت ورگی معلومات سنبھالدی اے۔ فولڈر فائلاں نوں ترتیب نال رکھن وچ مدد دیندے نیں تاں جے بعد وچ سوکھیاں لبھ جان۔ فائل نوں صاف ناں دینا تے ٹھیک فولڈر وچ سنبھالنا الجھن توں بچاندا اے۔",
    "example": {
      "en": "Example: Save 'Science Homework' in a folder named 'Class 5 Work'.",
      "pa": "مثال: ’سائنس دا گھر دا کم‘ ناں دی فائل ’جماعت پنجم دا کم‘ فولڈر وچ سنبھالو۔",
      "ur": "مثال: ’سائنس کا گھر کا کام‘ نامی فائل ’جماعت پنجم کا کام‘ فولڈر میں محفوظ کریں۔"
    },
    "check": {
      "en": "Why do we use folders on a computer?",
      "pa": "کمپیوٹر اتے فولڈر کیوں ورتدے آں؟",
      "ur": "کمپیوٹر پر فولڈر کیوں استعمال کرتے ہیں؟"
    },
    "answerKeys": [
      "files, folders, and saving work"
    ],
    "weakNext": {
      "en": "Revise Files, Folders, and Saving Work with the example, then try again.",
      "ur": "مثال کے ساتھ Files, Folders, and Saving Work دوبارہ پڑھیں۔",
      "pa": "مثال نال Files, Folders, and Saving Work دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Files, Folders, and Saving Work educational diagram",
      "description": "Age-appropriate educational visual for Files, Folders, and Saving Work",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-current-affairs-how-weather-reports-help-communities",
    "keys": [
      "how weather reports help communities",
      "current affairs"
    ],
    "className": "5",
    "subject": "Current Affairs",
    "chapter": "Community and Environment",
    "page": "Starter",
    "topic": "How Weather Reports Help Communities",
    "label": "Class 5 / Current Affairs / How Weather Reports Help Communities",
    "en": "Weather reports use observations and scientific tools to predict rain, heat, wind, and storms. Farmers, travellers, and families use these reports to plan safely. A forecast is a careful prediction, so it can change when new information arrives.",
    "ur": "موسم کی رپورٹیں مشاہدات اور سائنسی آلات سے بارش، گرمی، ہوا اور طوفان کی پیش گوئی کرتی ہیں۔ کسان، مسافر اور خاندان محفوظ منصوبہ بندی کے لیے ان رپورٹوں کا استعمال کرتے ہیں۔ پیش گوئی محتاط اندازہ ہوتی ہے، اس لیے نئی معلومات آنے پر بدل سکتی ہے۔",
    "pa": "موسم دیاں رپورٹاں مشاہدیاں تے سائنسی آلتاں نال بارش، گرمی، ہوا تے طوفان دی پیش گوئی کردیاں نیں۔ کسان، مسافر تے ٹبر محفوظ منصوبہ بندی لئی ایہناں رپورٹاں نوں ورتدے نیں۔ پیش گوئی محتاط اندازہ ہوندی اے، ایس لئی نویں معلومات آن اتے بدل سکدی اے۔",
    "example": {
      "en": "Example: If heavy rain is forecast, a family may carry umbrellas and avoid flooded roads.",
      "pa": "مثال: جے تیز بارش دی پیش گوئی ہووے تے ٹبر چھتریاں لے سکدا اے تے پانی بھریاں سڑکاں توں بچ سکدا اے۔",
      "ur": "مثال: اگر تیز بارش کی پیش گوئی ہو تو خاندان چھتریاں لے سکتا ہے اور پانی بھری سڑکوں سے بچ سکتا ہے۔"
    },
    "check": {
      "en": "Why can a weather forecast change?",
      "pa": "موسم دی پیش گوئی کیوں بدل سکدی اے؟",
      "ur": "موسم کی پیش گوئی کیوں بدل سکتی ہے؟"
    },
    "answerKeys": [
      "how weather reports help communities"
    ],
    "weakNext": {
      "en": "Revise How Weather Reports Help Communities with the example, then try again.",
      "ur": "مثال کے ساتھ How Weather Reports Help Communities دوبارہ پڑھیں۔",
      "pa": "مثال نال How Weather Reports Help Communities دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "How Weather Reports Help Communities educational diagram",
      "description": "Age-appropriate educational visual for How Weather Reports Help Communities",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-digital-literacy-spotting-misleading-messages",
    "keys": [
      "spotting misleading messages",
      "digital literacy"
    ],
    "className": "5",
    "subject": "Digital Literacy",
    "chapter": "Thinking Online",
    "page": "Starter",
    "topic": "Spotting Misleading Messages",
    "label": "Class 5 / Digital Literacy / Spotting Misleading Messages",
    "en": "Some online messages try to trick people with prizes, urgent warnings, or unbelievable claims. Check the sender, look for spelling mistakes and strange links, and ask a trusted adult before clicking. If a message asks for money or private details, do not reply.",
    "ur": "کچھ آن لائن پیغامات انعام، فوری انتباہ یا ناقابلِ یقین دعووں سے لوگوں کو دھوکا دینے کی کوشش کرتے ہیں۔ بھیجنے والے کو دیکھیں، املا کی غلطیوں اور عجیب روابط پر توجہ دیں اور کلک کرنے سے پہلے قابلِ اعتماد بڑے سے پوچھیں۔ اگر پیغام رقم یا نجی معلومات مانگے تو جواب نہ دیں۔",
    "pa": "کجھ آن لائن پیغام انعام، فوری تنبیہ یا نہ منن والے دعویاں نال لوکاں نوں دھوکا دین دی کوشش کردے نیں۔ گھلن والے نوں ویکھو، املا دیاں غلطیاں تے عجیب لنکاں اتے دھیان دیو تے کلک کرن توں پہلاں بھروسے والے وڈے کولوں پچھو۔ جے پیغام رقم یا نجی معلومات منگے تے جواب نہ دیو۔",
    "example": {
      "en": "Example: A message promising a free phone and asking for private details is a warning sign of a trick.",
      "pa": "مثال: ’تسیں فون جت لیا، ہنے پاس ورڈ گھلو‘ والا پیغام دھوکے دی نشانی اے۔",
      "ur": "مثال: ’آپ نے فون جیت لیا، ابھی پاس ورڈ بھیجیں‘ والا پیغام دھوکے کی علامت ہے۔"
    },
    "check": {
      "en": "What should you do before clicking a strange link?",
      "pa": "عجیب لنک اتے کلک کرن توں پہلاں کی کرنا چاہیدا اے؟",
      "ur": "عجیب ربط پر کلک کرنے سے پہلے کیا کرنا چاہیے؟"
    },
    "answerKeys": [
      "spotting misleading messages"
    ],
    "weakNext": {
      "en": "Revise Spotting Misleading Messages with the example, then try again.",
      "ur": "مثال کے ساتھ Spotting Misleading Messages دوبارہ پڑھیں۔",
      "pa": "مثال نال Spotting Misleading Messages دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Spotting Misleading Messages educational diagram",
      "description": "Age-appropriate educational visual for Spotting Misleading Messages",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-english-linguistics-present-past-and-future-tense",
    "keys": [
      "present, past, and future tense",
      "english linguistics"
    ],
    "className": "5",
    "subject": "English Linguistics",
    "chapter": "Verb Tenses",
    "page": "Starter",
    "topic": "Present, Past, and Future Tense",
    "label": "Class 5 / English Linguistics / Present, Past, and Future Tense",
    "en": "Tense shows when an action happens. Present tense is for actions happening now or regularly, past tense is for actions already finished, and future tense is for actions that will happen later. Choosing the correct tense makes the time in a sentence clear.",
    "ur": "زمانہ ظاہر کرتا ہے کہ عمل کب ہوتا ہے۔ حال کا زمانہ موجودہ یا باقاعدہ عمل کے لیے، ماضی کا زمانہ مکمل ہو چکے عمل کے لیے اور مستقبل کا زمانہ بعد میں ہونے والے عمل کے لیے ہوتا ہے۔ درست زمانہ جملے میں وقت کو واضح کرتا ہے۔",
    "pa": "زمانہ وکھاندا اے کہ کم کدوں ہوندا اے۔ حال دا زمانہ ہن یا باقاعدہ کم لئی، ماضی دا زمانہ پورے ہو چکے کم لئی تے مستقبل دا زمانہ بعد وچ ہون والے کم لئی ہوندا اے۔ ٹھیک زمانہ جملے وچ ویلے نوں صاف کردا اے۔",
    "example": {
      "en": "Example: 'I play today, I played yesterday, and I will play tomorrow.'",
      "pa": "مثال: ’میں اج کھیڈدا آں، میں کل کھیڈیا سی تے میں کل کھیڈاں گا۔‘",
      "ur": "مثال: ’میں آج کھیلتا ہوں، میں کل کھیلا تھا اور میں کل کھیلوں گا۔‘"
    },
    "check": {
      "en": "Which tense is used in 'She will visit us tomorrow'?",
      "pa": "’اوہ کل سانوں ملن آوے گی‘ وچ کہڑا زمانہ اے؟",
      "ur": "’وہ کل ہم سے ملنے آئے گی‘ میں کون سا زمانہ ہے؟"
    },
    "answerKeys": [
      "present, past, and future tense"
    ],
    "weakNext": {
      "en": "Revise Present, Past, and Future Tense with the example, then try again.",
      "ur": "مثال کے ساتھ Present, Past, and Future Tense دوبارہ پڑھیں۔",
      "pa": "مثال نال Present, Past, and Future Tense دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Present, Past, and Future Tense educational diagram",
      "description": "Age-appropriate educational visual for Present, Past, and Future Tense",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-financial-literacy-making-a-simple-budget",
    "keys": [
      "making a simple budget",
      "financial literacy"
    ],
    "className": "5",
    "subject": "Financial Literacy",
    "chapter": "Planning Money",
    "page": "Starter",
    "topic": "Making a Simple Budget",
    "label": "Class 5 / Financial Literacy / Making a Simple Budget",
    "en": "A budget is a plan for how money will be used during a week or month. First list needs, then decide how much to save, and only then plan spending on wants. Writing down spending helps us see where money goes.",
    "ur": "بجٹ اس بات کا منصوبہ ہے کہ ہفتے یا مہینے میں رقم کیسے استعمال ہوگی۔ پہلے ضرورتیں لکھیں، پھر بچت کی رقم طے کریں اور اس کے بعد خواہشات پر خرچ کا منصوبہ بنائیں۔ خرچ لکھنے سے معلوم ہوتا ہے کہ رقم کہاں جاتی ہے۔",
    "pa": "بجٹ ایس گل دا منصوبہ اے کہ ہفتے یا مہینے وچ رقم کیویں ورتی جاوے گی۔ پہلاں لوڑاں لکھو، فیر بچت دی رقم طے کرو تے اوہدے بعد چاہتاں اتے خرچ دا منصوبہ بناؤ۔ خرچ لکھن نال پتہ لگدا اے کہ رقم کتھے جاندی اے۔",
    "example": {
      "en": "Example: From 100 rupees, you might save 30, spend 50 on needs, and keep 20 for a want.",
      "pa": "مثال: سو روپے وچوں تسیں تیہہ بچا سکدے او، پنجاہ لوڑاں اتے خرچ کر سکدے او تے ویہہ چاہت لئی رکھ سکدے او۔",
      "ur": "مثال: سو روپے میں سے آپ تیس بچا سکتے ہیں، پچاس ضرورتوں پر خرچ کر سکتے ہیں اور بیس خواہش کے لیے رکھ سکتے ہیں۔"
    },
    "check": {
      "en": "What should you list first in a budget?",
      "pa": "بجٹ وچ سب توں پہلاں کی لکھنا چاہیدا اے؟",
      "ur": "بجٹ میں سب سے پہلے کیا لکھنا چاہیے؟"
    },
    "answerKeys": [
      "making a simple budget"
    ],
    "weakNext": {
      "en": "Revise Making a Simple Budget with the example, then try again.",
      "ur": "مثال کے ساتھ Making a Simple Budget دوبارہ پڑھیں۔",
      "pa": "مثال نال Making a Simple Budget دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Making a Simple Budget educational diagram",
      "description": "Age-appropriate educational visual for Making a Simple Budget",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-general-knowledge-capitals-and-neighbouring-countries",
    "keys": [
      "capitals and neighbouring countries",
      "general knowledge"
    ],
    "className": "5",
    "subject": "General Knowledge",
    "chapter": "Countries of Asia",
    "page": "Starter",
    "topic": "Capitals and Neighbouring Countries",
    "label": "Class 5 / General Knowledge / Capitals and Neighbouring Countries",
    "en": "A capital city is where a country's main government offices are usually located. Pakistan's capital is Islamabad, and its neighbours include India, China, Afghanistan, and Iran. Learning capitals and neighbours helps us read maps and understand our region.",
    "ur": "دارالحکومت وہ شہر ہے جہاں عام طور پر ملک کے اہم سرکاری دفاتر ہوتے ہیں۔ پاکستان کا دارالحکومت اسلام آباد ہے اور اس کے پڑوسیوں میں بھارت، چین، افغانستان اور ایران شامل ہیں۔ دارالحکومت اور پڑوسی ممالک سیکھنے سے نقشے پڑھنے اور خطے کو سمجھنے میں مدد ملتی ہے۔",
    "pa": "راجگڑھ اوہ شہر اے جتھے عام طور اتے ملک دے اہم سرکاری دفتر ہوندے نیں۔ پاکستان دا راجگڑھ اسلام آباد اے تے اوہدے گوانڈھیاں وچ بھارت، چین، افغانستان تے ایران شامل نیں۔ راجگڑھ تے گوانڈھی ملک سکھن نال نقشے پڑھن تے خطے نوں سمجھن وچ مدد ملدی اے۔",
    "example": {
      "en": "Example: Beijing is the capital of China, a neighbour of Pakistan.",
      "pa": "مثال: بیجنگ چین دا راجگڑھ اے جیہڑا پاکستان دا گوانڈھی ملک اے۔",
      "ur": "مثال: بیجنگ چین کا دارالحکومت ہے جو پاکستان کا پڑوسی ملک ہے۔"
    },
    "check": {
      "en": "What is the capital of Pakistan?",
      "pa": "پاکستان دا راجگڑھ کہڑا اے؟",
      "ur": "پاکستان کا دارالحکومت کون سا ہے؟"
    },
    "answerKeys": [
      "capitals and neighbouring countries"
    ],
    "weakNext": {
      "en": "Revise Capitals and Neighbouring Countries with the example, then try again.",
      "ur": "مثال کے ساتھ Capitals and Neighbouring Countries دوبارہ پڑھیں۔",
      "pa": "مثال نال Capitals and Neighbouring Countries دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Capitals and Neighbouring Countries educational diagram",
      "description": "Age-appropriate educational visual for Capitals and Neighbouring Countries",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-islamiyat-helping-others-and-giving-with-sincerity",
    "keys": [
      "helping others and giving with sincerity",
      "islamiyat"
    ],
    "className": "5",
    "subject": "Islamiyat",
    "chapter": "Serving Others",
    "page": "Starter",
    "topic": "Helping Others and Giving with Sincerity",
    "label": "Class 5 / Islamiyat / Helping Others and Giving with Sincerity",
    "en": "Helping others can be done with money, time, knowledge, or a kind word. Giving should be sincere and should not hurt the feelings of the person receiving help. Even removing something harmful from a path is a good deed.",
    "ur": "دوسروں کی مدد رقم، وقت، علم یا اچھے لفظ سے کی جا سکتی ہے۔ دینا خلوص سے ہونا چاہیے اور مدد لینے والے کے دل کو ٹھیس نہیں پہنچانی چاہیے۔ راستے سے تکلیف دہ چیز ہٹانا بھی نیکی ہے۔",
    "pa": "دوجیاں دی مدد رقم، ویلے، علم یا چنگے لفظ نال کیتی جا سکدی اے۔ دینا خلوص نال ہونا چاہیدا اے تے مدد لین والے دے دل نوں ٹھیس نہیں اپڑانی چاہیدی۔ راہ وچوں تکلیف والی چیز ہٹانا وی نیکی اے۔",
    "example": {
      "en": "Example: Helping a younger student understand homework is a form of giving knowledge.",
      "pa": "مثال: نکے طالب علم نوں گھر دا کم سمجھانا علم دین دی اک صورت اے۔",
      "ur": "مثال: چھوٹے طالب علم کو گھر کا کام سمجھانا علم دینے کی ایک صورت ہے۔"
    },
    "check": {
      "en": "Name two ways to help others besides giving money.",
      "pa": "رقم دین توں علاوہ دوجیاں دی مدد دے دو طریقے دسو۔",
      "ur": "رقم دینے کے علاوہ دوسروں کی مدد کے دو طریقے بتائیں۔"
    },
    "answerKeys": [
      "helping others and giving with sincerity"
    ],
    "weakNext": {
      "en": "Revise Helping Others and Giving with Sincerity with the example, then try again.",
      "ur": "مثال کے ساتھ Helping Others and Giving with Sincerity دوبارہ پڑھیں۔",
      "pa": "مثال نال Helping Others and Giving with Sincerity دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Helping Others and Giving with Sincerity educational diagram",
      "description": "Age-appropriate educational visual for Helping Others and Giving with Sincerity",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-5-tarbiyat-managing-time-wisely",
    "keys": [
      "managing time wisely",
      "tarbiyat"
    ],
    "className": "5",
    "subject": "Tarbiyat",
    "chapter": "Good Habits",
    "page": "Starter",
    "topic": "Managing Time Wisely",
    "label": "Class 5 / Tarbiyat / Managing Time Wisely",
    "en": "Time cannot be saved for later, so we should plan how to use it. Make a simple timetable for study, rest, play, and family time. Starting important work early reduces hurry and mistakes.",
    "ur": "وقت کو بعد کے لیے محفوظ نہیں کیا جا سکتا، اس لیے اس کے استعمال کا منصوبہ بنانا چاہیے۔ مطالعے، آرام، کھیل اور خاندان کے وقت کے لیے سادہ جدول بنائیں۔ اہم کام جلد شروع کرنے سے جلد بازی اور غلطیاں کم ہوتی ہیں۔",
    "pa": "ویلے نوں بعد لئی سنبھالیا نہیں جا سکدا، ایس لئی اوہدے ورتن دا منصوبہ بنانا چاہیدا اے۔ پڑھائی، آرام، کھیڈ تے ٹبر دے ویلے لئی سادہ جدول بناؤ۔ اہم کم چھیتی شروع کرن نال کاہلی تے غلطیاں گھٹ ہوندیاں نیں۔",
    "example": {
      "en": "Example: Finish homework before playing so the evening stays relaxed.",
      "pa": "مثال: کھیڈن توں پہلاں گھر دا کم پورا کرو تاں جے شام سکون والی رہے۔",
      "ur": "مثال: کھیلنے سے پہلے گھر کا کام مکمل کریں تاکہ شام پرسکون رہے۔"
    },
    "check": {
      "en": "Why is a timetable useful?",
      "pa": "ویلے دا جدول کیوں فائدے مند اے؟",
      "ur": "جدولِ وقت کیوں مفید ہے؟"
    },
    "answerKeys": [
      "managing time wisely"
    ],
    "weakNext": {
      "en": "Revise Managing Time Wisely with the example, then try again.",
      "ur": "مثال کے ساتھ Managing Time Wisely دوبارہ پڑھیں۔",
      "pa": "مثال نال Managing Time Wisely دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Managing Time Wisely educational diagram",
      "description": "Age-appropriate educational visual for Managing Time Wisely",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-communication-skills-disagreeing-respectfully-in-a-discussion",
    "keys": [
      "disagreeing respectfully in a discussion",
      "communication skills"
    ],
    "className": "6",
    "subject": "Communication Skills",
    "chapter": "Discussion Skills",
    "page": "Starter",
    "topic": "Disagreeing Respectfully in a Discussion",
    "label": "Class 6 / Communication Skills / Disagreeing Respectfully in a Discussion",
    "en": "In a discussion, people may have different opinions, and that is normal. Listen to the other person's reasons, explain your view with evidence, and avoid personal attacks. A respectful discussion can help everyone learn something new.",
    "ur": "بحث میں لوگوں کی رائے مختلف ہو سکتی ہے اور یہ معمول کی بات ہے۔ دوسرے کی وجوہات سنیں، دلیل کے ساتھ اپنی رائے بیان کریں اور ذاتی حملوں سے بچیں۔ باعزت بحث سے سب کو کچھ نیا سیکھنے میں مدد مل سکتی ہے۔",
    "pa": "بحث وچ لوکاں دی رائے وکھری ہو سکدی اے تے ایہ عام گل اے۔ دوجے دیاں وجہاں سنو، دلیل نال اپنی رائے بیان کرو تے ذاتی حملیاں توں بچو۔ عزت والی بحث نال سب نوں کجھ نواں سکھن وچ مدد مل سکدی اے۔",
    "example": {
      "en": "Example: Say, 'I see your point, but I think another option may work because it saves time.'",
      "pa": "مثال: آکھو، ’میں تہاڈی گل سمجھدا آں، پر میرے خیال وچ دوجا انتخاب چنگا ہو سکدا اے کیوں جے اوہدے نال ویلا بچدا اے۔‘",
      "ur": "مثال: کہیں، ’میں آپ کی بات سمجھتا ہوں، مگر میرے خیال میں دوسرا انتخاب بہتر ہو سکتا ہے کیونکہ اس سے وقت بچتا ہے۔‘"
    },
    "check": {
      "en": "How can you disagree without being rude?",
      "pa": "بدتمیزی کیتے بغیر اختلاف کیویں وکھایا جا سکدا اے؟",
      "ur": "بدتمیزی کیے بغیر اختلاف کیسے ظاہر کیا جا سکتا ہے؟"
    },
    "answerKeys": [
      "disagreeing respectfully in a discussion"
    ],
    "weakNext": {
      "en": "Revise Disagreeing Respectfully in a Discussion with the example, then try again.",
      "ur": "مثال کے ساتھ Disagreeing Respectfully in a Discussion دوبارہ پڑھیں۔",
      "pa": "مثال نال Disagreeing Respectfully in a Discussion دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Disagreeing Respectfully in a Discussion educational diagram",
      "description": "Age-appropriate educational visual for Disagreeing Respectfully in a Discussion",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-current-affairs-climate-change-and-community-action",
    "keys": [
      "climate change and community action",
      "current affairs"
    ],
    "className": "6",
    "subject": "Current Affairs",
    "chapter": "Environment and Society",
    "page": "Starter",
    "topic": "Climate Change and Community Action",
    "label": "Class 6 / Current Affairs / Climate Change and Community Action",
    "en": "Climate change means long-term changes in Earth's weather patterns, mainly caused by human activities that release greenhouse gases. Communities can respond by saving energy, planting trees, reducing waste, and preparing for floods and heat. Small actions become powerful when many people join them.",
    "ur": "موسمیاتی تبدیلی کا مطلب زمین کے موسمی نمونوں میں طویل مدتی تبدیلی ہے، جس کی بڑی وجہ انسانی سرگرمیاں ہیں جو گرین ہاؤس گیسیں خارج کرتی ہیں۔ برادریاں توانائی بچا کر، درخت لگا کر، فضلہ کم کر کے اور سیلاب و گرمی کی تیاری کر کے جواب دے سکتی ہیں۔ چھوٹے عمل اس وقت طاقتور بن جاتے ہیں جب بہت سے لوگ ان میں شامل ہوں۔",
    "pa": "موسمیاتی تبدیلی دا مطلب دھرتی دے موسمی نمونیاں وچ لمے ویلے دی تبدیلی اے، جیہدی وڈی وجہ انسانی سرگرمیاں نیں جیہڑیاں گرین ہاؤس گیساں کڈھدیاں نیں۔ برادریاں توانائی بچا کے، رکھ لا کے، فضلہ گھٹ کر کے تے ہڑھ و گرمی دی تیاری کر کے جواب دے سکدیاں نیں۔ نکے کم اودوں طاقتور بن جاندے نیں جد بہت سارے لوک اوہناں وچ شامل ہون۔",
    "example": {
      "en": "Example: A school can plant shade trees and teach students to switch off unused lights.",
      "pa": "مثال: سکول چھاں والے رکھ لا سکدا اے تے طالب علماں نوں لوڑ توں ودھ بتیاں بند کرنا سکھا سکدا اے۔",
      "ur": "مثال: اسکول سایہ دار درخت لگا سکتا ہے اور طلبہ کو غیر ضروری بتیاں بند کرنا سکھا سکتا ہے۔"
    },
    "check": {
      "en": "Name two actions a community can take to respond to climate change.",
      "pa": "موسمیاتی تبدیلی دے جواب وچ برادری دے دو کم دسو۔",
      "ur": "موسمیاتی تبدیلی کے جواب میں برادری کے دو عمل بتائیں۔"
    },
    "answerKeys": [
      "climate change and community action"
    ],
    "weakNext": {
      "en": "Revise Climate Change and Community Action with the example, then try again.",
      "ur": "مثال کے ساتھ Climate Change and Community Action دوبارہ پڑھیں۔",
      "pa": "مثال نال Climate Change and Community Action دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Climate Change and Community Action educational diagram",
      "description": "Age-appropriate educational visual for Climate Change and Community Action",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-digital-literacy-checking-whether-a-website-is-trustworthy",
    "keys": [
      "checking whether a website is trustworthy",
      "digital literacy"
    ],
    "className": "6",
    "subject": "Digital Literacy",
    "chapter": "Evaluating Information",
    "page": "Starter",
    "topic": "Checking Whether a Website Is Trustworthy",
    "label": "Class 6 / Digital Literacy / Checking Whether a Website Is Trustworthy",
    "en": "A trustworthy website clearly shows who made it, when information was updated, and where facts came from. Compare important claims with at least two other reliable sources before using them in schoolwork. Be careful with websites that only try to sell something or make people angry.",
    "ur": "قابلِ اعتماد ویب سائٹ واضح طور پر بتاتی ہے کہ اسے کس نے بنایا، معلومات کب تازہ کی گئیں اور حقائق کہاں سے لیے گئے۔ اسکول کے کام میں استعمال کرنے سے پہلے اہم دعووں کا کم از کم دو دیگر قابلِ اعتماد ذرائع سے موازنہ کریں۔ ان ویب سائٹوں سے محتاط رہیں جو صرف کچھ بیچنے یا لوگوں کو غصہ دلانے کی کوشش کرتی ہیں۔",
    "pa": "بھروسے والی ویب سائٹ صاف دسدی اے کہ اوہنوں کنے بنایا، معلومات کدوں تازہ کیتیاں گئیاں تے حقیقتاں کتھوں لئیاں گئیاں۔ سکول دے کم وچ ورتن توں پہلاں اہم دعویاں دا گھٹ توں گھٹ دو ہور بھروسے والے ذریعاں نال مقابلہ کرو۔ اوہناں ویب سائٹاں توں محتاط رہو جیہڑیاں صرف کجھ ویچن یا لوکاں نوں غصہ دوان دی کوشش کردیاں نیں۔",
    "example": {
      "en": "Example: For a science fact, check a textbook or a university or government education website as well.",
      "pa": "مثال: سائنسی حقیقت لئی درسی کتاب یا یونیورسٹی یا سرکاری تعلیمی ویب سائٹ وی ویکھو۔",
      "ur": "مثال: سائنسی حقیقت کے لیے درسی کتاب یا یونیورسٹی یا سرکاری تعلیمی ویب سائٹ بھی دیکھیں۔"
    },
    "check": {
      "en": "What three signs help show that a website is trustworthy?",
      "pa": "کہڑیاں تن نشانیاں ویب سائٹ دے بھروسے والی ہون نوں وکھاندیاں نیں؟",
      "ur": "کون سی تین علامتیں ویب سائٹ کے قابلِ اعتماد ہونے کو ظاہر کرتی ہیں؟"
    },
    "answerKeys": [
      "checking whether a website is trustworthy"
    ],
    "weakNext": {
      "en": "Revise Checking Whether a Website Is Trustworthy with the example, then try again.",
      "ur": "مثال کے ساتھ Checking Whether a Website Is Trustworthy دوبارہ پڑھیں۔",
      "pa": "مثال نال Checking Whether a Website Is Trustworthy دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Checking Whether a Website Is Trustworthy educational diagram",
      "description": "Age-appropriate educational visual for Checking Whether a Website Is Trustworthy",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-english-linguistics-writing-a-strong-paragraph",
    "keys": [
      "writing a strong paragraph",
      "english linguistics"
    ],
    "className": "6",
    "subject": "English Linguistics",
    "chapter": "Writing Skills",
    "page": "Starter",
    "topic": "Writing a Strong Paragraph",
    "label": "Class 6 / English Linguistics / Writing a Strong Paragraph",
    "en": "A paragraph is a group of sentences about one main idea. It usually begins with a topic sentence, continues with supporting details and examples, and ends with a concluding sentence. Keeping one idea in each paragraph makes writing easy to follow.",
    "ur": "پیراگراف ایک اہم خیال کے بارے میں جملوں کا مجموعہ ہوتا ہے۔ یہ عموماً موضوعی جملے سے شروع ہوتا ہے، معاون تفصیلات اور مثالوں سے آگے بڑھتا ہے اور اختتامی جملے پر ختم ہوتا ہے۔ ہر پیراگراف میں ایک خیال رکھنے سے تحریر آسانی سے سمجھ آتی ہے۔",
    "pa": "پیراگراف اک اہم خیال بارے جملےاں دا مجموعہ ہوندا اے۔ ایہ عام طور اتے موضوعی جملے توں شروع ہوندا اے، معاون تفصیلاں تے مثالاں نال اگے ودھدا اے تے اختتامی جملے اتے مکدا اے۔ ہر پیراگراف وچ اک خیال رکھن نال لکھت سوکھی سمجھ آندی اے۔",
    "example": {
      "en": "Example: 'Trees are important for our city' can be a topic sentence, followed by reasons and examples.",
      "pa": "مثال: ’رکھ ساڈے شہر لئی اہم نیں‘ موضوعی جملہ ہو سکدا اے، جیہدے بعد وجہاں تے مثالاں آندیاں نیں۔",
      "ur": "مثال: ’درخت ہمارے شہر کے لیے اہم ہیں‘ موضوعی جملہ ہو سکتا ہے، جس کے بعد وجوہات اور مثالیں آتی ہیں۔"
    },
    "check": {
      "en": "What does a topic sentence do in a paragraph?",
      "pa": "پیراگراف وچ موضوعی جملہ کی کم کردا اے؟",
      "ur": "پیراگراف میں موضوعی جملہ کیا کام کرتا ہے؟"
    },
    "answerKeys": [
      "writing a strong paragraph"
    ],
    "weakNext": {
      "en": "Revise Writing a Strong Paragraph with the example, then try again.",
      "ur": "مثال کے ساتھ Writing a Strong Paragraph دوبارہ پڑھیں۔",
      "pa": "مثال نال Writing a Strong Paragraph دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Writing a Strong Paragraph educational diagram",
      "description": "Age-appropriate educational visual for Writing a Strong Paragraph",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-financial-literacy-unit-price-and-smart-buying-decisions",
    "keys": [
      "unit price and smart buying decisions",
      "financial literacy"
    ],
    "className": "6",
    "subject": "Financial Literacy",
    "chapter": "Comparing Prices",
    "page": "Starter",
    "topic": "Unit Price and Smart Buying Decisions",
    "label": "Class 6 / Financial Literacy / Unit Price and Smart Buying Decisions",
    "en": "Unit price tells the cost for one kilogram, one litre, or one item, which helps compare different pack sizes fairly. The cheapest option is not always best if quality is poor or the product will be wasted. Always check the total price, quantity, and expiry date before buying.",
    "ur": "اکائی قیمت ایک کلوگرام، ایک لیٹر یا ایک چیز کی قیمت بتاتی ہے، جس سے مختلف سائز کے پیکٹوں کا منصفانہ موازنہ کرنے میں مدد ملتی ہے۔ سب سے سستا انتخاب ہمیشہ بہترین نہیں ہوتا اگر معیار خراب ہو یا چیز ضائع ہو جائے۔ خریدنے سے پہلے ہمیشہ کل قیمت، مقدار اور اختتامی تاریخ دیکھیں۔",
    "pa": "اکائی قیمت اک کلوگرام، اک لیٹر یا اک چیز دی قیمت دسدی اے، جیہدے نال وکھرے سائز دے پیکٹاں دا ٹھیک مقابلہ کرن وچ مدد ملدی اے۔ سب توں سستا انتخاب ہمیشہ سب توں چنگا نہیں ہوندا جے معیار ماڑا ہووے یا چیز ضائع ہو جاوے۔ خریدن توں پہلاں ہمیشہ کل قیمت، مقدار تے مکن دی تاریخ ویکھو۔",
    "example": {
      "en": "Example: If 2 kilograms cost 400 rupees, the unit price is 200 rupees per kilogram.",
      "pa": "مثال: جے دو کلوگرام دی قیمت چار سو روپے ہووے تے اکائی قیمت دو سو روپے فی کلوگرام اے۔",
      "ur": "مثال: اگر دو کلوگرام کی قیمت چار سو روپے ہو تو اکائی قیمت دو سو روپے فی کلوگرام ہے۔"
    },
    "check": {
      "en": "Why is unit price useful when comparing products?",
      "pa": "چیزاں دا مقابلہ کردیاں اکائی قیمت کیوں فائدے مند اے؟",
      "ur": "مصنوعات کا موازنہ کرتے وقت اکائی قیمت کیوں مفید ہے؟"
    },
    "answerKeys": [
      "unit price and smart buying decisions"
    ],
    "weakNext": {
      "en": "Revise Unit Price and Smart Buying Decisions with the example, then try again.",
      "ur": "مثال کے ساتھ Unit Price and Smart Buying Decisions دوبارہ پڑھیں۔",
      "pa": "مثال نال Unit Price and Smart Buying Decisions دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Unit Price and Smart Buying Decisions educational diagram",
      "description": "Age-appropriate educational visual for Unit Price and Smart Buying Decisions",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-general-knowledge-how-inventions-change-daily-life",
    "keys": [
      "how inventions change daily life",
      "general knowledge"
    ],
    "className": "6",
    "subject": "General Knowledge",
    "chapter": "Inventions and Discoveries",
    "page": "Starter",
    "topic": "How Inventions Change Daily Life",
    "label": "Class 6 / General Knowledge / How Inventions Change Daily Life",
    "en": "Inventions are new tools or methods created to solve problems. Printing, electricity, telephones, and the internet changed how people learn, work, and communicate. Every invention should be used responsibly so its benefits are greater than its harms.",
    "ur": "ایجادات مسائل حل کرنے کے لیے بنائے گئے نئے آلات یا طریقے ہیں۔ چھپائی، بجلی، ٹیلی فون اور انٹرنیٹ نے لوگوں کے سیکھنے، کام کرنے اور رابطے کے طریقے بدل دیے۔ ہر ایجاد ذمہ داری سے استعمال کرنی چاہیے تاکہ اس کے فائدے نقصانات سے زیادہ ہوں۔",
    "pa": "ایجاداں مسئلے حل کرن لئی بنائے گئے نویں آلے یا طریقے نیں۔ چھپائی، بجلی، ٹیلی فون تے انٹرنیٹ نے لوکاں دے سکھن، کم کرن تے رابطے دے طریقے بدل دتے۔ ہر ایجاد ذمہ داری نال ورتنی چاہیدی اے تاں جے اوہدے فائدے نقصاناں توں ودھ ہون۔",
    "example": {
      "en": "Example: Electric light allows students to read safely after sunset.",
      "pa": "مثال: بجلی دی روشنی طالب علماں نوں سورج ڈبن مگروں محفوظ طریقے نال پڑھن دیندی اے۔",
      "ur": "مثال: بجلی کی روشنی طلبہ کو غروبِ آفتاب کے بعد محفوظ طریقے سے پڑھنے دیتی ہے۔"
    },
    "check": {
      "en": "Name one invention and explain how it changed daily life.",
      "pa": "اک ایجاد دا ناں دسو تے وضاحت کرو کہ اوہنے روز دی زندگی کیویں بدلی۔",
      "ur": "ایک ایجاد کا نام بتائیں اور وضاحت کریں کہ اس نے روزمرہ زندگی کیسے بدلی۔"
    },
    "answerKeys": [
      "how inventions change daily life"
    ],
    "weakNext": {
      "en": "Revise How Inventions Change Daily Life with the example, then try again.",
      "ur": "مثال کے ساتھ How Inventions Change Daily Life دوبارہ پڑھیں۔",
      "pa": "مثال نال How Inventions Change Daily Life دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "How Inventions Change Daily Life educational diagram",
      "description": "Age-appropriate educational visual for How Inventions Change Daily Life",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-6-tarbiyat-working-in-a-team-with-empathy",
    "keys": [
      "working in a team with empathy",
      "tarbiyat"
    ],
    "className": "6",
    "subject": "Tarbiyat",
    "chapter": "Teamwork and Leadership",
    "page": "Starter",
    "topic": "Working in a Team with Empathy",
    "label": "Class 6 / Tarbiyat / Working in a Team with Empathy",
    "en": "A good team member listens, shares work fairly, and encourages others. Empathy means trying to understand how another person feels before judging them. Leaders in a team serve the group by organising tasks and giving credit to everyone.",
    "ur": "اچھا ٹیم رکن سنتا ہے، کام منصفانہ طور پر بانٹتا ہے اور دوسروں کی حوصلہ افزائی کرتا ہے۔ ہمدردی کا مطلب ہے کہ کسی کے بارے میں فیصلہ کرنے سے پہلے اس کے احساسات سمجھنے کی کوشش کرنا۔ ٹیم کے رہنما کام منظم کر کے اور سب کو کریڈٹ دے کر گروہ کی خدمت کرتے ہیں۔",
    "pa": "چنگا ٹیم رکن سندا اے، کم انصاف نال ونڈدا اے تے دوجیاں دی حوصلہ افزائی کردا اے۔ ہمدردی دا مطلب اے کہ کسے بارے فیصلہ کرن توں پہلاں اوہدے احساس سمجھن دی کوشش کرنا۔ ٹیم دے رہنما کم ترتیب دے کے تے سب نوں کریڈٹ دے کے گروہ دی خدمت کردے نیں۔",
    "example": {
      "en": "Example: In a group project, one student researches, another writes, and another presents, while all help check the work.",
      "pa": "مثال: گروہی منصوبے وچ اک طالب علم تحقیق کردا اے، دوجا لکھدا اے تے تیجا پیش کردا اے، جد کہ سب کم جانچن وچ مدد کردے نیں۔",
      "ur": "مثال: گروہی منصوبے میں ایک طالب علم تحقیق کرتا ہے، دوسرا لکھتا ہے اور تیسرا پیش کرتا ہے، جبکہ سب کام جانچنے میں مدد کرتے ہیں۔"
    },
    "check": {
      "en": "How does empathy help a team work better?",
      "pa": "ہمدردی ٹیم نوں چنگا کم کرن وچ کیویں مدد دیندی اے؟",
      "ur": "ہمدردی ٹیم کو بہتر کام کرنے میں کیسے مدد دیتی ہے؟"
    },
    "answerKeys": [
      "working in a team with empathy"
    ],
    "weakNext": {
      "en": "Revise Working in a Team with Empathy with the example, then try again.",
      "ur": "مثال کے ساتھ Working in a Team with Empathy دوبارہ پڑھیں۔",
      "pa": "مثال نال Working in a Team with Empathy دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Working in a Team with Empathy educational diagram",
      "description": "Age-appropriate educational visual for Working in a Team with Empathy",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-communication-skills-listening-with-respect",
    "keys": [
      "listening with respect",
      "communication skills"
    ],
    "className": "7",
    "subject": "Communication Skills",
    "chapter": "Listening and Speaking",
    "page": "Starter",
    "topic": "Listening with Respect",
    "label": "Class 7 / Communication Skills / Listening with Respect",
    "en": "Good communication begins with listening without interrupting. Look at the speaker, understand the main idea, and then reply in clear and polite words.",
    "ur": "اچھی گفتگو بغیر ٹوکے سننے سے شروع ہوتی ہے۔ بولنے والے کی طرف دیکھیں، اصل بات سمجھیں اور پھر واضح اور شائستہ الفاظ میں جواب دیں۔",
    "pa": "چنگی گل بات بغیر ٹوکے سنن توں شروع ہوندی اے۔ بولن والے ول ویکھو، اصل گل سمجھو تے فیر صاف تے شائستہ لفظاں وچ جواب دیو۔",
    "example": {
      "en": "Example: A student listens to the full question before answering.",
      "pa": "مثال: اک طالب علم جواب دین توں پہلاں پورا سوال سندا اے۔",
      "ur": "مثال: ایک طالب علم جواب دینے سے پہلے پورا سوال سنتا ہے۔"
    },
    "check": {
      "en": "Why should we listen before replying?",
      "pa": "جواب دین توں پہلاں سننا کیوں ضروری اے؟",
      "ur": "جواب دینے سے پہلے سننا کیوں ضروری ہے؟"
    },
    "answerKeys": [
      "listening with respect"
    ],
    "weakNext": {
      "en": "Revise Listening with Respect with the example, then try again.",
      "ur": "مثال کے ساتھ Listening with Respect دوبارہ پڑھیں۔",
      "pa": "مثال نال Listening with Respect دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Listening with Respect educational diagram",
      "description": "Age-appropriate educational visual for Listening with Respect",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-computer-files-and-folders",
    "keys": [
      "files and folders",
      "computer"
    ],
    "className": "7",
    "subject": "Computer",
    "chapter": "Using a Computer",
    "page": "Starter",
    "topic": "Files and Folders",
    "label": "Class 7 / Computer / Files and Folders",
    "en": "A file stores information such as text, a picture, or a sound. Folders help us arrange related files so they are easy to find later.",
    "ur": "فائل میں متن، تصویر یا آواز جیسی معلومات محفوظ ہوتی ہیں۔ فولڈر متعلقہ فائلوں کو ترتیب دینے میں مدد دیتے ہیں تاکہ وہ بعد میں آسانی سے مل جائیں۔",
    "pa": "فائل وچ متن، تصویر یا آواز ورگی معلومات محفوظ ہوندیاں نیں۔ فولڈر متعلقہ فائلاں نوں ترتیب دین وچ مدد دیندے نیں تاں جو اوہ بعد وچ سوکھ نال مل جان۔",
    "example": {
      "en": "Example: Put all science notes in a folder named Science.",
      "pa": "مثال: سائنس دے سارے نوٹس سائنس ناں دے فولڈر وچ رکھو۔",
      "ur": "مثال: سائنس کے تمام نوٹس سائنس نامی فولڈر میں رکھیں۔"
    },
    "check": {
      "en": "How do folders help computer users?",
      "pa": "فولڈر کمپیوٹر ورتن والیاں دی کیویں مدد کردے نیں؟",
      "ur": "فولڈر کمپیوٹر استعمال کرنے والوں کی کیسے مدد کرتے ہیں؟"
    },
    "answerKeys": [
      "files and folders"
    ],
    "weakNext": {
      "en": "Revise Files and Folders with the example, then try again.",
      "ur": "مثال کے ساتھ Files and Folders دوبارہ پڑھیں۔",
      "pa": "مثال نال Files and Folders دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Files and Folders educational diagram",
      "description": "Age-appropriate educational visual for Files and Folders",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-current-affairs-checking-news-carefully",
    "keys": [
      "checking news carefully",
      "current affairs"
    ],
    "className": "7",
    "subject": "Current Affairs",
    "chapter": "Understanding News",
    "page": "Starter",
    "topic": "Checking News Carefully",
    "label": "Class 7 / Current Affairs / Checking News Carefully",
    "en": "Before believing a news item, check who published it and when. Compare it with another trusted source and do not share it if the facts are unclear.",
    "ur": "کسی خبر پر یقین کرنے سے پہلے دیکھیں کہ اسے کس نے اور کب شائع کیا۔ اس کا موازنہ کسی دوسرے قابل اعتماد ذریعے سے کریں اور حقائق واضح نہ ہوں تو اسے آگے نہ بھیجیں۔",
    "pa": "کسے خبر تے یقین کرن توں پہلاں ویکھو کہ اوہ کس نے تے کدوں شائع کیتی۔ اوہدا موازنہ کسے دوجے بھروسے والے ذریعے نال کرو تے جے حقائق صاف نہ ہون تاں اوہنوں اگے نہ بھیجو۔",
    "example": {
      "en": "Example: A student checks the date and source of a weather report.",
      "pa": "مثال: اک طالب علم موسم دی رپورٹ دی تاریخ تے ذریعہ جانچدا اے۔",
      "ur": "مثال: ایک طالب علم موسم کی رپورٹ کی تاریخ اور ذریعہ جانچتا ہے۔"
    },
    "check": {
      "en": "What should you check before sharing news?",
      "pa": "خبر اگے بھیجن توں پہلاں تہانوں کی جانچنا چاہیدا اے؟",
      "ur": "خبر آگے بھیجنے سے پہلے آپ کو کیا جانچنا چاہیے؟"
    },
    "answerKeys": [
      "checking news carefully"
    ],
    "weakNext": {
      "en": "Revise Checking News Carefully with the example, then try again.",
      "ur": "مثال کے ساتھ Checking News Carefully دوبارہ پڑھیں۔",
      "pa": "مثال نال Checking News Carefully دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Checking News Carefully educational diagram",
      "description": "Age-appropriate educational visual for Checking News Carefully",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-digital-literacy-strong-passwords",
    "keys": [
      "strong passwords",
      "digital literacy"
    ],
    "className": "7",
    "subject": "Digital Literacy",
    "chapter": "Online Safety",
    "page": "Starter",
    "topic": "Strong Passwords",
    "label": "Class 7 / Digital Literacy / Strong Passwords",
    "en": "A strong password is long and different for each account. Never share your password with others, even if someone claims to need it for help.",
    "ur": "مضبوط پاس ورڈ لمبا ہوتا ہے اور ہر اکاؤنٹ کے لیے مختلف ہوتا ہے۔ اپنا پاس ورڈ کسی کے ساتھ نہ بانٹیں، چاہے کوئی مدد کے نام پر ہی کیوں نہ مانگے۔",
    "pa": "مضبوط پاس ورڈ لمبا ہوندا اے تے ہر اکاؤنٹ لئی وکھرا ہوندا اے۔ اپنا پاس ورڈ کسے نال نہ ونڈو، بھاویں کوئی مدد دے ناں تے ہی کیوں نہ منگے۔",
    "example": {
      "en": "Example: Use a long phrase that only you can remember.",
      "pa": "مثال: اک لمبا جملہ ورتو جیہڑا صرف تہانوں یاد ہووے۔",
      "ur": "مثال: ایک لمبا جملہ استعمال کریں جو صرف آپ کو یاد ہو۔"
    },
    "check": {
      "en": "Why should each account have a different password?",
      "pa": "ہر اکاؤنٹ دا پاس ورڈ وکھرا کیوں ہونا چاہیدا اے؟",
      "ur": "ہر اکاؤنٹ کا پاس ورڈ مختلف کیوں ہونا چاہیے؟"
    },
    "answerKeys": [
      "strong passwords"
    ],
    "weakNext": {
      "en": "Revise Strong Passwords with the example, then try again.",
      "ur": "مثال کے ساتھ Strong Passwords دوبارہ پڑھیں۔",
      "pa": "مثال نال Strong Passwords دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Strong Passwords educational diagram",
      "description": "Age-appropriate educational visual for Strong Passwords",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-english-linguistics-nouns-and-verbs",
    "keys": [
      "nouns and verbs",
      "english linguistics"
    ],
    "className": "7",
    "subject": "English Linguistics",
    "chapter": "Grammar Basics",
    "page": "Starter",
    "topic": "Nouns and Verbs",
    "label": "Class 7 / English Linguistics / Nouns and Verbs",
    "en": "A noun names a person, place, thing, or idea. A verb shows an action or a state, and both help a sentence make complete sense.",
    "ur": "اسم کسی شخص، جگہ، چیز یا خیال کا نام ہوتا ہے۔ فعل عمل یا حالت ظاہر کرتا ہے، اور دونوں مل کر جملے کو مکمل معنی دیتے ہیں۔",
    "pa": "اسم کسے بندے، تھاں، چیز یا خیال دا ناں ہوندا اے۔ فعل عمل یا حالت ظاہر کردا اے، تے دونویں مل کے جملے نوں مکمل معنی دیندے نیں۔",
    "example": {
      "en": "Example: In 'Ali reads', Ali is a noun and reads is a verb.",
      "pa": "مثال: 'علی پڑھدا اے' وچ علی اسم اے تے پڑھدا اے فعل اے۔",
      "ur": "مثال: 'علی پڑھتا ہے' میں علی اسم ہے اور پڑھتا ہے فعل ہے۔"
    },
    "check": {
      "en": "Which word is the verb in 'Sara writes neatly'?",
      "pa": "'سارہ صاف لکھدی اے' وچ فعل کیہڑا لفظ اے؟",
      "ur": "'سارہ صاف لکھتی ہے' میں فعل کون سا لفظ ہے؟"
    },
    "answerKeys": [
      "nouns and verbs"
    ],
    "weakNext": {
      "en": "Revise Nouns and Verbs with the example, then try again.",
      "ur": "مثال کے ساتھ Nouns and Verbs دوبارہ پڑھیں۔",
      "pa": "مثال نال Nouns and Verbs دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Nouns and Verbs educational diagram",
      "description": "Age-appropriate educational visual for Nouns and Verbs",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-financial-literacy-saving-small-amounts",
    "keys": [
      "saving small amounts",
      "financial literacy"
    ],
    "className": "7",
    "subject": "Financial Literacy",
    "chapter": "Money Habits",
    "page": "Starter",
    "topic": "Saving Small Amounts",
    "label": "Class 7 / Financial Literacy / Saving Small Amounts",
    "en": "Saving means keeping part of your money for a future need instead of spending it all at once. Even small regular savings can grow into a useful amount over time.",
    "ur": "بچت کا مطلب ہے سارا پیسہ ایک ساتھ خرچ کرنے کے بجائے اس کا کچھ حصہ مستقبل کی ضرورت کے لیے رکھنا۔ چھوٹی مگر باقاعدہ بچت بھی وقت کے ساتھ مفید رقم بن سکتی ہے۔",
    "pa": "بچت دا مطلب اے سارا پیسہ اکٹھا خرچ کرن دی بجائے اوہدا کجھ حصہ آون والی لوڑ لئی رکھنا۔ نکی پر باقاعدہ بچت وی ویلے نال مفید رقم بن سکدی اے۔",
    "example": {
      "en": "Example: Save a few rupees each week for school supplies.",
      "pa": "مثال: اسکول دیاں چیزاں لئی ہر ہفتے کجھ روپے بچاؤ۔",
      "ur": "مثال: اسکول کی اشیا کے لیے ہر ہفتے کچھ روپے بچائیں۔"
    },
    "check": {
      "en": "Why is regular saving useful?",
      "pa": "باقاعدہ بچت کیوں مفید اے؟",
      "ur": "باقاعدہ بچت کیوں مفید ہے؟"
    },
    "answerKeys": [
      "saving small amounts"
    ],
    "weakNext": {
      "en": "Revise Saving Small Amounts with the example, then try again.",
      "ur": "مثال کے ساتھ Saving Small Amounts دوبارہ پڑھیں۔",
      "pa": "مثال نال Saving Small Amounts دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Saving Small Amounts educational diagram",
      "description": "Age-appropriate educational visual for Saving Small Amounts",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-general-knowledge-continents-and-oceans",
    "keys": [
      "continents and oceans",
      "general knowledge"
    ],
    "className": "7",
    "subject": "General Knowledge",
    "chapter": "Our World",
    "page": "Starter",
    "topic": "Continents and Oceans",
    "label": "Class 7 / General Knowledge / Continents and Oceans",
    "en": "Earth has seven continents, including Asia, Africa, and Europe. Large bodies of salt water between continents are called oceans, such as the Pacific and Atlantic.",
    "ur": "زمین پر سات براعظم ہیں، جن میں ایشیا، افریقہ اور یورپ شامل ہیں۔ براعظموں کے درمیان نمکین پانی کے بڑے ذخیرے سمندر کہلاتے ہیں، جیسے بحرالکاہل اور بحراوقیانوس۔",
    "pa": "زمین تے ست براعظم نیں، جنہاں وچ ایشیا، افریقہ تے یورپ شامل نیں۔ براعظماں دے وچکار نمکین پانی دے وڈے ذخیرے سمندر کہاندے نیں، جیویں بحرالکاہل تے بحراوقیانوس۔",
    "example": {
      "en": "Example: Pakistan is located in the continent of Asia.",
      "pa": "مثال: پاکستان ایشیا دے براعظم وچ واقع اے۔",
      "ur": "مثال: پاکستان ایشیا کے براعظم میں واقع ہے۔"
    },
    "check": {
      "en": "How many continents are there on Earth?",
      "pa": "زمین تے کنے براعظم نیں؟",
      "ur": "زمین پر کتنے براعظم ہیں؟"
    },
    "answerKeys": [
      "continents and oceans"
    ],
    "weakNext": {
      "en": "Revise Continents and Oceans with the example, then try again.",
      "ur": "مثال کے ساتھ Continents and Oceans دوبارہ پڑھیں۔",
      "pa": "مثال نال Continents and Oceans دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Continents and Oceans educational diagram",
      "description": "Age-appropriate educational visual for Continents and Oceans",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-geography-of-pakistan-the-indus-river-system",
    "keys": [
      "the indus river system",
      "geography of pakistan"
    ],
    "className": "7",
    "subject": "Geography of Pakistan",
    "chapter": "Rivers and Land",
    "page": "Starter",
    "topic": "The Indus River System",
    "label": "Class 7 / Geography of Pakistan / The Indus River System",
    "en": "The Indus River flows through Pakistan from north to south and reaches the Arabian Sea. Its water supports farming, cities, and wildlife along its banks.",
    "ur": "دریائے سندھ شمال سے جنوب کی طرف پاکستان سے گزرتا ہوا بحیرہ عرب تک پہنچتا ہے۔ اس کا پانی اس کے کناروں پر کھیتی باڑی، شہروں اور جنگلی حیات کی مدد کرتا ہے۔",
    "pa": "دریائے سندھ اتر توں دکھن ول پاکستان وچوں لنگھدا ہویا بحیرہ عرب تیکر اپڑدا اے۔ اوہدا پانی اوہدے کنڈھیاں تے کھیتی باڑی، شہراں تے جنگلی حیات دی مدد کردا اے۔",
    "example": {
      "en": "Example: Farmers use river water to irrigate their fields.",
      "pa": "مثال: کسان اپنے کھیتاں نوں پانی دین لئی دریا دا پانی ورتدے نیں۔",
      "ur": "مثال: کسان اپنے کھیتوں کو سیراب کرنے کے لیے دریا کا پانی استعمال کرتے ہیں۔"
    },
    "check": {
      "en": "Where does the Indus River end?",
      "pa": "دریائے سندھ کتھے مکدا اے؟",
      "ur": "دریائے سندھ کہاں ختم ہوتا ہے؟"
    },
    "answerKeys": [
      "the indus river system"
    ],
    "weakNext": {
      "en": "Revise The Indus River System with the example, then try again.",
      "ur": "مثال کے ساتھ The Indus River System دوبارہ پڑھیں۔",
      "pa": "مثال نال The Indus River System دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "The Indus River System educational diagram",
      "description": "Age-appropriate educational visual for The Indus River System",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-history-for-pakistan-pakistan-in-1947",
    "keys": [
      "pakistan in 1947",
      "history for pakistan"
    ],
    "className": "7",
    "subject": "History for Pakistan",
    "chapter": "Independence",
    "page": "Starter",
    "topic": "Pakistan in 1947",
    "label": "Class 7 / History for Pakistan / Pakistan in 1947",
    "en": "Pakistan became an independent country on 14 August 1947. People celebrate Independence Day each year to remember this important event and the efforts behind it.",
    "ur": "پاکستان 14 اگست 1947 کو ایک آزاد ملک بنا۔ لوگ ہر سال اس اہم واقعے اور اس کے پیچھے کی کوششوں کو یاد کرنے کے لیے یوم آزادی مناتے ہیں۔",
    "pa": "پاکستان 14 اگست 1947 نوں اک آزاد ملک بنیا۔ لوک ہر سال ایس اہم واقعے تے اوہدے پچھے دیاں کوششاں نوں یاد کرن لئی یوم آزادی مناندے نیں۔",
    "example": {
      "en": "Example: Schools hold flag ceremonies on Independence Day.",
      "pa": "مثال: اسکول یوم آزادی تے پرچم کشائی دیاں تقریباں کردے نیں۔",
      "ur": "مثال: اسکول یوم آزادی پر پرچم کشائی کی تقریبات منعقد کرتے ہیں۔"
    },
    "check": {
      "en": "When did Pakistan become independent?",
      "pa": "پاکستان کدوں آزاد ہویا؟",
      "ur": "پاکستان کب آزاد ہوا؟"
    },
    "answerKeys": [
      "pakistan in 1947"
    ],
    "weakNext": {
      "en": "Revise Pakistan in 1947 with the example, then try again.",
      "ur": "مثال کے ساتھ Pakistan in 1947 دوبارہ پڑھیں۔",
      "pa": "مثال نال Pakistan in 1947 دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Pakistan in 1947 educational diagram",
      "description": "Age-appropriate educational visual for Pakistan in 1947",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-islamiyat-honesty-in-daily-life",
    "keys": [
      "honesty in daily life",
      "islamiyat"
    ],
    "className": "7",
    "subject": "Islamiyat",
    "chapter": "Good Character",
    "page": "Starter",
    "topic": "Honesty in Daily Life",
    "label": "Class 7 / Islamiyat / Honesty in Daily Life",
    "en": "Honesty means speaking the truth and keeping promises. An honest person is trusted by family, friends, and teachers.",
    "ur": "ایمانداری کا مطلب سچ بولنا اور وعدے پورے کرنا ہے۔ ایماندار شخص پر خاندان، دوست اور استاد بھروسا کرتے ہیں۔",
    "pa": "ایمانداری دا مطلب سچ بولنا تے وعدے پورے کرنا اے۔ ایماندار بندے تے ٹبر، دوست تے استاد بھروسا کردے نیں۔",
    "example": {
      "en": "Example: Return a lost pencil to its owner instead of keeping it.",
      "pa": "مثال: گواچی ہوئی پنسل اپنے کول رکھن دی بجائے اوہدے مالک نوں واپس کرو۔",
      "ur": "مثال: گمشدہ پنسل اپنے پاس رکھنے کے بجائے اس کے مالک کو واپس کریں۔"
    },
    "check": {
      "en": "How does honesty build trust?",
      "pa": "ایمانداری بھروسا کیویں پیدا کردی اے؟",
      "ur": "ایمانداری بھروسا کیسے پیدا کرتی ہے؟"
    },
    "answerKeys": [
      "honesty in daily life"
    ],
    "weakNext": {
      "en": "Revise Honesty in Daily Life with the example, then try again.",
      "ur": "مثال کے ساتھ Honesty in Daily Life دوبارہ پڑھیں۔",
      "pa": "مثال نال Honesty in Daily Life دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Honesty in Daily Life educational diagram",
      "description": "Age-appropriate educational visual for Honesty in Daily Life",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-tarbiyat-respecting-elders",
    "keys": [
      "respecting elders",
      "tarbiyat"
    ],
    "className": "7",
    "subject": "Tarbiyat",
    "chapter": "Good Manners",
    "page": "Starter",
    "topic": "Respecting Elders",
    "label": "Class 7 / Tarbiyat / Respecting Elders",
    "en": "Respecting elders means listening to them, speaking politely, and helping them when needed. Such manners make the home and school peaceful for everyone.",
    "ur": "بڑوں کا احترام کرنے کا مطلب ان کی بات سننا، شائستگی سے بولنا اور ضرورت پر ان کی مدد کرنا ہے۔ ایسے آداب گھر اور اسکول کو سب کے لیے پرامن بناتے ہیں۔",
    "pa": "وڈیاں دا احترام کرن دا مطلب اوہناں دی گل سننا، شائستگی نال بولنا تے لوڑ پین تے اوہناں دی مدد کرنا اے۔ ایہو جئے آداب گھر تے اسکول نوں ساریاں لئی پرامن بناندے نیں۔",
    "example": {
      "en": "Example: Offer your seat to an elderly person.",
      "pa": "مثال: کسے بزرگ بندے نوں اپنی تھاں بیٹھن لئی پیش کرو۔",
      "ur": "مثال: کسی بزرگ شخص کو اپنی جگہ بیٹھنے کے لیے پیش کریں۔"
    },
    "check": {
      "en": "What is one way to show respect to elders?",
      "ur": "بڑوں کے احترام کا ایک طریقہ کیا ہے؟",
      "pa": "وڈیاں دے احترام دا اک طریقہ کیہ اے؟"
    },
    "answerKeys": [
      "respecting elders"
    ],
    "weakNext": {
      "en": "Revise Respecting Elders with the example, then try again.",
      "ur": "مثال کے ساتھ Respecting Elders دوبارہ پڑھیں۔",
      "pa": "مثال نال Respecting Elders دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Respecting Elders educational diagram",
      "description": "Age-appropriate educational visual for Respecting Elders",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-7-urdu-",
    "keys": [
      "اسم اور فعل کی پہچان",
      "urdu"
    ],
    "className": "7",
    "subject": "Urdu",
    "chapter": "قواعد",
    "page": "Starter",
    "topic": "اسم اور فعل کی پہچان",
    "label": "Class 7 / Urdu / اسم اور فعل کی پہچان",
    "en": "In Urdu grammar, a noun names a person, place, or thing. A verb tells what action is happening, such as reading, writing, or playing.",
    "ur": "اردو قواعد میں اسم کسی شخص، جگہ یا چیز کا نام ہوتا ہے۔ فعل بتاتا ہے کہ کیا عمل ہو رہا ہے، جیسے پڑھنا، لکھنا یا کھیلنا۔",
    "pa": "اردو قواعد وچ اسم کسے بندے، تھاں یا چیز دا ناں ہوندا اے۔ فعل دسدا اے کہ کیہ عمل ہو رہیا اے، جیویں پڑھنا، لکھنا یا کھیڈنا۔",
    "example": {
      "en": "Example: In 'the child plays', child is a noun and plays is a verb.",
      "pa": "مثال: 'بچہ کھیڈدا اے' وچ بچہ اسم اے تے کھیڈدا اے فعل اے۔",
      "ur": "مثال: 'بچہ کھیلتا ہے' میں بچہ اسم ہے اور کھیلتا ہے فعل ہے۔"
    },
    "check": {
      "en": "What does a verb show in a sentence?",
      "pa": "جملے وچ فعل کیہ ظاہر کردا اے؟",
      "ur": "جملے میں فعل کیا ظاہر کرتا ہے؟"
    },
    "answerKeys": [
      "اسم اور فعل کی پہچان"
    ],
    "weakNext": {
      "en": "Revise اسم اور فعل کی پہچان with the example, then try again.",
      "ur": "مثال کے ساتھ اسم اور فعل کی پہچان دوبارہ پڑھیں۔",
      "pa": "مثال نال اسم اور فعل کی پہچان دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "اسم اور فعل کی پہچان educational diagram",
      "description": "Age-appropriate educational visual for اسم اور فعل کی پہچان",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-communication-skills-presenting-an-idea",
    "keys": [
      "presenting an idea",
      "communication skills"
    ],
    "className": "8",
    "subject": "Communication Skills",
    "chapter": "Speaking Clearly",
    "page": "Starter",
    "topic": "Presenting an Idea",
    "label": "Class 8 / Communication Skills / Presenting an Idea",
    "en": "To present an idea clearly, begin with your main point and then give supporting details. Speak slowly, use simple words, and invite questions at the end.",
    "ur": "کسی خیال کو واضح طور پر پیش کرنے کے لیے اپنی اصل بات سے آغاز کریں اور پھر معاون تفصیلات دیں۔ آہستہ بولیں، سادہ الفاظ استعمال کریں اور آخر میں سوالات کی دعوت دیں۔",
    "pa": "کسے خیال نوں صاف طور تے پیش کرن لئی اپنی اصل گل توں شروع کرو تے فیر معاون تفصیلاں دیو۔ ہولی بولو، سادہ لفظ ورتو تے آخر وچ سوالاں دی دعوت دیو۔",
    "example": {
      "en": "Example: Start a class talk by stating your topic in one sentence.",
      "pa": "مثال: کلاس دی گل بات دا آغاز اپنے موضوع نوں اک جملے وچ دس کے کرو۔",
      "ur": "مثال: کلاس کی گفتگو کا آغاز اپنے موضوع کو ایک جملے میں بیان کر کے کریں۔"
    },
    "check": {
      "en": "What should come first in a clear presentation?",
      "pa": "صاف پیشکش وچ سب توں پہلاں کیہ آنا چاہیدا اے؟",
      "ur": "واضح پیشکش میں سب سے پہلے کیا آنا چاہیے؟"
    },
    "answerKeys": [
      "presenting an idea"
    ],
    "weakNext": {
      "en": "Revise Presenting an Idea with the example, then try again.",
      "ur": "مثال کے ساتھ Presenting an Idea دوبارہ پڑھیں۔",
      "pa": "مثال نال Presenting an Idea دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Presenting an Idea educational diagram",
      "description": "Age-appropriate educational visual for Presenting an Idea",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-current-affairs-fact-and-opinion",
    "keys": [
      "fact and opinion",
      "current affairs"
    ],
    "className": "8",
    "subject": "Current Affairs",
    "chapter": "Reading Reports",
    "page": "Starter",
    "topic": "Fact and Opinion",
    "label": "Class 8 / Current Affairs / Fact and Opinion",
    "en": "A fact can be checked with evidence, such as a date or a measurement. An opinion shows what someone thinks or feels, so readers should learn to tell them apart.",
    "ur": "حقیقت کو ثبوت سے جانچا جا سکتا ہے، جیسے تاریخ یا پیمائش۔ رائے ظاہر کرتی ہے کہ کوئی کیا سوچتا یا محسوس کرتا ہے، اس لیے قارئین کو ان میں فرق کرنا سیکھنا چاہیے۔",
    "pa": "حقیقت نوں ثبوت نال جانچیا جا سکدا اے، جیویں تاریخ یا پیمائش۔ رائے ظاہر کردی اے کہ کوئی کیہ سوچدا یا محسوس کردا اے، ایس لئی پڑھن والیاں نوں اوہناں وچ فرق کرنا سکھنا چاہیدا اے۔",
    "example": {
      "en": "Example: 'Rain fell yesterday' is a fact, but 'rain is pleasant' is an opinion.",
      "pa": "مثال: 'کل بارش ہوئی' حقیقت اے، پر 'بارش خوشگوار اے' رائے اے۔",
      "ur": "مثال: 'کل بارش ہوئی' حقیقت ہے، مگر 'بارش خوشگوار ہے' رائے ہے۔"
    },
    "check": {
      "en": "How can a fact be checked?",
      "pa": "حقیقت نوں کیویں جانچیا جا سکدا اے؟",
      "ur": "حقیقت کو کیسے جانچا جا سکتا ہے؟"
    },
    "answerKeys": [
      "fact and opinion"
    ],
    "weakNext": {
      "en": "Revise Fact and Opinion with the example, then try again.",
      "ur": "مثال کے ساتھ Fact and Opinion دوبارہ پڑھیں۔",
      "pa": "مثال نال Fact and Opinion دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Fact and Opinion educational diagram",
      "description": "Age-appropriate educational visual for Fact and Opinion",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-digital-literacy-protecting-personal-information",
    "keys": [
      "protecting personal information",
      "digital literacy"
    ],
    "className": "8",
    "subject": "Digital Literacy",
    "chapter": "Privacy and Safety",
    "page": "Starter",
    "topic": "Protecting Personal Information",
    "label": "Class 8 / Digital Literacy / Protecting Personal Information",
    "en": "Private details include where a person lives, contact numbers, and school details. Keep them private, tell only trusted people, and check privacy settings on every app you use.",
    "ur": "ذاتی معلومات میں آپ کا پتہ، فون نمبر اور اسکول کی تفصیلات شامل ہیں۔ یہ صرف قابل اعتماد لوگوں کے ساتھ بانٹیں اور استعمال کی جانے والی ہر ایپ کی رازداری کی ترتیبات جانچیں۔",
    "pa": "ذاتی معلومات وچ تہاڈا پتہ، فون نمبر تے اسکول دیاں تفصیلاں شامل نیں۔ ایہ صرف بھروسے والے لوکاں نال ونڈو تے ورتی جان والی ہر ایپ دی رازداری دیاں ترتیباں جانچو۔",
    "example": {
      "en": "Example: Do not post a home location on a public page.",
      "pa": "مثال: اپنے گھر دا پتہ کسے عوامی صفحے تے نہ لاؤ۔",
      "ur": "مثال: اپنا گھر کا پتہ کسی عوامی صفحے پر نہ لگائیں۔"
    },
    "check": {
      "en": "Why should privacy settings be checked?",
      "pa": "رازداری دیاں ترتیباں کیوں جانچنیاں چاہیدیاں نیں؟",
      "ur": "رازداری کی ترتیبات کیوں جانچنی چاہئیں؟"
    },
    "answerKeys": [
      "protecting personal information"
    ],
    "weakNext": {
      "en": "Revise Protecting Personal Information with the example, then try again.",
      "ur": "مثال کے ساتھ Protecting Personal Information دوبارہ پڑھیں۔",
      "pa": "مثال نال Protecting Personal Information دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Protecting Personal Information educational diagram",
      "description": "Age-appropriate educational visual for Protecting Personal Information",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-english-linguistics-types-of-sentences",
    "keys": [
      "types of sentences",
      "english linguistics"
    ],
    "className": "8",
    "subject": "English Linguistics",
    "chapter": "Sentence Structure",
    "page": "Starter",
    "topic": "Types of Sentences",
    "label": "Class 8 / English Linguistics / Types of Sentences",
    "en": "A statement gives information, a question asks for information, and a command gives an instruction. An exclamation shows strong feeling and ends with an exclamation mark.",
    "ur": "بیانیہ جملہ معلومات دیتا ہے، سوالیہ جملہ معلومات مانگتا ہے اور حکمیہ جملہ ہدایت دیتا ہے۔ فجائیہ جملہ شدید جذبات ظاہر کرتا ہے اور فجائیہ نشان پر ختم ہوتا ہے۔",
    "pa": "بیانیہ جملہ معلومات دیندا اے، سوالیہ جملہ معلومات منگدا اے تے حکمیہ جملہ ہدایت دیندا اے۔ فجائیہ جملہ تیز جذبات ظاہر کردا اے تے فجائیہ نشان تے مکدا اے۔",
    "example": {
      "en": "Example: 'Please close the door' is a command.",
      "pa": "مثال: 'مہربانی کر کے بوہا بند کرو' اک حکم اے۔",
      "ur": "مثال: 'براہ کرم دروازہ بند کریں' ایک حکم ہے۔"
    },
    "check": {
      "en": "Which sentence type asks for information?",
      "pa": "کیہڑی قسم دا جملہ معلومات منگدا اے؟",
      "ur": "کون سی قسم کا جملہ معلومات مانگتا ہے؟"
    },
    "answerKeys": [
      "types of sentences"
    ],
    "weakNext": {
      "en": "Revise Types of Sentences with the example, then try again.",
      "ur": "مثال کے ساتھ Types of Sentences دوبارہ پڑھیں۔",
      "pa": "مثال نال Types of Sentences دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Types of Sentences educational diagram",
      "description": "Age-appropriate educational visual for Types of Sentences",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-financial-literacy-needs-and-wants",
    "keys": [
      "needs and wants",
      "financial literacy"
    ],
    "className": "8",
    "subject": "Financial Literacy",
    "chapter": "Budgeting",
    "page": "Starter",
    "topic": "Needs and Wants",
    "label": "Class 8 / Financial Literacy / Needs and Wants",
    "en": "Needs are things required for daily life, such as food and school books. Wants are enjoyable extras, and a simple budget helps us cover needs before spending on wants.",
    "ur": "ضروریات وہ چیزیں ہیں جو روزمرہ زندگی کے لیے لازم ہیں، جیسے خوراک اور اسکول کی کتابیں۔ خواہشات خوشگوار اضافی چیزیں ہیں، اور سادہ بجٹ خواہشات پر خرچ سے پہلے ضروریات پوری کرنے میں مدد دیتا ہے۔",
    "pa": "لوڑاں اوہ چیزاں نیں جیہڑیاں روز دی زندگی لئی لازم نیں، جیویں خوراک تے اسکول دیاں کتاباں۔ چاہتاں خوشگوار ودھ چیزاں نیں، تے سادہ بجٹ چاہتاں تے خرچ توں پہلاں لوڑاں پورا کرن وچ مدد دیندا اے۔",
    "example": {
      "en": "Example: A notebook is a need, while a new game may be a want.",
      "pa": "مثال: نوٹ بک لوڑ اے، جد کہ نویں کھیڈ چاہت ہو سکدی اے۔",
      "ur": "مثال: نوٹ بک ضرورت ہے، جبکہ نیا کھیل خواہش ہو سکتا ہے۔"
    },
    "check": {
      "en": "What should a budget cover first?",
      "pa": "بجٹ وچ سب توں پہلاں کیہ شامل ہونا چاہیدا اے؟",
      "ur": "بجٹ میں سب سے پہلے کیا شامل ہونا چاہیے؟"
    },
    "answerKeys": [
      "needs and wants"
    ],
    "weakNext": {
      "en": "Revise Needs and Wants with the example, then try again.",
      "ur": "مثال کے ساتھ Needs and Wants دوبارہ پڑھیں۔",
      "pa": "مثال نال Needs and Wants دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Needs and Wants educational diagram",
      "description": "Age-appropriate educational visual for Needs and Wants",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-general-knowledge-planets-of-the-solar-system",
    "keys": [
      "planets of the solar system",
      "general knowledge"
    ],
    "className": "8",
    "subject": "General Knowledge",
    "chapter": "Space",
    "page": "Starter",
    "topic": "Planets of the Solar System",
    "label": "Class 8 / General Knowledge / Planets of the Solar System",
    "en": "Eight planets travel around the Sun in our solar system. Earth is the third planet from the Sun and the only one known to support life.",
    "ur": "ہمارے نظام شمسی میں آٹھ سیارے سورج کے گرد گردش کرتے ہیں۔ زمین سورج سے تیسرا سیارہ ہے اور زندگی کی حمایت کرنے والا واحد معلوم سیارہ ہے۔",
    "pa": "ساڈے نظام شمسی وچ اٹھ سیارے سورج دے آلے دوالے گھمدے نیں۔ زمین سورج توں تیجا سیارہ اے تے زندگی دی حمایت کرن والا اکو معلوم سیارہ اے۔",
    "example": {
      "en": "Example: Mars is often called the Red Planet.",
      "pa": "مثال: مریخ نوں اکثر سرخ سیارہ کہیا جاندا اے۔",
      "ur": "مثال: مریخ کو اکثر سرخ سیارہ کہا جاتا ہے۔"
    },
    "check": {
      "en": "Which planet is third from the Sun?",
      "pa": "سورج توں تیجا سیارہ کیہڑا اے؟",
      "ur": "سورج سے تیسرا سیارہ کون سا ہے؟"
    },
    "answerKeys": [
      "planets of the solar system"
    ],
    "weakNext": {
      "en": "Revise Planets of the Solar System with the example, then try again.",
      "ur": "مثال کے ساتھ Planets of the Solar System دوبارہ پڑھیں۔",
      "pa": "مثال نال Planets of the Solar System دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Planets of the Solar System educational diagram",
      "description": "Age-appropriate educational visual for Planets of the Solar System",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-mathematics-finding-a-percentage",
    "keys": [
      "finding a percentage",
      "mathematics"
    ],
    "className": "8",
    "subject": "Mathematics",
    "chapter": "Percentages",
    "page": "Starter",
    "topic": "Finding a Percentage",
    "label": "Class 8 / Mathematics / Finding a Percentage",
    "en": "A percentage shows a part out of one hundred. To find a percentage of a number, multiply the number by the percentage and divide by one hundred.",
    "ur": "فیصد سو میں سے ایک حصہ ظاہر کرتا ہے۔ کسی عدد کا فیصد معلوم کرنے کے لیے عدد کو فیصد سے ضرب دیں اور سو پر تقسیم کریں۔",
    "pa": "فیصد سو وچوں اک حصہ ظاہر کردا اے۔ کسے عدد دا فیصد معلوم کرن لئی عدد نوں فیصد نال ضرب دیو تے سو تے تقسیم کرو۔",
    "example": {
      "en": "Example: Ten percent of 200 is 20.",
      "pa": "مثال: 200 دا دس فیصد 20 اے۔",
      "ur": "مثال: 200 کا دس فیصد 20 ہے۔"
    },
    "check": {
      "en": "What is twenty-five percent of 80?",
      "pa": "80 دا پچھی فیصد کنا اے؟",
      "ur": "80 کا پچیس فیصد کتنا ہے؟"
    },
    "answerKeys": [
      "finding a percentage"
    ],
    "weakNext": {
      "en": "Revise Finding a Percentage with the example, then try again.",
      "ur": "مثال کے ساتھ Finding a Percentage دوبارہ پڑھیں۔",
      "pa": "مثال نال Finding a Percentage دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Finding a Percentage educational diagram",
      "description": "Age-appropriate educational visual for Finding a Percentage",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-8-tarbiyat-managing-your-time",
    "keys": [
      "managing your time",
      "tarbiyat"
    ],
    "className": "8",
    "subject": "Tarbiyat",
    "chapter": "Responsibility",
    "page": "Starter",
    "topic": "Managing Your Time",
    "label": "Class 8 / Tarbiyat / Managing Your Time",
    "en": "Managing time means planning study, rest, and play instead of leaving everything to the last moment. A small daily plan helps you finish work calmly and on time.",
    "ur": "وقت کا انتظام کرنے کا مطلب پڑھائی، آرام اور کھیل کی منصوبہ بندی کرنا ہے، بجائے اس کے کہ سب کچھ آخری لمحے پر چھوڑ دیا جائے۔ چھوٹا روزانہ منصوبہ کام کو سکون سے اور وقت پر مکمل کرنے میں مدد دیتا ہے۔",
    "pa": "ویلہ سنبھالن دا مطلب پڑھائی، آرام تے کھیڈ دی منصوبہ بندی کرنا اے، ایس دی بجائے کہ سب کجھ آخری پل تے چھڈ دتا جاوے۔ نکا روز دا منصوبہ کم نوں سکون نال تے ویلے تے مکمل کرن وچ مدد دیندا اے۔",
    "example": {
      "en": "Example: Write homework tasks in a diary each morning.",
      "pa": "مثال: ہر سویرے گھر دا کم ڈائری وچ لکھو۔",
      "ur": "مثال: ہر صبح گھر کے کام ڈائری میں لکھیں۔"
    },
    "check": {
      "en": "How does a daily plan help you?",
      "pa": "روز دا منصوبہ تہاڈی کیویں مدد کردا اے؟",
      "ur": "روزانہ کا منصوبہ آپ کی کیسے مدد کرتا ہے؟"
    },
    "answerKeys": [
      "managing your time"
    ],
    "weakNext": {
      "en": "Revise Managing Your Time with the example, then try again.",
      "ur": "مثال کے ساتھ Managing Your Time دوبارہ پڑھیں۔",
      "pa": "مثال نال Managing Your Time دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Managing Your Time educational diagram",
      "description": "Age-appropriate educational visual for Managing Your Time",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-english-the-topic-sentence",
    "keys": [
      "the topic sentence",
      "english"
    ],
    "className": "9",
    "subject": "English",
    "chapter": "Writing Skills",
    "page": "Starter",
    "topic": "The Topic Sentence",
    "label": "Class 9 / English / The Topic Sentence",
    "en": "A topic sentence states the main idea of a paragraph in one clear sentence. The sentences after it give details, reasons, or examples that support that idea.",
    "ur": "موضوعی جملہ ایک واضح جملے میں پیراگراف کا اصل خیال بیان کرتا ہے۔ اس کے بعد کے جملے اس خیال کی حمایت کے لیے تفصیلات، وجوہات یا مثالیں دیتے ہیں۔",
    "pa": "موضوعی جملہ اک صاف جملے وچ پیراگراف دا اصل خیال دسدا اے۔ اوہدے بعد دے جملے ایس خیال دی حمایت لئی تفصیلاں، وجہاں یا مثالاں دیندے نیں۔",
    "example": {
      "en": "Example: 'Trees clean our air' can begin a paragraph about trees.",
      "pa": "مثال: 'رکھ ساڈی ہوا صاف کردے نیں' رکھاں بارے پیراگراف دا آغاز ہو سکدا اے۔",
      "ur": "مثال: 'درخت ہماری ہوا صاف کرتے ہیں' درختوں کے بارے میں پیراگراف کا آغاز ہو سکتا ہے۔"
    },
    "check": {
      "en": "What does a topic sentence state?",
      "pa": "موضوعی جملہ کیہ دسدا اے؟",
      "ur": "موضوعی جملہ کیا بیان کرتا ہے؟"
    },
    "answerKeys": [
      "the topic sentence"
    ],
    "weakNext": {
      "en": "Revise The Topic Sentence with the example, then try again.",
      "ur": "مثال کے ساتھ The Topic Sentence دوبارہ پڑھیں۔",
      "pa": "مثال نال The Topic Sentence دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "The Topic Sentence educational diagram",
      "description": "Age-appropriate educational visual for The Topic Sentence",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-islamiyat-rights-of-neighbours",
    "keys": [
      "rights of neighbours",
      "islamiyat"
    ],
    "className": "9",
    "subject": "Islamiyat",
    "chapter": "Social Values",
    "page": "Starter",
    "topic": "Rights of Neighbours",
    "label": "Class 9 / Islamiyat / Rights of Neighbours",
    "en": "Islam teaches kindness and respect toward neighbours, regardless of differences. Helping them in need and avoiding harm to them strengthens the whole community.",
    "ur": "اسلام اختلافات کے باوجود پڑوسیوں کے ساتھ مہربانی اور احترام کی تعلیم دیتا ہے۔ ضرورت میں ان کی مدد کرنا اور انہیں نقصان پہنچانے سے بچنا پورے معاشرے کو مضبوط کرتا ہے۔",
    "pa": "اسلام اختلافاں دے باوجود گوانڈھیاں نال مہربانی تے احترام دی تعلیم دیندا اے۔ لوڑ وچ اوہناں دی مدد کرنا تے اوہناں نوں نقصان اپڑان توں بچنا پورے معاشرے نوں مضبوط کردا اے۔",
    "example": {
      "en": "Example: Share food with a neighbour who is unwell.",
      "pa": "مثال: بیمار گوانڈھی نال کھانا ونڈو۔",
      "ur": "مثال: بیمار پڑوسی کے ساتھ کھانا بانٹیں۔"
    },
    "check": {
      "en": "How should we treat our neighbours?",
      "pa": "سانوں اپنے گوانڈھیاں نال کیہو جیہا سلوک کرنا چاہیدا اے؟",
      "ur": "ہمیں اپنے پڑوسیوں کے ساتھ کیسا سلوک کرنا چاہیے؟"
    },
    "answerKeys": [
      "rights of neighbours"
    ],
    "weakNext": {
      "en": "Revise Rights of Neighbours with the example, then try again.",
      "ur": "مثال کے ساتھ Rights of Neighbours دوبارہ پڑھیں۔",
      "pa": "مثال نال Rights of Neighbours دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Rights of Neighbours educational diagram",
      "description": "Age-appropriate educational visual for Rights of Neighbours",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-urdu-",
    "keys": [
      "تشبیہ کا استعمال",
      "urdu"
    ],
    "className": "9",
    "subject": "Urdu",
    "chapter": "ادب و قواعد",
    "page": "Starter",
    "topic": "تشبیہ کا استعمال",
    "label": "Class 9 / Urdu / تشبیہ کا استعمال",
    "en": "A simile compares two things using words such as 'like' or 'as'. In Urdu writing, a good simile makes a description clearer and more beautiful without changing its meaning.",
    "ur": "تشبیہ دو چیزوں کا موازنہ 'جیسا' یا 'کی طرح' جیسے الفاظ سے کرتی ہے۔ اردو تحریر میں اچھی تشبیہ معنی بدلے بغیر بیان کو واضح اور خوبصورت بناتی ہے۔",
    "pa": "تشبیہ دو چیزاں دا موازنہ 'جیہا' یا 'دی طرح' ورگے لفظاں نال کردی اے۔ اردو لکھت وچ چنگی تشبیہ معنی بدلے بغیر بیان نوں صاف تے سوہنا بناندی اے۔",
    "example": {
      "en": "Example: 'Her smile was like morning light' is a simile.",
      "pa": "مثال: 'اوہدی مسکراہٹ سویر دی روشنی دی طرح سی' اک تشبیہ اے۔",
      "ur": "مثال: 'اس کی مسکراہٹ صبح کی روشنی کی طرح تھی' ایک تشبیہ ہے۔"
    },
    "check": {
      "en": "Which words often show a simile?",
      "pa": "کیہڑے لفظ اکثر تشبیہ ظاہر کردے نیں؟",
      "ur": "کون سے الفاظ اکثر تشبیہ ظاہر کرتے ہیں؟"
    },
    "answerKeys": [
      "تشبیہ کا استعمال"
    ],
    "weakNext": {
      "en": "Revise تشبیہ کا استعمال with the example, then try again.",
      "ur": "مثال کے ساتھ تشبیہ کا استعمال دوبارہ پڑھیں۔",
      "pa": "مثال نال تشبیہ کا استعمال دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "تشبیہ کا استعمال educational diagram",
      "description": "Age-appropriate educational visual for تشبیہ کا استعمال",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-computer-science-and-entrepreneurship-from-problem-to-product",
    "keys": [
      "from problem to product",
      "computer science and entrepreneurship"
    ],
    "className": "9",
    "subject": "Computer Science and Entrepreneurship",
    "chapter": "Building Solutions",
    "page": "Starter",
    "topic": "From Problem to Product",
    "label": "Class 9 / Computer Science and Entrepreneurship / From Problem to Product",
    "en": "An entrepreneur first finds a real problem that people face. Then a simple product or service is designed, tested with users, and improved from their feedback.",
    "ur": "کاروباری شخص پہلے وہ اصل مسئلہ تلاش کرتا ہے جس کا لوگ سامنا کرتے ہیں۔ پھر ایک سادہ مصنوعہ یا خدمت تیار کی جاتی ہے، صارفین کے ساتھ آزمائی جاتی ہے اور ان کی رائے سے بہتر بنائی جاتی ہے۔",
    "pa": "کاروباری بندہ پہلاں اوہ اصل مسئلہ لبھدا اے جیہدا لوک سامنا کردے نیں۔ فیر اک سادہ چیز یا خدمت تیار کیتی جاندی اے، ورتن والیاں نال آزمائی جاندی اے تے اوہناں دی رائے نال بہتر بنائی جاندی اے۔",
    "example": {
      "en": "Example: A reminder app can help students submit homework on time.",
      "pa": "مثال: یاد دہانی والی ایپ طالب علماں نوں ویلے تے گھر دا کم جمع کران وچ مدد دے سکدی اے۔",
      "ur": "مثال: یاد دہانی والی ایپ طلبہ کو وقت پر گھر کا کام جمع کرانے میں مدد دے سکتی ہے۔"
    },
    "check": {
      "en": "What should an entrepreneur find first?",
      "pa": "کاروباری بندے نوں سب توں پہلاں کیہ لبھنا چاہیدا اے؟",
      "ur": "کاروباری شخص کو سب سے پہلے کیا تلاش کرنا چاہیے؟"
    },
    "answerKeys": [
      "from problem to product"
    ],
    "weakNext": {
      "en": "Revise From Problem to Product with the example, then try again.",
      "ur": "مثال کے ساتھ From Problem to Product دوبارہ پڑھیں۔",
      "pa": "مثال نال From Problem to Product دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "From Problem to Product educational diagram",
      "description": "Age-appropriate educational visual for From Problem to Product",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-agriculture-sciences-tech-keeping-soil-healthy",
    "keys": [
      "keeping soil healthy",
      "agriculture sciences (tech)"
    ],
    "className": "9",
    "subject": "Agriculture Sciences (Tech)",
    "chapter": "Soil and Crops",
    "page": "Starter",
    "topic": "Keeping Soil Healthy",
    "label": "Class 9 / Agriculture Sciences (Tech) / Keeping Soil Healthy",
    "en": "Healthy soil contains air, water, minerals, and living organisms that help plants grow. Adding compost and avoiding excess chemicals can protect soil for future crops.",
    "ur": "صحت مند مٹی میں ہوا، پانی، معدنیات اور جاندار ہوتے ہیں جو پودوں کی نشوونما میں مدد دیتے ہیں۔ کھاد شامل کرنا اور زیادہ کیمیکلز سے بچنا مستقبل کی فصلوں کے لیے مٹی کی حفاظت کر سکتا ہے۔",
    "pa": "صحت مند مٹی وچ ہوا، پانی، معدنیات تے جاندار ہوندے نیں جیہڑے بوٹیاں دی ودھوتری وچ مدد دیندے نیں۔ کھاد شامل کرنا تے بوہتے کیمیکلاں توں بچنا آون والیاں فصلاں لئی مٹی دی حفاظت کر سکدا اے۔",
    "example": {
      "en": "Example: Kitchen vegetable waste can be turned into compost.",
      "pa": "مثال: رسوئی دیاں سبزیاں دے کچرے نوں کھاد وچ بدلیا جا سکدا اے۔",
      "ur": "مثال: باورچی خانے کی سبزیوں کے فضلے کو کھاد میں بدلا جا سکتا ہے۔"
    },
    "check": {
      "en": "What does healthy soil contain?",
      "pa": "صحت مند مٹی وچ کیہ ہوندا اے؟",
      "ur": "صحت مند مٹی میں کیا ہوتا ہے؟"
    },
    "answerKeys": [
      "keeping soil healthy"
    ],
    "weakNext": {
      "en": "Revise Keeping Soil Healthy with the example, then try again.",
      "ur": "مثال کے ساتھ Keeping Soil Healthy دوبارہ پڑھیں۔",
      "pa": "مثال نال Keeping Soil Healthy دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Keeping Soil Healthy educational diagram",
      "description": "Age-appropriate educational visual for Keeping Soil Healthy",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-biology-tech-photosynthesis-and-lab-safety",
    "keys": [
      "photosynthesis and lab safety",
      "biology (tech)"
    ],
    "className": "9",
    "subject": "Biology (Tech)",
    "chapter": "Plant Processes",
    "page": "Starter",
    "topic": "Photosynthesis and Lab Safety",
    "label": "Class 9 / Biology (Tech) / Photosynthesis and Lab Safety",
    "en": "Photosynthesis is the process by which green plants use sunlight, water, and carbon dioxide to make food. In practical work, handle glassware carefully and follow the teacher's safety instructions.",
    "ur": "ضیائی تالیف وہ عمل ہے جس سے سبز پودے سورج کی روشنی، پانی اور کاربن ڈائی آکسائیڈ استعمال کر کے خوراک بناتے ہیں۔ عملی کام میں شیشے کے برتن احتیاط سے استعمال کریں اور استاد کی حفاظتی ہدایات پر عمل کریں۔",
    "pa": "ضیائی تالیف اوہ عمل اے جیہدے نال ہرے بوٹے سورج دی روشنی، پانی تے کاربن ڈائی آکسائیڈ ورت کے خوراک بناندے نیں۔ عملی کم وچ شیشے دے بھانڈے احتیاط نال ورتو تے استاد دیاں حفاظتی ہدایتاں تے عمل کرو۔",
    "example": {
      "en": "Example: A leaf kept in sunlight produces starch during photosynthesis.",
      "pa": "مثال: سورج دی روشنی وچ رکھیا ہویا پتہ ضیائی تالیف دے دوران نشاستہ بناندا اے۔",
      "ur": "مثال: سورج کی روشنی میں رکھا ہوا پتہ ضیائی تالیف کے دوران نشاستہ بناتا ہے۔"
    },
    "check": {
      "en": "What three things do plants use for photosynthesis?",
      "pa": "بوٹے ضیائی تالیف لئی کیہڑیاں تن چیزاں ورتدے نیں؟",
      "ur": "پودے ضیائی تالیف کے لیے کون سی تین چیزیں استعمال کرتے ہیں؟"
    },
    "answerKeys": [
      "photosynthesis and lab safety"
    ],
    "weakNext": {
      "en": "Revise Photosynthesis and Lab Safety with the example, then try again.",
      "ur": "مثال کے ساتھ Photosynthesis and Lab Safety دوبارہ پڑھیں۔",
      "pa": "مثال نال Photosynthesis and Lab Safety دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Photosynthesis and Lab Safety educational diagram",
      "description": "Age-appropriate educational visual for Photosynthesis and Lab Safety",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-chemistry-tech-indicators-and-safe-handling",
    "keys": [
      "indicators and safe handling",
      "chemistry (tech)"
    ],
    "className": "9",
    "subject": "Chemistry (Tech)",
    "chapter": "Acids and Bases",
    "page": "Starter",
    "topic": "Indicators and Safe Handling",
    "label": "Class 9 / Chemistry (Tech) / Indicators and Safe Handling",
    "en": "Indicators change colour to show whether a solution is acidic, alkaline, or neutral. Never taste laboratory chemicals, and always wear the safety equipment your teacher provides.",
    "ur": "اشارے رنگ بدل کر ظاہر کرتے ہیں کہ محلول تیزابی، اساسى یا غیر جانبدار ہے۔ لیبارٹری کے کیمیکلز کبھی نہ چکھیں اور ہمیشہ وہ حفاظتی سامان پہنیں جو استاد فراہم کرے۔",
    "pa": "اشارے رنگ بدل کے ظاہر کردے نیں کہ محلول تیزابی، اساسى یا غیر جانبدار اے۔ لیبارٹری دے کیمیکل کدی نہ چکھو تے ہمیشہ اوہ حفاظتی سامان پاؤ جیہڑا استاد دیوے۔",
    "example": {
      "en": "Example: Litmus paper can be used as a simple indicator.",
      "pa": "مثال: لٹمس کاغذ نوں سادہ اشارے دے طور تے ورتیا جا سکدا اے۔",
      "ur": "مثال: لٹمس کاغذ کو سادہ اشارے کے طور پر استعمال کیا جا سکتا ہے۔"
    },
    "check": {
      "en": "Why must laboratory chemicals never be tasted?",
      "pa": "لیبارٹری دے کیمیکل کدی کیوں نہیں چکھنے چاہیدے؟",
      "ur": "لیبارٹری کے کیمیکلز کبھی کیوں نہیں چکھنے چاہئیں؟"
    },
    "answerKeys": [
      "indicators and safe handling"
    ],
    "weakNext": {
      "en": "Revise Indicators and Safe Handling with the example, then try again.",
      "ur": "مثال کے ساتھ Indicators and Safe Handling دوبارہ پڑھیں۔",
      "pa": "مثال نال Indicators and Safe Handling دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Indicators and Safe Handling educational diagram",
      "description": "Age-appropriate educational visual for Indicators and Safe Handling",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-communication-skills-tech-writing-a-clear-work-email",
    "keys": [
      "writing a clear work email",
      "communication skills (tech)"
    ],
    "className": "9",
    "subject": "Communication Skills (Tech)",
    "chapter": "Workplace Communication",
    "page": "Starter",
    "topic": "Writing a Clear Work Email",
    "label": "Class 9 / Communication Skills (Tech) / Writing a Clear Work Email",
    "en": "A clear work email has a short subject line, a polite greeting, and one main request. End by thanking the reader and checking names, dates, and attachments before sending.",
    "ur": "واضح دفتری ای میل میں مختصر موضوع، شائستہ سلام اور ایک اصل درخواست ہوتی ہے۔ آخر میں قاری کا شکریہ ادا کریں اور بھیجنے سے پہلے نام، تاریخیں اور منسلکات جانچیں۔",
    "pa": "صاف دفتری ای میل وچ نکا موضوع، شائستہ سلام تے اک اصل درخواست ہوندی اے۔ آخر وچ پڑھن والے دا شکریہ ادا کرو تے بھیجن توں پہلاں ناں، تاریخاں تے منسلکات جانچو۔",
    "example": {
      "en": "Example: Use the subject 'Request for Meeting on Monday'.",
      "pa": "مثال: موضوع دے طور تے 'سوموار نوں ملاقات دی درخواست' ورتو۔",
      "ur": "مثال: موضوع کے طور پر 'پیر کو ملاقات کی درخواست' استعمال کریں۔"
    },
    "check": {
      "en": "What should you check before sending a work email?",
      "pa": "دفتری ای میل بھیجن توں پہلاں تہانوں کیہ جانچنا چاہیدا اے؟",
      "ur": "دفتری ای میل بھیجنے سے پہلے آپ کو کیا جانچنا چاہیے؟"
    },
    "answerKeys": [
      "writing a clear work email"
    ],
    "weakNext": {
      "en": "Revise Writing a Clear Work Email with the example, then try again.",
      "ur": "مثال کے ساتھ Writing a Clear Work Email دوبارہ پڑھیں۔",
      "pa": "مثال نال Writing a Clear Work Email دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Writing a Clear Work Email educational diagram",
      "description": "Age-appropriate educational visual for Writing a Clear Work Email",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-computer-science-and-entrepreneurship-tech-testing-a-simple-prototype",
    "keys": [
      "testing a simple prototype",
      "computer science and entrepreneurship (tech)"
    ],
    "className": "9",
    "subject": "Computer Science and Entrepreneurship (Tech)",
    "chapter": "Digital Products",
    "page": "Starter",
    "topic": "Testing a Simple Prototype",
    "label": "Class 9 / Computer Science and Entrepreneurship (Tech) / Testing a Simple Prototype",
    "en": "A prototype is an early model used to test whether an idea works. Ask a few users to try it, note where they get stuck, and fix those problems before building the full product.",
    "ur": "نمونہ ابتدائی ماڈل ہوتا ہے جو یہ آزمانے کے لیے استعمال ہوتا ہے کہ خیال کام کرتا ہے یا نہیں۔ چند صارفین سے اسے آزمانے کو کہیں، نوٹ کریں کہ وہ کہاں اٹکتے ہیں اور مکمل مصنوعہ بنانے سے پہلے وہ مسائل حل کریں۔",
    "pa": "نمونہ شروع دا ماڈل ہوندا اے جیہڑا ایہ آزمان لئی ورتیا جاندا اے کہ خیال کم کردا اے یا نہیں۔ کجھ ورتن والیاں نوں اوہنوں آزمان نوں کہو، نوٹ کرو کہ اوہ کتھے اٹکدے نیں تے مکمل چیز بنان توں پہلاں اوہ مسئلے حل کرو۔",
    "example": {
      "en": "Example: Test a paper sketch of an app screen with classmates.",
      "pa": "مثال: ہم جماعتاں نال ایپ دی اسکرین دا کاغذی خاکہ آزماؤ۔",
      "ur": "مثال: ہم جماعتوں کے ساتھ ایپ کی اسکرین کا کاغذی خاکہ آزمائیں۔"
    },
    "check": {
      "en": "Why is a prototype tested with users?",
      "pa": "نمونے نوں ورتن والیاں نال کیوں آزمایا جاندا اے؟",
      "ur": "نمونے کو صارفین کے ساتھ کیوں آزمایا جاتا ہے؟"
    },
    "answerKeys": [
      "testing a simple prototype"
    ],
    "weakNext": {
      "en": "Revise Testing a Simple Prototype with the example, then try again.",
      "ur": "مثال کے ساتھ Testing a Simple Prototype دوبارہ پڑھیں۔",
      "pa": "مثال نال Testing a Simple Prototype دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Testing a Simple Prototype educational diagram",
      "description": "Age-appropriate educational visual for Testing a Simple Prototype",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-fashion-designing-tech-measuring-for-a-garment",
    "keys": [
      "measuring for a garment",
      "fashion designing (tech)"
    ],
    "className": "9",
    "subject": "Fashion Designing (Tech)",
    "chapter": "Pattern Basics",
    "page": "Starter",
    "topic": "Measuring for a Garment",
    "label": "Class 9 / Fashion Designing (Tech) / Measuring for a Garment",
    "en": "Accurate body measurements are the first step in making a well-fitting garment. Use a flexible tape, record each measurement clearly, and add a small allowance for comfortable movement.",
    "ur": "درست جسمانی پیمائش اچھے فٹ والے لباس بنانے کا پہلا قدم ہے۔ لچکدار فیتہ استعمال کریں، ہر پیمائش واضح طور پر لکھیں اور آرام دہ حرکت کے لیے تھوڑی گنجائش شامل کریں۔",
    "pa": "ٹھیک جسمانی پیمائش چنگے فٹ والے کپڑے بنان دا پہلا قدم اے۔ لچکدار فیتہ ورتو، ہر پیمائش صاف طور تے لکھو تے آرام دہ حرکت لئی تھوڑی گنجائش شامل کرو۔",
    "example": {
      "en": "Example: Measure around the chest while the person breathes normally.",
      "pa": "مثال: جد بندہ عام طور تے ساہ لے رہیا ہووے تاں چھاتی دے آلے دوالے پیمائش کرو۔",
      "ur": "مثال: جب شخص عام طور پر سانس لے رہا ہو تو سینے کے گرد پیمائش کریں۔"
    },
    "check": {
      "en": "Why is a small allowance added to measurements?",
      "pa": "پیمائش وچ تھوڑی گنجائش کیوں شامل کیتی جاندی اے؟",
      "ur": "پیمائش میں تھوڑی گنجائش کیوں شامل کی جاتی ہے؟"
    },
    "answerKeys": [
      "measuring for a garment"
    ],
    "weakNext": {
      "en": "Revise Measuring for a Garment with the example, then try again.",
      "ur": "مثال کے ساتھ Measuring for a Garment دوبارہ پڑھیں۔",
      "pa": "مثال نال Measuring for a Garment دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Measuring for a Garment educational diagram",
      "description": "Age-appropriate educational visual for Measuring for a Garment",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-general-science-tech-saving-energy-at-home",
    "keys": [
      "saving energy at home",
      "general science (tech)"
    ],
    "className": "9",
    "subject": "General Science (Tech)",
    "chapter": "Energy in Daily Life",
    "page": "Starter",
    "topic": "Saving Energy at Home",
    "label": "Class 9 / General Science (Tech) / Saving Energy at Home",
    "en": "Switching off unused lights and fans saves electricity and reduces waste. Using daylight for reading and repairing leaking taps also helps conserve natural resources.",
    "ur": "غیر استعمال شدہ بتیاں اور پنکھے بند کرنا بجلی بچاتا ہے اور ضیاع کم کرتا ہے۔ پڑھنے کے لیے دن کی روشنی استعمال کرنا اور ٹپکتے نلکے مرمت کرنا بھی قدرتی وسائل بچانے میں مدد دیتا ہے۔",
    "pa": "نہ ورتیاں بتیاں تے پکھے بند کرنا بجلی بچاندا اے تے ضیاع گھٹ کردا اے۔ پڑھن لئی دن دی روشنی ورتنا تے ٹپکدے نلکے مرمت کرنا وی قدرتی وسائل بچان وچ مدد دیندا اے۔",
    "example": {
      "en": "Example: Turn off the fan when leaving an empty room.",
      "pa": "مثال: خالی کمرے وچوں نکلدے ویلے پکھا بند کر دیو۔",
      "ur": "مثال: خالی کمرے سے نکلتے وقت پنکھا بند کر دیں۔"
    },
    "check": {
      "en": "What are two ways to save energy at home?",
      "ur": "گھر میں توانائی بچانے کے دو طریقے کیا ہیں؟",
      "pa": "گھر وچ توانائی بچان دے دو طریقے کیہ نیں؟"
    },
    "answerKeys": [
      "saving energy at home"
    ],
    "weakNext": {
      "en": "Revise Saving Energy at Home with the example, then try again.",
      "ur": "مثال کے ساتھ Saving Energy at Home دوبارہ پڑھیں۔",
      "pa": "مثال نال Saving Energy at Home دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Saving Energy at Home educational diagram",
      "description": "Age-appropriate educational visual for Saving Energy at Home",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-health-sciences-tech-handwashing-for-health",
    "keys": [
      "handwashing for health",
      "health sciences (tech)"
    ],
    "className": "9",
    "subject": "Health Sciences (Tech)",
    "chapter": "Personal Hygiene",
    "page": "Starter",
    "topic": "Handwashing for Health",
    "label": "Class 9 / Health Sciences (Tech) / Handwashing for Health",
    "en": "Washing hands with soap before eating and after using the toilet removes germs from the skin. Clean hands help protect you and others from common infections.",
    "ur": "کھانے سے پہلے اور بیت الخلا استعمال کرنے کے بعد صابن سے ہاتھ دھونا جلد سے جراثیم دور کرتا ہے۔ صاف ہاتھ آپ کو اور دوسروں کو عام انفیکشن سے بچانے میں مدد دیتے ہیں۔",
    "pa": "کھان توں پہلاں تے بیت الخلا ورتن توں بعد صابن نال ہتھ دھونا چمڑی توں جراثیم دور کردا اے۔ صاف ہتھ تہانوں تے دوجیاں نوں عام انفیکشن توں بچان وچ مدد دیندے نیں۔",
    "example": {
      "en": "Example: Scrub palms, backs of hands, and between fingers with soap.",
      "pa": "مثال: ہتھیلیاں، ہتھاں دی پشت تے انگلاں دے وچکار صابن نال رگڑو۔",
      "ur": "مثال: ہتھیلیاں، ہاتھوں کی پشت اور انگلیوں کے درمیان صابن سے رگڑیں۔"
    },
    "check": {
      "en": "When should hands be washed with soap?",
      "pa": "ہتھ صابن نال کدوں دھونے چاہیدے نیں؟",
      "ur": "ہاتھ صابن سے کب دھونے چاہئیں؟"
    },
    "answerKeys": [
      "handwashing for health"
    ],
    "weakNext": {
      "en": "Revise Handwashing for Health with the example, then try again.",
      "ur": "مثال کے ساتھ Handwashing for Health دوبارہ پڑھیں۔",
      "pa": "مثال نال Handwashing for Health دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Handwashing for Health educational diagram",
      "description": "Age-appropriate educational visual for Handwashing for Health",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-information-and-communication-technologies-tech-how-devices-connect",
    "keys": [
      "how devices connect",
      "information and communication technologies (tech)"
    ],
    "className": "9",
    "subject": "Information and Communication Technologies (Tech)",
    "chapter": "Networks",
    "page": "Starter",
    "topic": "How Devices Connect",
    "label": "Class 9 / Information and Communication Technologies (Tech) / How Devices Connect",
    "en": "A network connects devices so they can share information and services. A home router links phones and computers to each other and to the internet.",
    "ur": "نیٹ ورک آلات کو جوڑتا ہے تاکہ وہ معلومات اور خدمات بانٹ سکیں۔ گھر کا راؤٹر فون اور کمپیوٹر کو ایک دوسرے سے اور انٹرنیٹ سے جوڑتا ہے۔",
    "pa": "نیٹ ورک آلے جوڑدا اے تاں جو اوہ معلومات تے خدمتاں ونڈ سکن۔ گھر دا راؤٹر فون تے کمپیوٹر نوں اک دوجے نال تے انٹرنیٹ نال جوڑدا اے۔",
    "example": {
      "en": "Example: A school computer lab uses a network to share a printer.",
      "pa": "مثال: اسکول دی کمپیوٹر لیب پرنٹر ونڈن لئی نیٹ ورک ورتدی اے۔",
      "ur": "مثال: اسکول کی کمپیوٹر لیب پرنٹر بانٹنے کے لیے نیٹ ورک استعمال کرتی ہے۔"
    },
    "check": {
      "en": "What does a home router connect?",
      "pa": "گھر دا راؤٹر کیہ جوڑدا اے؟",
      "ur": "گھر کا راؤٹر کیا جوڑتا ہے؟"
    },
    "answerKeys": [
      "how devices connect"
    ],
    "weakNext": {
      "en": "Revise How Devices Connect with the example, then try again.",
      "ur": "مثال کے ساتھ How Devices Connect دوبارہ پڑھیں۔",
      "pa": "مثال نال How Devices Connect دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "How Devices Connect educational diagram",
      "description": "Age-appropriate educational visual for How Devices Connect",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-9-physics-tech-speed-distance-and-time",
    "keys": [
      "speed, distance and time",
      "physics (tech)"
    ],
    "className": "9",
    "subject": "Physics (Tech)",
    "chapter": "Motion",
    "page": "Starter",
    "topic": "Speed, Distance and Time",
    "label": "Class 9 / Physics (Tech) / Speed, Distance and Time",
    "en": "Speed tells how fast an object moves and is found by dividing distance by time. If distance is in metres and time is in seconds, speed is measured in metres per second.",
    "ur": "رفتار بتاتی ہے کہ کوئی چیز کتنی تیزی سے حرکت کرتی ہے اور یہ فاصلے کو وقت پر تقسیم کر کے معلوم کی جاتی ہے۔ اگر فاصلہ میٹر میں اور وقت سیکنڈ میں ہو تو رفتار میٹر فی سیکنڈ میں ناپی جاتی ہے۔",
    "pa": "رفتار دسدی اے کہ کوئی چیز کنی تیزی نال حرکت کردی اے تے ایہ فاصلے نوں ویلے تے تقسیم کر کے معلوم کیتی جاندی اے۔ جے فاصلہ میٹر وچ تے ویلہ سیکنڈ وچ ہووے تاں رفتار میٹر فی سیکنڈ وچ ناپی جاندی اے۔",
    "example": {
      "en": "Example: Travelling 100 metres in 20 seconds gives a speed of 5 metres per second.",
      "pa": "مثال: 20 سیکنڈ وچ 100 میٹر سفر کرن نال رفتار 5 میٹر فی سیکنڈ ہوندی اے۔",
      "ur": "مثال: 20 سیکنڈ میں 100 میٹر سفر کرنے سے رفتار 5 میٹر فی سیکنڈ ہوتی ہے۔"
    },
    "check": {
      "en": "How is speed calculated from distance and time?",
      "pa": "فاصلے تے ویلے توں رفتار کیویں معلوم کیتی جاندی اے؟",
      "ur": "فاصلے اور وقت سے رفتار کیسے معلوم کی جاتی ہے؟"
    },
    "answerKeys": [
      "speed, distance and time"
    ],
    "weakNext": {
      "en": "Revise Speed, Distance and Time with the example, then try again.",
      "ur": "مثال کے ساتھ Speed, Distance and Time دوبارہ پڑھیں۔",
      "pa": "مثال نال Speed, Distance and Time دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Speed, Distance and Time educational diagram",
      "description": "Age-appropriate educational visual for Speed, Distance and Time",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-english-writing-a-clear-paragraph-with-a-topic-sentence",
    "keys": [
      "writing a clear paragraph with a topic sentence",
      "english"
    ],
    "className": "10",
    "subject": "English",
    "chapter": "Writing Skills",
    "page": "Starter",
    "topic": "Writing a Clear Paragraph with a Topic Sentence",
    "label": "Class 10 / English / Writing a Clear Paragraph with a Topic Sentence",
    "en": "A good paragraph begins with a topic sentence that states the main idea in one clear line. The sentences after it give reasons, details, or examples that support that idea, and the final sentence can restate the point briefly. Keeping one main idea in each paragraph makes your writing easy to follow.",
    "ur": "اچھا پیراگراف موضوعی جملے سے شروع ہوتا ہے جو مرکزی خیال کو ایک واضح سطر میں بیان کرتا ہے۔ اس کے بعد کے جملے اس خیال کی حمایت میں وجوہات، تفصیلات یا مثالیں دیتے ہیں اور آخری جملہ بات کو مختصر طور پر دہرا سکتا ہے۔ ہر پیراگراف میں ایک مرکزی خیال رکھنے سے تحریر سمجھنا آسان ہو جاتی ہے۔",
    "pa": "چنگا پیراگراف موضوع والے جملے نال شروع ہوندا اے جیہڑا مرکزی خیال نوں اک صاف سطر وچ دسدا اے۔ اوس توں بعد والے جملے اوس خیال دی حمایت وچ وجہاں، تفصیلاں یا مثالاں دیندے نیں تے آخری جملہ گل نوں مختصر کر کے دہرا سکدا اے۔ ہر پیراگراف وچ اک مرکزی خیال رکھن نال لکھت سمجھنی سوکھی ہو جاندی اے۔",
    "example": {
      "en": "Example: School gardens teach patience is a topic sentence, and sentences about watering seeds and waiting for sprouts support it.",
      "pa": "مثال: اسکول دے باغ صبر سکھاندے نیں اک موضوع والا جملہ اے تے بیجاں نوں پانی دین تے کونپلاں دی اڈیک والے جملے اوس دی حمایت کردے نیں۔",
      "ur": "مثال: اسکول کے باغات صبر سکھاتے ہیں ایک موضوعی جملہ ہے اور بیجوں کو پانی دینے اور کونپلوں کے انتظار کے جملے اس کی حمایت کرتے ہیں۔"
    },
    "check": {
      "en": "What does a topic sentence tell the reader?",
      "pa": "موضوع والا جملہ پڑھن والے نوں کی دسدا اے؟",
      "ur": "موضوعی جملہ قاری کو کیا بتاتا ہے؟"
    },
    "answerKeys": [
      "writing a clear paragraph with a topic sentence"
    ],
    "weakNext": {
      "en": "Revise Writing a Clear Paragraph with a Topic Sentence with the example, then try again.",
      "ur": "مثال کے ساتھ Writing a Clear Paragraph with a Topic Sentence دوبارہ پڑھیں۔",
      "pa": "مثال نال Writing a Clear Paragraph with a Topic Sentence دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Writing a Clear Paragraph with a Topic Sentence educational diagram",
      "description": "Age-appropriate educational visual for Writing a Clear Paragraph with a Topic Sentence",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-pakistan-studies-rights-and-responsibilities-of-citizens",
    "keys": [
      "rights and responsibilities of citizens",
      "pakistan studies"
    ],
    "className": "10",
    "subject": "Pakistan Studies",
    "chapter": "Citizenship and Society",
    "page": "Starter",
    "topic": "Rights and Responsibilities of Citizens",
    "label": "Class 10 / Pakistan Studies / Rights and Responsibilities of Citizens",
    "en": "Citizens have rights such as education, safety, and fair treatment under the law. With these rights come responsibilities, including obeying laws, respecting others, and caring for public property. A strong society grows when people claim their rights peacefully and also fulfil their duties.",
    "ur": "شہریوں کو تعلیم، تحفظ اور قانون کے تحت منصفانہ سلوک جیسے حقوق حاصل ہوتے ہیں۔ ان حقوق کے ساتھ ذمہ داریاں بھی آتی ہیں جن میں قوانین کی پابندی، دوسروں کا احترام اور عوامی املاک کی حفاظت شامل ہے۔ مضبوط معاشرہ اس وقت بنتا ہے جب لوگ پرامن طریقے سے اپنے حقوق مانگیں اور اپنے فرائض بھی پورے کریں۔",
    "pa": "شہریاں نوں تعلیم، تحفظ تے قانون دے تحت انصاف والے سلوک ورگے حق ملدے نیں۔ ایہناں حقاں نال ذمہ داریاں وی آندیاں نیں جیہناں وچ قانوناں دی پابندی، دوجیاں دا احترام تے عوامی جائیداد دی حفاظت شامل اے۔ مضبوط معاشرہ اودوں بندا اے جدوں لوک پرامن طریقے نال اپنے حق منگن تے اپنے فرض وی پورے کرن۔",
    "example": {
      "en": "Example: Using a public library is a right, while returning books on time and keeping them clean is a responsibility.",
      "pa": "مثال: عوامی لائبریری ورتنا حق اے جد کہ کتاباں ویلے سر موڑنا تے صاف رکھنا ذمہ داری اے۔",
      "ur": "مثال: عوامی لائبریری استعمال کرنا حق ہے جبکہ کتابیں وقت پر واپس کرنا اور صاف رکھنا ذمہ داری ہے۔"
    },
    "check": {
      "en": "What is one right and one responsibility of a citizen?",
      "ur": "شہری کا ایک حق اور ایک ذمہ داری کیا ہے؟",
      "pa": "شہری دا اک حق تے اک ذمہ داری کی اے؟"
    },
    "answerKeys": [
      "rights and responsibilities of citizens"
    ],
    "weakNext": {
      "en": "Revise Rights and Responsibilities of Citizens with the example, then try again.",
      "ur": "مثال کے ساتھ Rights and Responsibilities of Citizens دوبارہ پڑھیں۔",
      "pa": "مثال نال Rights and Responsibilities of Citizens دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Rights and Responsibilities of Citizens educational diagram",
      "description": "Age-appropriate educational visual for Rights and Responsibilities of Citizens",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-urdu-writing-a-summary-in-your-own-words",
    "keys": [
      "writing a summary in your own words",
      "urdu"
    ],
    "className": "10",
    "subject": "Urdu",
    "chapter": "نثر",
    "page": "Starter",
    "topic": "Writing a Summary in Your Own Words",
    "label": "Class 10 / Urdu / Writing a Summary in Your Own Words",
    "en": "A summary presents the main points of a passage in fewer words without copying its sentences. First read the passage carefully, note the central idea and key points, then write them in your own simple language. Leave out examples and minor details so the summary stays short and clear.",
    "ur": "خلاصہ کسی عبارت کے مرکزی نکات کو کم الفاظ میں پیش کرتا ہے اور اس کے جملے نقل نہیں کرتا۔ پہلے عبارت کو غور سے پڑھیں، مرکزی خیال اور اہم نکات نوٹ کریں، پھر انہیں اپنی سادہ زبان میں لکھیں۔ مثالیں اور چھوٹی تفصیلات چھوڑ دیں تاکہ خلاصہ مختصر اور واضح رہے۔",
    "pa": "خلاصہ کسے عبارت دے مرکزی نکتے گھٹ لفظاں وچ پیش کردا اے تے اوس دے جملے نقل نہیں کردا۔ پہلاں عبارت نوں غور نال پڑھو، مرکزی خیال تے اہم نکتے نوٹ کرو، فیر اوہناں نوں اپنی سادہ زبان وچ لکھو۔ مثالاں تے نکّیاں تفصیلاں چھڈ دیو تاں جو خلاصہ مختصر تے صاف رہے۔",
    "example": {
      "en": "Example: A long passage about saving water can be summarised as: use water carefully because every drop matters for homes and farms.",
      "pa": "مثال: پانی بچان اُتے لمبی عبارت دا خلاصہ ایویں ہو سکدا اے: پانی احتیاط نال ورتو کیوں جے ہر قطرہ گھراں تے کھیتاں لئی اہم اے۔",
      "ur": "مثال: پانی بچانے پر لمبی عبارت کا خلاصہ یوں ہو سکتا ہے: پانی احتیاط سے استعمال کریں کیونکہ ہر قطرہ گھروں اور کھیتوں کے لیے اہم ہے۔"
    },
    "check": {
      "en": "Why should a summary avoid copying sentences from the passage?",
      "pa": "خلاصے وچ عبارت دے جملے نقل کرن توں کیوں بچنا چاہیدا اے؟",
      "ur": "خلاصے میں عبارت کے جملے نقل کرنے سے کیوں بچنا چاہیے؟"
    },
    "answerKeys": [
      "writing a summary in your own words"
    ],
    "weakNext": {
      "en": "Revise Writing a Summary in Your Own Words with the example, then try again.",
      "ur": "مثال کے ساتھ Writing a Summary in Your Own Words دوبارہ پڑھیں۔",
      "pa": "مثال نال Writing a Summary in Your Own Words دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Writing a Summary in Your Own Words educational diagram",
      "description": "Age-appropriate educational visual for Writing a Summary in Your Own Words",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-biology-how-the-heart-circulates-blood",
    "keys": [
      "how the heart circulates blood",
      "biology"
    ],
    "className": "10",
    "subject": "Biology",
    "chapter": "Human Body Systems",
    "page": "Starter",
    "topic": "How the Heart Circulates Blood",
    "label": "Class 10 / Biology / How the Heart Circulates Blood",
    "en": "The heart is a muscular pump with four chambers that keeps blood moving around the body. The right side sends blood to the lungs to pick up oxygen, and the left side pumps oxygen-rich blood to the body tissues. Valves inside the heart open and close so blood flows in one direction.",
    "ur": "دل چار خانوں والا عضلاتی پمپ ہے جو خون کو جسم میں گردش میں رکھتا ہے۔ دایاں حصہ خون کو آکسیجن لینے کے لیے پھیپھڑوں کی طرف بھیجتا ہے اور بایاں حصہ آکسیجن سے بھرپور خون جسم کے بافتوں تک پمپ کرتا ہے۔ دل کے اندر والوز کھلتے اور بند ہوتے ہیں تاکہ خون ایک ہی سمت میں بہے۔",
    "pa": "دل چار خانیاں والا عضلاتی پمپ اے جیہڑا خون نوں جسم وچ گردش وچ رکھدا اے۔ سجا پاسہ خون نوں آکسیجن لین لئی پھیپھڑیاں ول بھیجدا اے تے کھبا پاسہ آکسیجن نال بھرپور خون جسم دے بافتاں تک پمپ کردا اے۔ دل دے اندر والوز کھلدے تے بند ہوندے نیں تاں جو خون اکو سمت وچ وگے۔",
    "example": {
      "en": "Example: When you run, your heart beats faster so more oxygen-rich blood reaches your leg muscles.",
      "pa": "مثال: جدوں تسی دوڑدے او تے دل تیزی نال دھڑکدا اے تاں جو آکسیجن نال بھرپور خون لتاں دے عضلات تک ودھ پہنچے۔",
      "ur": "مثال: جب آپ دوڑتے ہیں تو دل تیزی سے دھڑکتا ہے تاکہ آکسیجن سے بھرپور خون ٹانگوں کے عضلات تک زیادہ پہنچے۔"
    },
    "check": {
      "en": "Which side of the heart pumps blood to the body tissues?",
      "pa": "دل دا کیہڑا پاسہ خون جسم دے بافتاں تک پمپ کردا اے؟",
      "ur": "دل کا کون سا حصہ خون جسم کے بافتوں تک پمپ کرتا ہے؟"
    },
    "answerKeys": [
      "how the heart circulates blood"
    ],
    "weakNext": {
      "en": "Revise How the Heart Circulates Blood with the example, then try again.",
      "ur": "مثال کے ساتھ How the Heart Circulates Blood دوبارہ پڑھیں۔",
      "pa": "مثال نال How the Heart Circulates Blood دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "How the Heart Circulates Blood educational diagram",
      "description": "Age-appropriate educational visual for How the Heart Circulates Blood",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-computer-science-and-entrepreneurship-planning-a-small-service-with-a-spreadshe",
    "keys": [
      "planning a small service with a spreadsheet budget",
      "computer science and entrepreneurship"
    ],
    "className": "10",
    "subject": "Computer Science and Entrepreneurship",
    "chapter": "Digital Skills and Enterprise",
    "page": "Starter",
    "topic": "Planning a Small Service with a Spreadsheet Budget",
    "label": "Class 10 / Computer Science and Entrepreneurship / Planning a Small Service with a Spreadsheet Budget",
    "en": "A spreadsheet can list the costs of a small service, such as materials, transport, and printing, in neat rows and columns. Adding formulas for totals helps you see the full cost before you set a fair price. Reviewing the sheet regularly shows where spending can be reduced without lowering quality.",
    "ur": "اسپریڈشیٹ کسی چھوٹی خدمت کے اخراجات جیسے سامان، نقل و حمل اور چھپائی کو صاف قطاروں اور کالموں میں درج کر سکتی ہے۔ مجموعے کے فارمولے شامل کرنے سے منصفانہ قیمت مقرر کرنے سے پہلے پورا خرچ نظر آ جاتا ہے۔ شیٹ کا باقاعدہ جائزہ بتاتا ہے کہ معیار گھٹائے بغیر خرچ کہاں کم ہو سکتا ہے۔",
    "pa": "اسپریڈشیٹ کسے نکّی خدمت دے خرچے جیویں سامان، آواجائی تے چھپائی نوں صاف قطاراں تے کالم وچ لکھ سکدی اے۔ مجموعے دے فارمولے پان نال مناسب قیمت رکھن توں پہلاں پورا خرچ نظر آ جاندا اے۔ شیٹ دا باقاعدہ جائزہ دسدا اے کہ معیار گھٹائے بغیر خرچ کتھے گھٹ ہو سکدا اے۔",
    "example": {
      "en": "Example: A student poster-printing service lists paper, ink, and delivery costs, then uses a total formula to check the full cost per poster.",
      "pa": "مثال: طالب علماں دی پوسٹر چھپائی خدمت کاغذ، سیاہی تے ترسیل دے خرچے لکھدی اے فیر مجموعے دے فارمولے نال فی پوسٹر پورا خرچ جانچدی اے۔",
      "ur": "مثال: طلبہ کی پوسٹر چھپائی خدمت کاغذ، سیاہی اور ترسیل کے اخراجات لکھتی ہے پھر مجموعے کے فارمولے سے فی پوسٹر پورا خرچ جانچتی ہے۔"
    },
    "check": {
      "en": "Why is a total formula useful before setting a price?",
      "pa": "قیمت رکھن توں پہلاں مجموعے دا فارمولا کیوں مفید اے؟",
      "ur": "قیمت مقرر کرنے سے پہلے مجموعے کا فارمولا کیوں مفید ہے؟"
    },
    "answerKeys": [
      "planning a small service with a spreadsheet budget"
    ],
    "weakNext": {
      "en": "Revise Planning a Small Service with a Spreadsheet Budget with the example, then try again.",
      "ur": "مثال کے ساتھ Planning a Small Service with a Spreadsheet Budget دوبارہ پڑھیں۔",
      "pa": "مثال نال Planning a Small Service with a Spreadsheet Budget دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Planning a Small Service with a Spreadsheet Budget educational diagram",
      "description": "Age-appropriate educational visual for Planning a Small Service with a Spreadsheet Budget",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-physics-reflection-of-light-from-a-plane-mirror",
    "keys": [
      "reflection of light from a plane mirror",
      "physics"
    ],
    "className": "10",
    "subject": "Physics",
    "chapter": "Light",
    "page": "Starter",
    "topic": "Reflection of Light from a Plane Mirror",
    "label": "Class 10 / Physics / Reflection of Light from a Plane Mirror",
    "en": "When light strikes a smooth surface such as a plane mirror, it bounces back in a regular way called reflection. The angle at which light arrives equals the angle at which it leaves, both measured from an imaginary line called the normal. This is why a plane mirror forms a clear image that appears behind the mirror.",
    "ur": "جب روشنی ہموار سطح جیسے مستوی آئینے سے ٹکراتی ہے تو وہ باقاعدہ طریقے سے واپس مڑتی ہے جسے انعکاس کہتے ہیں۔ روشنی کے آنے کا زاویہ اس کے واپس جانے کے زاویے کے برابر ہوتا ہے اور دونوں ایک فرضی لکیر یعنی عمود سے ناپے جاتے ہیں۔ اسی لیے مستوی آئینہ واضح عکس بناتا ہے جو آئینے کے پیچھے نظر آتا ہے۔",
    "pa": "جدوں روشنی ہموار سطح جیویں مستوی شیشے نال ٹکردی اے تے اوہ باقاعدہ طریقے نال واپس مڑدی اے جیہنوں انعکاس آکھدے نیں۔ روشنی دے آن دا زاویہ اوس دے واپس جان دے زاویے دے برابر ہوندا اے تے دونویں اک فرضی لکیر یعنی عمود توں ناپے جاندے نیں۔ ایسے لئی مستوی شیشہ صاف عکس بناندا اے جیہڑا شیشے دے پچھے نظر آندا اے۔",
    "example": {
      "en": "Example: A ray hitting a mirror at 30 degrees from the normal reflects away at 30 degrees on the other side of the normal.",
      "pa": "مثال: عمود توں 30 درجے اُتے شیشے نال ٹکران والی کرن عمود دے دوجے پاسے 30 درجے اُتے واپس مڑدی اے۔",
      "ur": "مثال: عمود سے 30 درجے پر آئینے سے ٹکرانے والی کرن عمود کی دوسری طرف 30 درجے پر واپس مڑتی ہے۔"
    },
    "check": {
      "en": "If light arrives at a mirror at 45 degrees from the normal, at what angle does it reflect?",
      "pa": "جے روشنی عمود توں 45 درجے اُتے شیشے تک آوے تے اوہ کس زاویے اُتے واپس مڑے گی؟",
      "ur": "اگر روشنی عمود سے 45 درجے پر آئینے تک آئے تو وہ کس زاویے پر واپس مڑے گی؟"
    },
    "answerKeys": [
      "reflection of light from a plane mirror"
    ],
    "weakNext": {
      "en": "Revise Reflection of Light from a Plane Mirror with the example, then try again.",
      "ur": "مثال کے ساتھ Reflection of Light from a Plane Mirror دوبارہ پڑھیں۔",
      "pa": "مثال نال Reflection of Light from a Plane Mirror دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Reflection of Light from a Plane Mirror educational diagram",
      "description": "Age-appropriate educational visual for Reflection of Light from a Plane Mirror",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-agriculture-sciences-tech-soil-testing-and-balanced-fertiliser-use",
    "keys": [
      "soil testing and balanced fertiliser use",
      "agriculture sciences (tech)"
    ],
    "className": "10",
    "subject": "Agriculture Sciences (Tech)",
    "chapter": "Crop Care",
    "page": "Starter",
    "topic": "Soil Testing and Balanced Fertiliser Use",
    "label": "Class 10 / Agriculture Sciences (Tech) / Soil Testing and Balanced Fertiliser Use",
    "en": "Soil testing shows which nutrients a field already has and which ones the crop still needs. Using only the needed fertiliser in the right amount saves money and protects water from extra chemicals. Farmers should follow the test report and local agriculture guidance instead of guessing the dose.",
    "ur": "مٹی کی جانچ بتاتی ہے کہ کھیت میں کون سے غذائی اجزا پہلے سے موجود ہیں اور فصل کو مزید کن کی ضرورت ہے۔ صرف ضرورت کی کھاد درست مقدار میں استعمال کرنے سے پیسہ بچتا ہے اور پانی اضافی کیمیکلز سے محفوظ رہتا ہے۔ کسانوں کو اندازے کے بجائے جانچ رپورٹ اور مقامی زرعی رہنمائی پر عمل کرنا چاہیے۔",
    "pa": "مٹی دی جانچ دسدی اے کہ کھیت وچ کیہڑے غذائی اجزا پہلاں توں موجود نیں تے فصل نوں ہور کیہناں دی لوڑ اے۔ صرف لوڑ دی کھاد ٹھیک مقدار وچ ورتن نال پیسہ بچدا اے تے پانی وادھو کیمیکلاں توں محفوظ رہندا اے۔ کساناں نوں اندازے دی تھاں جانچ رپورٹ تے مقامی زرعی رہنمائی اُتے عمل کرنا چاہیدا اے۔",
    "example": {
      "en": "Example: If a soil test shows enough phosphorus, the farmer skips phosphorus fertiliser and only adds what the crop lacks.",
      "pa": "مثال: جے مٹی دی جانچ وچ فاسفورس کافی نکلے تے کسان فاسفورس والی کھاد چھڈ کے صرف اوہو پاندا اے جیہدی فصل نوں کمی اے۔",
      "ur": "مثال: اگر مٹی کی جانچ میں فاسفورس کافی نکلے تو کسان فاسفورس والی کھاد چھوڑ کر صرف وہی شامل کرتا ہے جس کی فصل کو کمی ہے۔"
    },
    "check": {
      "en": "How does soil testing help protect water?",
      "pa": "مٹی دی جانچ پانی دی حفاظت وچ کیویں مدد کردی اے؟",
      "ur": "مٹی کی جانچ پانی کی حفاظت میں کیسے مدد کرتی ہے؟"
    },
    "answerKeys": [
      "soil testing and balanced fertiliser use"
    ],
    "weakNext": {
      "en": "Revise Soil Testing and Balanced Fertiliser Use with the example, then try again.",
      "ur": "مثال کے ساتھ Soil Testing and Balanced Fertiliser Use دوبارہ پڑھیں۔",
      "pa": "مثال نال Soil Testing and Balanced Fertiliser Use دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Soil Testing and Balanced Fertiliser Use educational diagram",
      "description": "Age-appropriate educational visual for Soil Testing and Balanced Fertiliser Use",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-biology-tech-safe-handling-of-laboratory-samples",
    "keys": [
      "safe handling of laboratory samples",
      "biology (tech)"
    ],
    "className": "10",
    "subject": "Biology (Tech)",
    "chapter": "Applied Biology",
    "page": "Starter",
    "topic": "Safe Handling of Laboratory Samples",
    "label": "Class 10 / Biology (Tech) / Safe Handling of Laboratory Samples",
    "en": "Laboratory samples must be labelled clearly, handled with clean gloves, and kept in sealed containers. Students should never taste, smell directly, or carry samples near food, and they must wash their hands after practical work. Following the teacher's instructions and disposing of waste in the marked bin keeps everyone safe.",
    "ur": "لیبارٹری کے نمونوں پر واضح لیبل لگانا، صاف دستانوں سے پکڑنا اور بند برتنوں میں رکھنا ضروری ہے۔ طلبہ نمونوں کو کبھی چکھیں نہیں، براہ راست سونگھیں نہیں اور کھانے کے قریب نہ لے جائیں، اور عملی کام کے بعد ہاتھ ضرور دھوئیں۔ استاد کی ہدایات پر عمل اور فضلہ مقررہ ڈبے میں ڈالنا سب کو محفوظ رکھتا ہے۔",
    "pa": "لیبارٹری دے نمونیاں اُتے صاف لیبل لانا، صاف دستانیاں نال پھڑنا تے بند برتناں وچ رکھنا ضروری اے۔ طالب علم نمونیاں نوں کدی چکھن نہیں، سدھا سنگھن نہیں تے کھانے دے نیڑے نہ لے جان، تے عملی کم توں بعد ہتھ ضرور دھون۔ استاد دیاں ہدایتاں اُتے عمل تے فضلہ مقررہ ڈبے وچ پانا سب نوں محفوظ رکھدا اے۔",
    "example": {
      "en": "Example: A leaf sample for microscope work is placed in a labelled sealed box, not carried loose in a pocket.",
      "pa": "مثال: خوردبین دے کم لئی پتے دا نمونہ لیبل والے بند ڈبے وچ رکھیا جاندا اے، جیب وچ کھلا نہیں لے جایا جاندا۔",
      "ur": "مثال: خوردبین کے کام کے لیے پتے کا نمونہ لیبل والے بند ڈبے میں رکھا جاتا ہے، جیب میں کھلا نہیں لے جایا جاتا۔"
    },
    "check": {
      "en": "What should you do with your hands after practical work?",
      "pa": "عملی کم توں بعد تہانوں اپنے ہتھاں نال کی کرنا چاہیدا اے؟",
      "ur": "عملی کام کے بعد آپ کو اپنے ہاتھوں کے ساتھ کیا کرنا چاہیے؟"
    },
    "answerKeys": [
      "safe handling of laboratory samples"
    ],
    "weakNext": {
      "en": "Revise Safe Handling of Laboratory Samples with the example, then try again.",
      "ur": "مثال کے ساتھ Safe Handling of Laboratory Samples دوبارہ پڑھیں۔",
      "pa": "مثال نال Safe Handling of Laboratory Samples دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Safe Handling of Laboratory Samples educational diagram",
      "description": "Age-appropriate educational visual for Safe Handling of Laboratory Samples",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-chemistry-tech-reading-safety-labels-on-household-chemicals",
    "keys": [
      "reading safety labels on household chemicals",
      "chemistry (tech)"
    ],
    "className": "10",
    "subject": "Chemistry (Tech)",
    "chapter": "Applied Chemistry",
    "page": "Starter",
    "topic": "Reading Safety Labels on Household Chemicals",
    "label": "Class 10 / Chemistry (Tech) / Reading Safety Labels on Household Chemicals",
    "en": "Safety labels on cleaning products tell you how to use, store, and dispose of a chemical safely. Warning symbols and words such as keep away from children or do not mix must always be followed. Never transfer chemicals into drink bottles, because someone may mistake them for a beverage.",
    "ur": "صفائی کی مصنوعات پر حفاظتی لیبل بتاتے ہیں کہ کیمیکل کو محفوظ طریقے سے کیسے استعمال، ذخیرہ اور ٹھکانے لگانا ہے۔ انتباہی علامات اور بچوں سے دور رکھیں یا ملائیں نہیں جیسے الفاظ پر ہمیشہ عمل کرنا چاہیے۔ کیمیکلز کو کبھی مشروب کی بوتلوں میں نہ ڈالیں کیونکہ کوئی انہیں مشروب سمجھ سکتا ہے۔",
    "pa": "صفائی دیاں مصنوعات اُتے حفاظتی لیبل دسدے نیں کہ کیمیکل نوں محفوظ طریقے نال کیویں ورتنا، رکھنا تے ٹھکانے لانا اے۔ انتباہی نشاناں تے بچیاں توں دور رکھو یا ملاؤ نہیں ورگے لفظاں اُتے ہمیشہ عمل کرنا چاہیدا اے۔ کیمیکلاں نوں کدی مشروب دیاں بوتلاں وچ نہ پاؤ کیوں جے کوئی اوہناں نوں مشروب سمجھ سکدا اے۔",
    "example": {
      "en": "Example: A bleach bottle label may say use gloves and keep the bottle upright in a cool place away from food.",
      "pa": "مثال: بلیچ دی بوتل دے لیبل اُتے لکھیا ہو سکدا اے کہ دستانے ورتو تے بوتل نوں کھانے توں دور ٹھنڈی تھاں سدھا رکھو۔",
      "ur": "مثال: بلیچ کی بوتل کے لیبل پر لکھا ہو سکتا ہے کہ دستانے استعمال کریں اور بوتل کو کھانے سے دور ٹھنڈی جگہ سیدھا رکھیں۔"
    },
    "check": {
      "en": "Why should chemicals never be poured into drink bottles?",
      "pa": "کیمیکلاں نوں مشروب دیاں بوتلاں وچ کیوں نہیں پانا چاہیدا؟",
      "ur": "کیمیکلز کو مشروب کی بوتلوں میں کیوں نہیں ڈالنا چاہیے؟"
    },
    "answerKeys": [
      "reading safety labels on household chemicals"
    ],
    "weakNext": {
      "en": "Revise Reading Safety Labels on Household Chemicals with the example, then try again.",
      "ur": "مثال کے ساتھ Reading Safety Labels on Household Chemicals دوبارہ پڑھیں۔",
      "pa": "مثال نال Reading Safety Labels on Household Chemicals دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Reading Safety Labels on Household Chemicals educational diagram",
      "description": "Age-appropriate educational visual for Reading Safety Labels on Household Chemicals",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-communication-skills-and-personal-grooming-tech-polite-listening-and-neat-prese",
    "keys": [
      "polite listening and neat presentation",
      "communication skills and personal grooming (tech)"
    ],
    "className": "10",
    "subject": "Communication Skills and Personal Grooming (Tech)",
    "chapter": "Workplace Communication",
    "page": "Starter",
    "topic": "Polite Listening and Neat Presentation",
    "label": "Class 10 / Communication Skills and Personal Grooming (Tech) / Polite Listening and Neat Presentation",
    "en": "Polite listening means letting the other person finish, keeping eye contact, and asking a short question if something is unclear. Neat presentation, such as clean clothes, tidy hair, and prepared notes, shows respect for the people you meet. Both habits help you make a calm and trustworthy first impression.",
    "ur": "شائستہ سننے کا مطلب ہے دوسرے شخص کو بات مکمل کرنے دینا، آنکھوں کا رابطہ رکھنا اور بات واضح نہ ہو تو مختصر سوال پوچھنا۔ صاف لباس، سنورے بال اور تیار نوٹس جیسی صاف ستھری پیشکش ان لوگوں کے احترام کو ظاہر کرتی ہے جن سے آپ ملتے ہیں۔ دونوں عادتیں پرسکون اور قابل اعتماد پہلا تاثر بنانے میں مدد دیتی ہیں۔",
    "pa": "شائستہ سنن دا مطلب اے دوجے بندے نوں گل مکمل کرن دینا، اکھاں دا رابطہ رکھنا تے گل صاف نہ ہووے تے نکا جیہا سوال پچھنا۔ صاف کپڑے، سنورے وال تے تیار نوٹس ورگی صاف ستھری پیشکش اوہناں لوکاں دے احترام نوں ظاہر کردی اے جیہناں نوں تسی ملدے او۔ دونویں عادتاں پرسکون تے قابل اعتماد پہلا تاثر بنان وچ مدد دیندیاں نیں۔",
    "example": {
      "en": "Example: In a class presentation, a student listens to the full question first, then answers briefly instead of interrupting.",
      "pa": "مثال: کلاس دی پیشکش وچ طالب علم پہلاں پورا سوال سندا اے فیر ٹوکن دی تھاں مختصر جواب دیندا اے۔",
      "ur": "مثال: کلاس کی پیشکش میں طالب علم پہلے پورا سوال سنتا ہے پھر ٹوکنے کے بجائے مختصر جواب دیتا ہے۔"
    },
    "check": {
      "en": "What is one sign of polite listening?",
      "pa": "شائستہ سنن دی اک نشانی کی اے؟",
      "ur": "شائستہ سننے کی ایک نشانی کیا ہے؟"
    },
    "answerKeys": [
      "polite listening and neat presentation"
    ],
    "weakNext": {
      "en": "Revise Polite Listening and Neat Presentation with the example, then try again.",
      "ur": "مثال کے ساتھ Polite Listening and Neat Presentation دوبارہ پڑھیں۔",
      "pa": "مثال نال Polite Listening and Neat Presentation دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Polite Listening and Neat Presentation educational diagram",
      "description": "Age-appropriate educational visual for Polite Listening and Neat Presentation",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-computer-science-and-entrepreneurship-tech-creating-a-simple-product-catalogue-",
    "keys": [
      "creating a simple product catalogue page",
      "computer science and entrepreneurship (tech)"
    ],
    "className": "10",
    "subject": "Computer Science and Entrepreneurship (Tech)",
    "chapter": "Digital Enterprise",
    "page": "Starter",
    "topic": "Creating a Simple Product Catalogue Page",
    "label": "Class 10 / Computer Science and Entrepreneurship (Tech) / Creating a Simple Product Catalogue Page",
    "en": "A product catalogue page shows each item with a clear photo, a short description, and its price. Items should be grouped in simple categories so visitors can find what they need quickly. Keep personal information off the page and use only a business contact method that you are allowed to share.",
    "ur": "مصنوعات کی فہرست والا صفحہ ہر چیز کو واضح تصویر، مختصر تفصیل اور قیمت کے ساتھ دکھاتا ہے۔ چیزوں کو سادہ زمروں میں رکھنا چاہیے تاکہ آنے والے ضرورت کی چیز جلد تلاش کر سکیں۔ ذاتی معلومات صفحے پر نہ رکھیں اور صرف وہی کاروباری رابطہ طریقہ استعمال کریں جسے بانٹنے کی اجازت ہو۔",
    "pa": "مصنوعات دی فہرست والا صفحہ ہر چیز نوں صاف تصویر، مختصر تفصیل تے قیمت نال وکھاندا اے۔ چیزاں نوں سادہ زمریاں وچ رکھنا چاہیدا اے تاں جو آن والے لوڑ دی چیز چھیتی لبھ سکن۔ ذاتی معلومات صفحے اُتے نہ رکھو تے صرف اوہو کاروباری رابطہ طریقہ ورتو جیہنوں ونڈن دی اجازت ہووے۔",
    "example": {
      "en": "Example: A handmade notebook catalogue groups items under plain, lined, and drawing notebooks, each with size and price.",
      "pa": "مثال: ہتھ نال بنیاں کاپیاں دی فہرست چیزاں نوں سادہ، لکیراں والی تے ڈرائنگ کاپیاں وچ ونڈدی اے تے ہر اک نال سائز تے قیمت دیندی اے۔",
      "ur": "مثال: ہاتھ سے بنی کاپیوں کی فہرست چیزوں کو سادہ، لکیروں والی اور ڈرائنگ کاپیوں میں بانٹتی ہے اور ہر ایک کے ساتھ سائز اور قیمت دیتی ہے۔"
    },
    "check": {
      "en": "Why should catalogue items be grouped in categories?",
      "pa": "فہرست دیاں چیزاں نوں زمریاں وچ کیوں ونڈنا چاہیدا اے؟",
      "ur": "فہرست کی چیزوں کو زمروں میں کیوں بانٹنا چاہیے؟"
    },
    "answerKeys": [
      "creating a simple product catalogue page"
    ],
    "weakNext": {
      "en": "Revise Creating a Simple Product Catalogue Page with the example, then try again.",
      "ur": "مثال کے ساتھ Creating a Simple Product Catalogue Page دوبارہ پڑھیں۔",
      "pa": "مثال نال Creating a Simple Product Catalogue Page دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Creating a Simple Product Catalogue Page educational diagram",
      "description": "Age-appropriate educational visual for Creating a Simple Product Catalogue Page",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-fashion-designing-tech-choosing-fabric-for-season-and-comfort",
    "keys": [
      "choosing fabric for season and comfort",
      "fashion designing (tech)"
    ],
    "className": "10",
    "subject": "Fashion Designing (Tech)",
    "chapter": "Textiles",
    "page": "Starter",
    "topic": "Choosing Fabric for Season and Comfort",
    "label": "Class 10 / Fashion Designing (Tech) / Choosing Fabric for Season and Comfort",
    "en": "Fabric choice should match the season, the purpose of the garment, and the comfort of the wearer. Light, breathable cotton suits hot weather, while thicker woven fabrics give more warmth in winter. Checking how a fabric washes, shrinks, and holds colour helps a design last longer.",
    "ur": "کپڑے کا انتخاب موسم، لباس کے مقصد اور پہننے والے کے آرام کے مطابق ہونا چاہیے۔ ہلکی اور ہوا دار سوتی گرم موسم کے لیے موزوں ہے جبکہ موٹے بنے ہوئے کپڑے سردیوں میں زیادہ گرمی دیتے ہیں۔ یہ جانچنا کہ کپڑا کیسے دھلتا، سکڑتا اور رنگ برقرار رکھتا ہے ڈیزائن کو دیرپا بناتا ہے۔",
    "pa": "کپڑے دا انتخاب موسم، لباس دے مقصد تے پان والے دے آرام دے مطابق ہونا چاہیدا اے۔ ہلکی تے ہوا دار سوتی گرم موسم لئی موزوں اے جد کہ موٹے بنے ہوئے کپڑے سردیاں وچ ودھ گرمی دیندے نیں۔ ایہہ جانچنا کہ کپڑا کیویں دھلدا، سکڑدا تے رنگ برقرار رکھدا اے ڈیزائن نوں دیرپا بناندا اے۔",
    "example": {
      "en": "Example: A summer school shirt in light cotton feels cooler than the same shirt made from heavy winter fabric.",
      "pa": "مثال: ہلکی سوتی نال بنی گرمیاں دی اسکول شرٹ بھاری سردیاں والے کپڑے دی اوسے شرٹ توں ودھ ٹھنڈی محسوس ہوندی اے۔",
      "ur": "مثال: ہلکی سوتی سے بنی گرمیوں کی اسکول شرٹ بھاری سردیوں والے کپڑے کی اسی شرٹ سے زیادہ ٹھنڈی محسوس ہوتی ہے۔"
    },
    "check": {
      "en": "Which fabric quality suits hot weather, and why?",
      "pa": "گرم موسم لئی کپڑے دی کیہڑی خوبی موزوں اے تے کیوں؟",
      "ur": "گرم موسم کے لیے کپڑے کی کون سی خوبی موزوں ہے اور کیوں؟"
    },
    "answerKeys": [
      "choosing fabric for season and comfort"
    ],
    "weakNext": {
      "en": "Revise Choosing Fabric for Season and Comfort with the example, then try again.",
      "ur": "مثال کے ساتھ Choosing Fabric for Season and Comfort دوبارہ پڑھیں۔",
      "pa": "مثال نال Choosing Fabric for Season and Comfort دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Choosing Fabric for Season and Comfort educational diagram",
      "description": "Age-appropriate educational visual for Choosing Fabric for Season and Comfort",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-general-science-tech-why-metals-rust-and-how-to-slow-it",
    "keys": [
      "why metals rust and how to slow it",
      "general science (tech)"
    ],
    "className": "10",
    "subject": "General Science (Tech)",
    "chapter": "Everyday Science",
    "page": "Starter",
    "topic": "Why Metals Rust and How to Slow It",
    "label": "Class 10 / General Science (Tech) / Why Metals Rust and How to Slow It",
    "en": "Iron rusts when it stays in contact with both air and water for a long time. The reddish-brown rust weakens the metal and can spoil tools, gates, and machine parts. Painting, oiling, or keeping iron dry slows rusting by blocking air and water from the surface.",
    "ur": "لوہا اس وقت زنگ آلود ہوتا ہے جب وہ لمبے عرصے تک ہوا اور پانی دونوں کے رابطے میں رہے۔ سرخی مائل بھورا زنگ دھات کو کمزور کرتا ہے اور اوزار، دروازے اور مشین کے پرزے خراب کر سکتا ہے۔ رنگ کرنا، تیل لگانا یا لوہے کو خشک رکھنا سطح تک ہوا اور پانی روک کر زنگ سست کرتا ہے۔",
    "pa": "لوہا اودوں زنگ آلود ہوندا اے جدوں اوہ لمبے چر تک ہوا تے پانی دونواں دے رابطے وچ رہے۔ سرخی مائل بھورا زنگ دھات نوں کمزور کردا اے تے اوزار، بوہے تے مشین دے پرزے خراب کر سکدا اے۔ رنگ کرنا، تیل لانا یا لوہے نوں خشک رکھنا سطح تک ہوا تے پانی روک کے زنگ سست کردا اے۔",
    "example": {
      "en": "Example: A painted iron gate rusts more slowly than an unpainted gate left in the rain.",
      "pa": "مثال: رنگ کیتا ہویا لوہے دا بوہا بارش وچ چھڈے گئے بے رنگ بوہے توں آہستہ زنگ پھڑدا اے۔",
      "ur": "مثال: رنگ کیا ہوا لوہے کا دروازہ بارش میں چھوڑے گئے بے رنگ دروازے سے آہستہ زنگ پکڑتا ہے۔"
    },
    "check": {
      "en": "Which two things must touch iron for rust to form?",
      "pa": "زنگ بنن لئی لوہے نوں کیہڑیاں دو چیزاں دا رابطہ چاہیدا اے؟",
      "ur": "زنگ بننے کے لیے لوہے کو کن دو چیزوں کا رابطہ درکار ہے؟"
    },
    "answerKeys": [
      "why metals rust and how to slow it"
    ],
    "weakNext": {
      "en": "Revise Why Metals Rust and How to Slow It with the example, then try again.",
      "ur": "مثال کے ساتھ Why Metals Rust and How to Slow It دوبارہ پڑھیں۔",
      "pa": "مثال نال Why Metals Rust and How to Slow It دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Why Metals Rust and How to Slow It educational diagram",
      "description": "Age-appropriate educational visual for Why Metals Rust and How to Slow It",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-health-sciences-tech-hand-hygiene-and-safe-food-storage",
    "keys": [
      "hand hygiene and safe food storage",
      "health sciences (tech)"
    ],
    "className": "10",
    "subject": "Health Sciences (Tech)",
    "chapter": "Healthy Living",
    "page": "Starter",
    "topic": "Hand Hygiene and Safe Food Storage",
    "label": "Class 10 / Health Sciences (Tech) / Hand Hygiene and Safe Food Storage",
    "en": "Washing hands with soap before eating and after using the washroom removes many germs that can spread illness. Cooked food should be covered, kept away from raw items, and refrigerated promptly if it will be eaten later. Clean hands, clean surfaces, and safe storage together protect the whole family.",
    "ur": "کھانے سے پہلے اور بیت الخلا کے بعد صابن سے ہاتھ دھونا بہت سے جراثیم دور کرتا ہے جو بیماری پھیلا سکتے ہیں۔ پکا ہوا کھانا ڈھانپ کر، کچی چیزوں سے دور رکھ کر اور بعد میں کھانا ہو تو جلد فریج میں رکھنا چاہیے۔ صاف ہاتھ، صاف سطحیں اور محفوظ ذخیرہ مل کر پورے خاندان کی حفاظت کرتے ہیں۔",
    "pa": "کھانے توں پہلاں تے بیت الخلا توں بعد صابن نال ہتھ دھونا بہت سارے جراثیم دور کردا اے جیہڑے بیماری پھیلا سکدے نیں۔ پکیا ہویا کھانا ڈھک کے، کچیاں چیزاں توں دور رکھ کے تے بعد وچ کھانا ہووے تے چھیتی فریج وچ رکھنا چاہیدا اے۔ صاف ہتھ، صاف سطحاں تے محفوظ ذخیرہ مل کے پورے خاندان دی حفاظت کردے نیں۔",
    "example": {
      "en": "Example: After handling raw vegetables, wash your hands before touching cooked rice that is ready to serve.",
      "pa": "مثال: کچیاں سبزیاں پھڑن توں بعد پیش کرن لئی تیار پکے چاولاں نوں چھون توں پہلاں ہتھ دھوؤ۔",
      "ur": "مثال: کچی سبزیاں پکڑنے کے بعد پیش کرنے کے لیے تیار پکے چاولوں کو چھونے سے پہلے ہاتھ دھوئیں۔"
    },
    "check": {
      "en": "When are two important times to wash your hands with soap?",
      "pa": "صابن نال ہتھ دھون دے دو اہم ویلے کیہڑے نیں؟",
      "ur": "صابن سے ہاتھ دھونے کے دو اہم وقت کون سے ہیں؟"
    },
    "answerKeys": [
      "hand hygiene and safe food storage"
    ],
    "weakNext": {
      "en": "Revise Hand Hygiene and Safe Food Storage with the example, then try again.",
      "ur": "مثال کے ساتھ Hand Hygiene and Safe Food Storage دوبارہ پڑھیں۔",
      "pa": "مثال نال Hand Hygiene and Safe Food Storage دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Hand Hygiene and Safe Food Storage educational diagram",
      "description": "Age-appropriate educational visual for Hand Hygiene and Safe Food Storage",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-information-and-communication-technologies-tech-how-devices-share-information-s",
    "keys": [
      "how devices share information safely",
      "information and communication technologies (tech)"
    ],
    "className": "10",
    "subject": "Information and Communication Technologies (Tech)",
    "chapter": "Networks and Safety",
    "page": "Starter",
    "topic": "How Devices Share Information Safely",
    "label": "Class 10 / Information and Communication Technologies (Tech) / How Devices Share Information Safely",
    "en": "Devices on a network share information by sending data in small packets through cables or wireless signals. Strong passwords, updated software, and checking the sender before opening attachments help keep that sharing safe. Never share personal details or verification codes with unknown people online.",
    "ur": "نیٹ ورک پر آلات کیبلز یا وائرلیس سگنلز کے ذریعے ڈیٹا کو چھوٹے پیکٹس میں بھیج کر معلومات بانٹتے ہیں۔ مضبوط پاس ورڈ، تازہ سافٹ ویئر اور منسلکات کھولنے سے پہلے بھیجنے والے کی جانچ اس بانٹ کو محفوظ رکھتی ہے۔ نامعلوم لوگوں کے ساتھ آن لائن ذاتی تفصیلات یا تصدیقی کوڈ کبھی نہ بانٹیں۔",
    "pa": "نیٹ ورک اُتے آلات کیبلاں یا وائرلیس سگنلاں راہیں ڈیٹا نوں نکّے پیکٹاں وچ بھیج کے معلومات ونڈدے نیں۔ مضبوط پاس ورڈ، تازہ سافٹ ویئر تے منسلکات کھولن توں پہلاں بھیجن والے دی جانچ ایس ونڈ نوں محفوظ رکھدی اے۔ نامعلوم لوکاں نال آن لائن ذاتی تفصیلاں یا تصدیقی کوڈ کدی نہ ونڈو۔",
    "example": {
      "en": "Example: A school computer sends a document to a shared printer as packets, and the printer reassembles them into pages.",
      "pa": "مثال: اسکول دا کمپیوٹر دستاویز نوں مشترکہ پرنٹر تک پیکٹاں دی صورت بھیجدا اے تے پرنٹر اوہناں نوں صفحیاں وچ مڑ جوڑدا اے۔",
      "ur": "مثال: اسکول کا کمپیوٹر دستاویز کو مشترکہ پرنٹر تک پیکٹس کی صورت بھیجتا ہے اور پرنٹر انہیں صفحات میں دوبارہ جوڑتا ہے۔"
    },
    "check": {
      "en": "What are two habits that keep network sharing safe?",
      "ur": "نیٹ ورک پر بانٹ کو محفوظ رکھنے والی دو عادتیں کون سی ہیں؟",
      "pa": "نیٹ ورک اُتے ونڈ نوں محفوظ رکھن والیاں دو عادتاں کیہڑیاں نیں؟"
    },
    "answerKeys": [
      "how devices share information safely"
    ],
    "weakNext": {
      "en": "Revise How Devices Share Information Safely with the example, then try again.",
      "ur": "مثال کے ساتھ How Devices Share Information Safely دوبارہ پڑھیں۔",
      "pa": "مثال نال How Devices Share Information Safely دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "How Devices Share Information Safely educational diagram",
      "description": "Age-appropriate educational visual for How Devices Share Information Safely",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-10-physics-tech-levers-in-everyday-tools",
    "keys": [
      "levers in everyday tools",
      "physics (tech)"
    ],
    "className": "10",
    "subject": "Physics (Tech)",
    "chapter": "Applied Physics",
    "page": "Starter",
    "topic": "Levers in Everyday Tools",
    "label": "Class 10 / Physics (Tech) / Levers in Everyday Tools",
    "en": "A lever is a rigid bar that turns around a fixed point called the fulcrum to multiply force or movement. Moving the fulcrum closer to the load lets a smaller effort lift a heavier object, though the effort must travel a longer distance. Scissors, crowbars, and seesaws all use this simple principle.",
    "ur": "لیور ایک سخت سلاخ ہے جو مقررہ نقطے یعنی ٹیک کے گرد گھوم کر قوت یا حرکت کو بڑھاتی ہے۔ ٹیک کو بوجھ کے قریب لانے سے چھوٹی کوشش بھاری چیز اٹھا سکتی ہے، اگرچہ کوشش کو زیادہ فاصلہ طے کرنا پڑتا ہے۔ قینچی، سبّل اور جھولا سب اسی سادہ اصول کو استعمال کرتے ہیں۔",
    "pa": "لیور اک سخت سلاخ اے جیہڑی مقررہ نقطے یعنی ٹیک دے گرد گھم کے قوت یا حرکت نوں ودھاندی اے۔ ٹیک نوں بوجھ دے نیڑے لیان نال نکّی کوشش بھاری چیز چک سکدی اے، بھاویں کوشش نوں ودھ فاصلہ طے کرنا پئے۔ قینچی، سبّل تے جھولا سب ایسے سادہ اصول نوں ورتدے نیں۔",
    "example": {
      "en": "Example: A crowbar placed with its fulcrum near a heavy stone lets one person lift the stone edge with modest effort.",
      "pa": "مثال: بھاری پتھر دے نیڑے ٹیک رکھ کے سبّل لان نال اک بندہ معمولی کوشش نال پتھر دا کنارہ چک سکدا اے۔",
      "ur": "مثال: بھاری پتھر کے قریب ٹیک رکھ کر سبّل لگانے سے ایک شخص معمولی کوشش سے پتھر کا کنارہ اٹھا سکتا ہے۔"
    },
    "check": {
      "en": "What is the fixed point of a lever called?",
      "pa": "لیور دے مقررہ نقطے نوں کی آکھدے نیں؟",
      "ur": "لیور کے مقررہ نقطے کو کیا کہتے ہیں؟"
    },
    "answerKeys": [
      "levers in everyday tools"
    ],
    "weakNext": {
      "en": "Revise Levers in Everyday Tools with the example, then try again.",
      "ur": "مثال کے ساتھ Levers in Everyday Tools دوبارہ پڑھیں۔",
      "pa": "مثال نال Levers in Everyday Tools دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Levers in Everyday Tools educational diagram",
      "description": "Age-appropriate educational visual for Levers in Everyday Tools",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-11-biology-structure-and-function-of-mitochondria",
    "keys": [
      "structure and function of mitochondria",
      "biology"
    ],
    "className": "11",
    "subject": "Biology",
    "chapter": "Cell Biology",
    "page": "Starter",
    "topic": "Structure and Function of Mitochondria",
    "label": "Class 11 / Biology / Structure and Function of Mitochondria",
    "en": "Mitochondria are organelles that release energy from food molecules through cellular respiration. Their inner membrane is folded into cristae, which increase the surface area where energy-producing reactions occur. Cells that need much energy, such as muscle cells, usually contain many mitochondria.",
    "ur": "مائٹوکونڈریا وہ عضیے ہیں جو خلیاتی تنفس کے ذریعے غذائی سالمات سے توانائی خارج کرتے ہیں۔ ان کی اندرونی جھلی کرسٹی کی صورت میں تہہ دار ہوتی ہے جس سے توانائی بنانے والے تعاملات کی سطح بڑھ جاتی ہے۔ جن خلیوں کو زیادہ توانائی درکار ہو، جیسے عضلاتی خلیے، ان میں عام طور پر بہت سے مائٹوکونڈریا ہوتے ہیں۔",
    "pa": "مائٹوکونڈریا اوہ عضیے نیں جیہڑے خلیاتی تنفس راہیں غذائی سالمیاں توں توانائی خارج کردے نیں۔ ایہناں دی اندرونی جھلی کرسٹی دی صورت وچ تہہ دار ہوندی اے جیہدے نال توانائی بنان والے تعاملاں دی سطح ودھ جاندی اے۔ جیہناں خلیاں نوں ودھ توانائی چاہیدی ہووے، جیویں عضلاتی خلیے، اوہناں وچ عام طور اُتے بہت سارے مائٹوکونڈریا ہوندے نیں۔",
    "example": {
      "en": "Example: A heart muscle cell contains many mitochondria because it contracts continuously and needs a steady energy supply.",
      "pa": "مثال: دل دے عضلاتی خلیے وچ بہت سارے مائٹوکونڈریا ہوندے نیں کیوں جے اوہ مسلسل سکڑدا اے تے اوہنوں مستقل توانائی چاہیدی ہوندی اے۔",
      "ur": "مثال: دل کے عضلاتی خلیے میں بہت سے مائٹوکونڈریا ہوتے ہیں کیونکہ وہ مسلسل سکڑتا ہے اور اسے مستقل توانائی درکار ہوتی ہے۔"
    },
    "check": {
      "en": "How do cristae help mitochondria produce energy?",
      "pa": "کرسٹی مائٹوکونڈریا نوں توانائی بنان وچ کیویں مدد کردیاں نیں؟",
      "ur": "کرسٹی مائٹوکونڈریا کو توانائی بنانے میں کیسے مدد کرتی ہیں؟"
    },
    "answerKeys": [
      "structure and function of mitochondria"
    ],
    "weakNext": {
      "en": "Revise Structure and Function of Mitochondria with the example, then try again.",
      "ur": "مثال کے ساتھ Structure and Function of Mitochondria دوبارہ پڑھیں۔",
      "pa": "مثال نال Structure and Function of Mitochondria دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Structure and Function of Mitochondria educational diagram",
      "description": "Age-appropriate educational visual for Structure and Function of Mitochondria",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-11-computer-science-and-entrepreneurship-using-conditions-in-a-program-to-make-dec",
    "keys": [
      "using conditions in a program to make decisions",
      "computer science and entrepreneurship"
    ],
    "className": "11",
    "subject": "Computer Science and Entrepreneurship",
    "chapter": "Programming and Enterprise",
    "page": "Starter",
    "topic": "Using Conditions in a Program to Make Decisions",
    "label": "Class 11 / Computer Science and Entrepreneurship / Using Conditions in a Program to Make Decisions",
    "en": "A condition lets a program choose different actions depending on whether a statement is true or false. In an if-else structure, one block runs when the condition is true and another runs when it is false. Clear conditions make software respond correctly to different inputs without repeating code.",
    "ur": "شرط پروگرام کو یہ انتخاب دیتی ہے کہ بیان درست ہے یا غلط، اس کے مطابق مختلف عمل کرے۔ اگر ورنہ ساخت میں شرط درست ہو تو ایک حصہ چلتا ہے اور غلط ہو تو دوسرا حصہ چلتا ہے۔ واضح شرائط سافٹ ویئر کو کوڈ دہرائے بغیر مختلف ان پٹ پر درست ردعمل دینے کے قابل بناتی ہیں۔",
    "pa": "شرط پروگرام نوں ایہہ انتخاب دیندی اے کہ بیان درست اے یا غلط، اوس دے مطابق وکھرے عمل کرے۔ جے ورنہ ساخت وچ شرط درست ہووے تے اک حصہ چلدا اے تے غلط ہووے تے دوجا حصہ چلدا اے۔ صاف شرطاں سافٹ ویئر نوں کوڈ دہرائے بغیر وکھرے ان پٹ اُتے درست ردعمل دین دے قابل بناندیاں نیں۔",
    "example": {
      "en": "Example: A stock program shows in stock when quantity is greater than zero, otherwise it shows order more.",
      "pa": "مثال: اسٹاک پروگرام مقدار صفر توں ودھ ہووے تے موجود وکھاندا اے ورنہ ہور منگواؤ وکھاندا اے۔",
      "ur": "مثال: اسٹاک پروگرام مقدار صفر سے زیادہ ہو تو موجود دکھاتا ہے ورنہ مزید منگوائیں دکھاتا ہے۔"
    },
    "check": {
      "en": "In an if-else structure, which block runs when the condition is false?",
      "pa": "جے ورنہ ساخت وچ شرط غلط ہووے تے کیہڑا حصہ چلدا اے؟",
      "ur": "اگر ورنہ ساخت میں شرط غلط ہو تو کون سا حصہ چلتا ہے؟"
    },
    "answerKeys": [
      "using conditions in a program to make decisions"
    ],
    "weakNext": {
      "en": "Revise Using Conditions in a Program to Make Decisions with the example, then try again.",
      "ur": "مثال کے ساتھ Using Conditions in a Program to Make Decisions دوبارہ پڑھیں۔",
      "pa": "مثال نال Using Conditions in a Program to Make Decisions دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Using Conditions in a Program to Make Decisions educational diagram",
      "description": "Age-appropriate educational visual for Using Conditions in a Program to Make Decisions",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-11-english-identifying-the-theme-of-a-short-story",
    "keys": [
      "identifying the theme of a short story",
      "english"
    ],
    "className": "11",
    "subject": "English",
    "chapter": "Literature and Language",
    "page": "Starter",
    "topic": "Identifying the Theme of a Short Story",
    "label": "Class 11 / English / Identifying the Theme of a Short Story",
    "en": "The theme of a story is its central message about life, not merely a summary of its events. To find it, notice what the main character learns, how conflicts are resolved, and which ideas keep returning. A theme is usually stated as a complete thought, such as honesty builds trust.",
    "ur": "کہانی کا موضوع زندگی کے بارے میں اس کا مرکزی پیغام ہوتا ہے، صرف واقعات کا خلاصہ نہیں۔ اسے تلاش کرنے کے لیے دیکھیں کہ مرکزی کردار کیا سیکھتا ہے، تنازعات کیسے حل ہوتے ہیں اور کون سے خیالات بار بار آتے ہیں۔ موضوع عام طور پر مکمل خیال کی صورت بیان ہوتا ہے، جیسے ایمانداری اعتماد بناتی ہے۔",
    "pa": "کہانی دا موضوع زندگی بارے اوس دا مرکزی پیغام ہوندا اے، صرف واقعات دا خلاصہ نہیں۔ اوہنوں لبھن لئی ویکھو کہ مرکزی کردار کی سکھدا اے، جھگڑے کیویں حل ہوندے نیں تے کیہڑے خیال مڑ مڑ آندے نیں۔ موضوع عام طور اُتے مکمل خیال دی صورت بیان ہوندا اے، جیویں ایمانداری اعتماد بناندی اے۔",
    "example": {
      "en": "Example: In a story where a boy returns a lost wallet and gains a friend, the theme may be that honesty earns respect.",
      "pa": "مثال: جیہڑی کہانی وچ منڈا گمشدہ بٹوا موڑ کے دوست بنا لوے، اوس دا موضوع ہو سکدا اے کہ ایمانداری عزت دلاندی اے۔",
      "ur": "مثال: جس کہانی میں لڑکا گمشدہ بٹوا واپس کر کے دوست بنا لے، اس کا موضوع ہو سکتا ہے کہ ایمانداری عزت دلاتی ہے۔"
    },
    "check": {
      "en": "How is a theme different from a summary of events?",
      "pa": "موضوع واقعات دے خلاصے توں کیویں وکھرا اے؟",
      "ur": "موضوع واقعات کے خلاصے سے کیسے مختلف ہے؟"
    },
    "answerKeys": [
      "identifying the theme of a short story"
    ],
    "weakNext": {
      "en": "Revise Identifying the Theme of a Short Story with the example, then try again.",
      "ur": "مثال کے ساتھ Identifying the Theme of a Short Story دوبارہ پڑھیں۔",
      "pa": "مثال نال Identifying the Theme of a Short Story دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Identifying the Theme of a Short Story educational diagram",
      "description": "Age-appropriate educational visual for Identifying the Theme of a Short Story",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-11-physics-newton-s-second-law-and-acceleration",
    "keys": [
      "newton's second law and acceleration",
      "physics"
    ],
    "className": "11",
    "subject": "Physics",
    "chapter": "Mechanics",
    "page": "Starter",
    "topic": "Newton's Second Law and Acceleration",
    "label": "Class 11 / Physics / Newton's Second Law and Acceleration",
    "en": "Newton's second law states that the acceleration of an object depends on the net force acting on it and on its mass. The relationship is written as force equals mass multiplied by acceleration. For the same force, a heavier object accelerates less than a lighter one.",
    "ur": "نیوٹن کا دوسرا قانون کہتا ہے کہ کسی جسم کی اسراع اس پر لگنے والی خالص قوت اور اس کی کمیت پر منحصر ہوتی ہے۔ یہ تعلق یوں لکھا جاتا ہے کہ قوت کمیت اور اسراع کی ضرب کے برابر ہے۔ ایک جیسی قوت پر بھاری جسم ہلکے جسم کے مقابلے میں کم اسراع حاصل کرتا ہے۔",
    "pa": "نیوٹن دا دوجا قانون آکھدا اے کہ کسے جسم دی اسراع اوس اُتے لگن والی خالص قوت تے اوس دی کمیت اُتے منحصر ہوندی اے۔ ایہہ تعلق ایویں لکھیا جاندا اے کہ قوت کمیت تے اسراع دی ضرب دے برابر اے۔ اکو جیہی قوت اُتے بھاری جسم ہلکے جسم دے مقابلے وچ گھٹ اسراع حاصل کردا اے۔",
    "example": {
      "en": "Example: Pushing an empty trolley and a loaded trolley with equal force makes the empty one speed up faster.",
      "pa": "مثال: خالی تے بھری ٹرالی نوں برابر قوت نال دھکن اُتے خالی ٹرالی تیزی نال رفتار پھڑدی اے۔",
      "ur": "مثال: خالی اور بھری ٹرالی کو برابر قوت سے دھکیلنے پر خالی ٹرالی تیزی سے رفتار پکڑتی ہے۔"
    },
    "check": {
      "en": "For the same force, which object accelerates less: a heavier one or a lighter one?",
      "pa": "اکو جیہی قوت اُتے کیہڑا جسم گھٹ اسراع حاصل کردا اے: بھاری یا ہلکا؟",
      "ur": "ایک جیسی قوت پر کون سا جسم کم اسراع حاصل کرتا ہے: بھاری یا ہلکا؟"
    },
    "answerKeys": [
      "newton's second law and acceleration"
    ],
    "weakNext": {
      "en": "Revise Newton's Second Law and Acceleration with the example, then try again.",
      "ur": "مثال کے ساتھ Newton's Second Law and Acceleration دوبارہ پڑھیں۔",
      "pa": "مثال نال Newton's Second Law and Acceleration دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Newton's Second Law and Acceleration educational diagram",
      "description": "Age-appropriate educational visual for Newton's Second Law and Acceleration",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-11-urdu-recognising-qafia-and-radif-in-a-ghazal",
    "keys": [
      "recognising qafia and radif in a ghazal",
      "urdu"
    ],
    "className": "11",
    "subject": "Urdu",
    "chapter": "شاعری",
    "page": "Starter",
    "topic": "Recognising Qafia and Radif in a Ghazal",
    "label": "Class 11 / Urdu / Recognising Qafia and Radif in a Ghazal",
    "en": "In a ghazal, the radif is the word or phrase repeated at the end of lines, while the qafia is the rhyming word just before it. Finding the repeated ending first makes it easier to spot the rhyming words. Together, qafia and radif give the ghazal its musical pattern.",
    "ur": "غزل میں ردیف وہ لفظ یا عبارت ہے جو مصرعوں کے آخر میں دہرائی جاتی ہے جبکہ قافیہ اس سے پہلے آنے والا ہم آواز لفظ ہے۔ پہلے دہرایا جانے والا اختتام تلاش کرنے سے ہم آواز الفاظ پہچاننا آسان ہو جاتا ہے۔ قافیہ اور ردیف مل کر غزل کو اس کی موسیقانہ ترتیب دیتے ہیں۔",
    "pa": "غزل وچ ردیف اوہ لفظ یا عبارت اے جیہڑی مصرعیاں دے آخر وچ دہرائی جاندی اے جد کہ قافیہ اوس توں پہلاں آن والا ہم آواز لفظ اے۔ پہلاں دہرایا جان والا اختتام لبھن نال ہم آواز لفظ پچھاننے سوکھے ہو جاندے نیں۔ قافیہ تے ردیف مل کے غزل نوں اوس دی موسیقانہ ترتیب دیندے نیں۔",
    "example": {
      "en": "Example: If lines end with the repeated words hai zindagi, that phrase is the radif and the rhyming words before it are the qafia.",
      "pa": "مثال: جے مصرعے دہرائے گئے لفظاں اے زندگی اُتے ختم ہون تے ایہہ عبارت ردیف اے تے اوس توں پہلاں دے ہم آواز لفظ قافیہ نیں۔",
      "ur": "مثال: اگر مصرعے دہرائے گئے الفاظ ہے زندگی پر ختم ہوں تو یہ عبارت ردیف ہے اور اس سے پہلے کے ہم آواز الفاظ قافیہ ہیں۔"
    },
    "check": {
      "en": "Which comes first in a line: the qafia or the radif?",
      "pa": "مصرعے وچ پہلاں کیہڑا آندا اے: قافیہ یا ردیف؟",
      "ur": "مصرعے میں پہلے کون آتا ہے: قافیہ یا ردیف؟"
    },
    "answerKeys": [
      "recognising qafia and radif in a ghazal"
    ],
    "weakNext": {
      "en": "Revise Recognising Qafia and Radif in a Ghazal with the example, then try again.",
      "ur": "مثال کے ساتھ Recognising Qafia and Radif in a Ghazal دوبارہ پڑھیں۔",
      "pa": "مثال نال Recognising Qafia and Radif in a Ghazal دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Recognising Qafia and Radif in a Ghazal educational diagram",
      "description": "Age-appropriate educational visual for Recognising Qafia and Radif in a Ghazal",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-12-biology-how-traits-are-inherited",
    "keys": [
      "how traits are inherited",
      "biology"
    ],
    "className": "12",
    "subject": "Biology",
    "chapter": "Genetics",
    "page": "Starter",
    "topic": "How Traits Are Inherited",
    "label": "Class 12 / Biology / How Traits Are Inherited",
    "en": "Traits are passed from parents to offspring through genes carried on chromosomes. Each offspring receives one copy of a gene from each parent, and the combination helps determine the trait that appears. Some gene versions are dominant and show their effect even when only one copy is present.",
    "ur": "صفات والدین سے اولاد تک کروموسومز پر موجود جینز کے ذریعے منتقل ہوتی ہیں۔ ہر اولاد کو ہر والدین سے جین کی ایک نقل ملتی ہے اور ان کا مجموعہ ظاہر ہونے والی صفت کے تعین میں مدد دیتا ہے۔ جین کی بعض اقسام غالب ہوتی ہیں اور ایک نقل موجود ہونے پر بھی اپنا اثر دکھاتی ہیں۔",
    "pa": "صفات ماں پیو توں اولاد تک کروموسومز اُتے موجود جینز راہیں منتقل ہوندیاں نیں۔ ہر اولاد نوں ہر ماں پیو توں جین دی اک نقل ملدی اے تے اوہناں دا مجموعہ ظاہر ہون والی صفت دے تعین وچ مدد دیندا اے۔ جین دیاں بعض قسماں غالب ہوندیاں نیں تے اک نقل موجود ہون اُتے وی اپنا اثر وکھاندیاں نیں۔",
    "example": {
      "en": "Example: A pea plant receiving one dominant tall gene and one recessive short gene usually grows tall.",
      "pa": "مثال: مٹر دا بوٹا جیہنوں اک غالب لمبا جین تے اک مغلوب نکا جین ملے عام طور اُتے لمبا ودھدا اے۔",
      "ur": "مثال: مٹر کا پودا جسے ایک غالب لمبا جین اور ایک مغلوب چھوٹا جین ملے عام طور پر لمبا بڑھتا ہے۔"
    },
    "check": {
      "en": "From where does an offspring receive its two copies of a gene?",
      "pa": "اولاد نوں جین دیاں دو نقلیں کتھوں ملدیاں نیں؟",
      "ur": "اولاد کو جین کی دو نقلیں کہاں سے ملتی ہیں؟"
    },
    "answerKeys": [
      "how traits are inherited"
    ],
    "weakNext": {
      "en": "Revise How Traits Are Inherited with the example, then try again.",
      "ur": "مثال کے ساتھ How Traits Are Inherited دوبارہ پڑھیں۔",
      "pa": "مثال نال How Traits Are Inherited دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "How Traits Are Inherited educational diagram",
      "description": "Age-appropriate educational visual for How Traits Are Inherited",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-12-chemistry-functional-groups-in-organic-compounds",
    "keys": [
      "functional groups in organic compounds",
      "chemistry"
    ],
    "className": "12",
    "subject": "Chemistry",
    "chapter": "Organic Chemistry",
    "page": "Starter",
    "topic": "Functional Groups in Organic Compounds",
    "label": "Class 12 / Chemistry / Functional Groups in Organic Compounds",
    "en": "A functional group is the part of an organic molecule that mainly decides its chemical behaviour. Alcohols contain a hydroxyl group, while carboxylic acids contain a carboxyl group that makes them acidic. Recognising the functional group helps predict how a compound will react.",
    "ur": "عملی گروہ نامیاتی سالمے کا وہ حصہ ہے جو بنیادی طور پر اس کے کیمیائی رویے کا فیصلہ کرتا ہے۔ الکوحل میں ہائیڈروکسل گروہ ہوتا ہے جبکہ کاربوکسلک تیزابوں میں کاربوکسل گروہ ہوتا ہے جو انہیں تیزابی بناتا ہے۔ عملی گروہ پہچاننے سے اندازہ ہوتا ہے کہ مرکب کیسے تعامل کرے گا۔",
    "pa": "عملی گروہ نامیاتی سالمے دا اوہ حصہ اے جیہڑا بنیادی طور اُتے اوس دے کیمیائی رویے دا فیصلہ کردا اے۔ الکوحل وچ ہائیڈروکسل گروہ ہوندا اے جد کہ کاربوکسلک تیزاباں وچ کاربوکسل گروہ ہوندا اے جیہڑا اوہناں نوں تیزابی بناندا اے۔ عملی گروہ پچھانن نال اندازہ ہوندا اے کہ مرکب کیویں تعامل کرے گا۔",
    "example": {
      "en": "Example: Ethanol behaves like other alcohols because it contains a hydroxyl group attached to its carbon chain.",
      "pa": "مثال: ایتھانول دوجے الکوحل ورگا رویہ رکھدا اے کیوں جے اوس دی کاربن زنجیر نال ہائیڈروکسل گروہ جڑیا ہوندا اے۔",
      "ur": "مثال: ایتھانول دوسرے الکوحل جیسا رویہ رکھتا ہے کیونکہ اس کی کاربن زنجیر سے ہائیڈروکسل گروہ جڑا ہوتا ہے۔"
    },
    "check": {
      "en": "Which functional group is present in alcohols?",
      "pa": "الکوحل وچ کیہڑا عملی گروہ موجود ہوندا اے؟",
      "ur": "الکوحل میں کون سا عملی گروہ موجود ہوتا ہے؟"
    },
    "answerKeys": [
      "functional groups in organic compounds"
    ],
    "weakNext": {
      "en": "Revise Functional Groups in Organic Compounds with the example, then try again.",
      "ur": "مثال کے ساتھ Functional Groups in Organic Compounds دوبارہ پڑھیں۔",
      "pa": "مثال نال Functional Groups in Organic Compounds دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Functional Groups in Organic Compounds educational diagram",
      "description": "Age-appropriate educational visual for Functional Groups in Organic Compounds",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-12-computer-science-and-entrepreneurship-organising-records-in-a-database-table",
    "keys": [
      "organising records in a database table",
      "computer science and entrepreneurship"
    ],
    "className": "12",
    "subject": "Computer Science and Entrepreneurship",
    "chapter": "Data and Enterprise",
    "page": "Starter",
    "topic": "Organising Records in a Database Table",
    "label": "Class 12 / Computer Science and Entrepreneurship / Organising Records in a Database Table",
    "en": "A database table organises records in rows, with each column holding one type of information such as item name or quantity. A primary key gives every record a unique identity so records are never confused with each other. Well-designed tables make searching, sorting, and updating business records fast and reliable.",
    "ur": "ڈیٹا بیس جدول ریکارڈز کو قطاروں میں منظم کرتا ہے اور ہر کالم میں ایک قسم کی معلومات ہوتی ہے جیسے چیز کا نام یا مقدار۔ بنیادی کلید ہر ریکارڈ کو منفرد شناخت دیتی ہے تاکہ ریکارڈز آپس میں خلط ملط نہ ہوں۔ اچھی طرح بنائے گئے جدول کاروباری ریکارڈز کی تلاش، ترتیب اور تازہ کاری کو تیز اور قابل اعتماد بناتے ہیں۔",
    "pa": "ڈیٹا بیس جدول ریکارڈاں نوں قطاراں وچ منظم کردا اے تے ہر کالم وچ اک قسم دی معلومات ہوندی اے جیویں چیز دا ناں یا مقدار۔ بنیادی کنجی ہر ریکارڈ نوں منفرد پچھان دیندی اے تاں جو ریکارڈ آپس وچ رل مل نہ جان۔ چنگی طرح بنائے گئے جدول کاروباری ریکارڈاں دی لبھ، ترتیب تے تازہ کاری نوں تیز تے قابل اعتماد بناندے نیں۔",
    "example": {
      "en": "Example: An inventory table uses a unique item code as the primary key, with columns for item name, quantity, and shelf number.",
      "pa": "مثال: ذخیرے دا جدول منفرد چیز کوڈ نوں بنیادی کنجی بناندا اے تے اوس وچ چیز دے ناں، مقدار تے شیلف نمبر دے کالم ہوندے نیں۔",
      "ur": "مثال: ذخیرے کا جدول منفرد چیز کوڈ کو بنیادی کلید بناتا ہے اور اس میں چیز کے نام، مقدار اور شیلف نمبر کے کالم ہوتے ہیں۔"
    },
    "check": {
      "en": "Why does every record need a unique primary key?",
      "pa": "ہر ریکارڈ نوں منفرد بنیادی کنجی کیوں چاہیدی ہوندی اے؟",
      "ur": "ہر ریکارڈ کو منفرد بنیادی کلید کیوں درکار ہوتی ہے؟"
    },
    "answerKeys": [
      "organising records in a database table"
    ],
    "weakNext": {
      "en": "Revise Organising Records in a Database Table with the example, then try again.",
      "ur": "مثال کے ساتھ Organising Records in a Database Table دوبارہ پڑھیں۔",
      "pa": "مثال نال Organising Records in a Database Table دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Organising Records in a Database Table educational diagram",
      "description": "Age-appropriate educational visual for Organising Records in a Database Table",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-12-mathematics-the-derivative-as-a-rate-of-change",
    "keys": [
      "the derivative as a rate of change",
      "mathematics"
    ],
    "className": "12",
    "subject": "Mathematics",
    "chapter": "Calculus",
    "page": "Starter",
    "topic": "The Derivative as a Rate of Change",
    "label": "Class 12 / Mathematics / The Derivative as a Rate of Change",
    "en": "The derivative of a function measures how fast its output changes as the input changes. On a graph, the derivative at a point equals the slope of the tangent line drawn at that point. Rates such as speed from distance and growth from population are everyday uses of derivatives.",
    "ur": "کسی تفاعل کا مشتق ناپتا ہے کہ ان پٹ بدلنے پر اس کی آؤٹ پٹ کتنی تیزی سے بدلتی ہے۔ گراف پر کسی نقطے پر مشتق اس نقطے پر کھینچی گئی مماس لکیر کی ڈھلوان کے برابر ہوتا ہے۔ فاصلے سے رفتار اور آبادی سے اضافے جیسی شرحیں مشتقات کے روزمرہ استعمال ہیں۔",
    "pa": "کسے تفاعل دا مشتق ناپدا اے کہ ان پٹ بدلن اُتے اوس دی آؤٹ پٹ کنی تیزی نال بدلدی اے۔ گراف اُتے کسے نقطے اُتے مشتق اوس نقطے اُتے کھچی گئی مماس لکیر دی ڈھلوان دے برابر ہوندا اے۔ فاصلے توں رفتار تے آبادی توں وادھے ورگیاں شرحاں مشتقات دے روزمرہ استعمال نیں۔",
    "example": {
      "en": "Example: If distance travelled is a function of time, its derivative gives the speed at any chosen moment.",
      "pa": "مثال: جے طے شدہ فاصلہ ویلے دا تفاعل ہووے تے اوس دا مشتق کسے وی چنے ہوئے لمحے دی رفتار دیندا اے۔",
      "ur": "مثال: اگر طے شدہ فاصلہ وقت کا تفاعل ہو تو اس کا مشتق کسی بھی منتخب لمحے کی رفتار دیتا ہے۔"
    },
    "check": {
      "en": "On a graph, what does the derivative at a point equal?",
      "pa": "گراف اُتے کسے نقطے اُتے مشتق کس دے برابر ہوندا اے؟",
      "ur": "گراف پر کسی نقطے پر مشتق کس کے برابر ہوتا ہے؟"
    },
    "answerKeys": [
      "the derivative as a rate of change"
    ],
    "weakNext": {
      "en": "Revise The Derivative as a Rate of Change with the example, then try again.",
      "ur": "مثال کے ساتھ The Derivative as a Rate of Change دوبارہ پڑھیں۔",
      "pa": "مثال نال The Derivative as a Rate of Change دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "The Derivative as a Rate of Change educational diagram",
      "description": "Age-appropriate educational visual for The Derivative as a Rate of Change",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-12-pakistan-studies-pakistan-s-trade-links-with-neighbouring-regions",
    "keys": [
      "pakistan's trade links with neighbouring regions",
      "pakistan studies"
    ],
    "className": "12",
    "subject": "Pakistan Studies",
    "chapter": "Pakistan and the World",
    "page": "Starter",
    "topic": "Pakistan's Trade Links with Neighbouring Regions",
    "label": "Class 12 / Pakistan Studies / Pakistan's Trade Links with Neighbouring Regions",
    "en": "Pakistan trades with neighbouring and regional countries through land routes, ports, and air links. Exports such as textiles and agricultural goods earn income, while imports supply items such as fuel and machinery. Peaceful relations and reliable transport make this trade easier and benefit people on all sides.",
    "ur": "پاکستان زمینی راستوں، بندرگاہوں اور فضائی رابطوں کے ذریعے پڑوسی اور علاقائی ممالک سے تجارت کرتا ہے۔ کپڑے اور زرعی اشیا جیسی برآمدات آمدنی دیتی ہیں جبکہ درآمدات ایندھن اور مشینری جیسی چیزیں فراہم کرتی ہیں۔ پرامن تعلقات اور قابل اعتماد نقل و حمل اس تجارت کو آسان بناتے ہیں اور سب طرف کے لوگوں کو فائدہ دیتے ہیں۔",
    "pa": "پاکستان زمینی رستیاں، بندرگاہواں تے فضائی رابطیاں راہیں گوانڈھی تے علاقائی ملکاں نال تجارت کردا اے۔ کپڑے تے زرعی چیزاں ورگیاں برآمدات آمدنی دیندیاں نیں جد کہ درآمدات ایندھن تے مشینری ورگیاں چیزاں مہیا کردیاں نیں۔ پرامن تعلقات تے قابل اعتماد آواجائی ایس تجارت نوں سوکھا بناندے نیں تے سب پاسے دے لوکاں نوں فائدہ دیندے نیں۔",
    "example": {
      "en": "Example: Goods leaving through a seaport can reach distant markets, while trucks carry trade across nearby land borders.",
      "pa": "مثال: بندرگاہ توں جان والا سامان دور دیاں منڈیاں تک پہنچ سکدا اے جد کہ ٹرک نیڑے دیاں زمینی سرحداں دے پار تجارت لے جاندے نیں۔",
      "ur": "مثال: بندرگاہ سے جانے والا سامان دور کی منڈیوں تک پہنچ سکتا ہے جبکہ ٹرک قریبی زمینی سرحدوں کے پار تجارت لے جاتے ہیں۔"
    },
    "check": {
      "en": "What are two routes Pakistan uses for trade with other countries?",
      "ur": "دوسرے ممالک سے تجارت کے لیے پاکستان کے استعمال کردہ دو راستے کون سے ہیں؟",
      "pa": "دوجے ملکاں نال تجارت لئی پاکستان دے ورتے گئے دو رستے کیہڑے نیں؟"
    },
    "answerKeys": [
      "pakistan's trade links with neighbouring regions"
    ],
    "weakNext": {
      "en": "Revise Pakistan's Trade Links with Neighbouring Regions with the example, then try again.",
      "ur": "مثال کے ساتھ Pakistan's Trade Links with Neighbouring Regions دوبارہ پڑھیں۔",
      "pa": "مثال نال Pakistan's Trade Links with Neighbouring Regions دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Pakistan's Trade Links with Neighbouring Regions educational diagram",
      "description": "Age-appropriate educational visual for Pakistan's Trade Links with Neighbouring Regions",
      "visual": "📘",
      "source": "local-curriculum"
    }
  },
  {
    "id": "catalog-12-physics-electromagnetic-induction-in-a-generator",
    "keys": [
      "electromagnetic induction in a generator",
      "physics"
    ],
    "className": "12",
    "subject": "Physics",
    "chapter": "Electromagnetism",
    "page": "Starter",
    "topic": "Electromagnetic Induction in a Generator",
    "label": "Class 12 / Physics / Electromagnetic Induction in a Generator",
    "en": "Electromagnetic induction occurs when a changing magnetic field through a coil produces an induced voltage. In a generator, a coil rotates between magnets so the magnetic field through it keeps changing. Faster rotation or a stronger magnet increases the induced voltage.",
    "ur": "برقی مقناطیسی تحریض اس وقت ہوتی ہے جب کوائل سے گزرتا بدلتا مقناطیسی میدان محرک وولٹیج پیدا کرتا ہے۔ جنریٹر میں کوائل مقناطیسوں کے درمیان گھومتی ہے اس لیے اس سے گزرتا مقناطیسی میدان بدلتا رہتا ہے۔ تیز گردش یا مضبوط مقناطیس محرک وولٹیج بڑھا دیتا ہے۔",
    "pa": "برقی مقناطیسی تحریض اودوں ہوندی اے جدوں کوائل وچوں لنگھدا بدلدا مقناطیسی میدان محرک وولٹیج پیدا کردا اے۔ جنریٹر وچ کوائل مقناطیساں دے وچکار گھمدی اے ایس لئی اوس وچوں لنگھدا مقناطیسی میدان بدلدا رہندا اے۔ تیز گردش یا مضبوط مقناطیس محرک وولٹیج ودھا دیندا اے۔",
    "example": {
      "en": "Example: A bicycle dynamo lights the lamp brighter when the wheel spins faster and turns the coil more quickly.",
      "pa": "مثال: سائیکل دا ڈائنامو پہیہ تیز گھمن تے کوائل نوں تیزی نال گھمان اُتے چراغ ودھ روشن کردا اے۔",
      "ur": "مثال: سائیکل کا ڈائنامو پہیہ تیز گھومنے اور کوائل کو تیزی سے گھمانے پر چراغ زیادہ روشن کرتا ہے۔"
    },
    "check": {
      "en": "What two changes can increase the induced voltage in a generator?",
      "pa": "جنریٹر وچ محرک وولٹیج ودھان والیاں دو تبدیلیاں کیہڑیاں نیں؟",
      "ur": "جنریٹر میں محرک وولٹیج بڑھانے والی دو تبدیلیاں کون سی ہیں؟"
    },
    "answerKeys": [
      "electromagnetic induction in a generator"
    ],
    "weakNext": {
      "en": "Revise Electromagnetic Induction in a Generator with the example, then try again.",
      "ur": "مثال کے ساتھ Electromagnetic Induction in a Generator دوبارہ پڑھیں۔",
      "pa": "مثال نال Electromagnetic Induction in a Generator دوبارہ پڑھو۔"
    },
    "media": {
      "kind": "diagram",
      "educational": true,
      "ageAppropriate": true,
      "title": "Electromagnetic Induction in a Generator educational diagram",
      "description": "Age-appropriate educational visual for Electromagnetic Induction in a Generator",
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
    const v = $("teacherVideo");
    if (v) { if (teach) loadTeacherVideo(teach.gender);
      else { v.pause(); v.removeAttribute("src"); v.dataset.gender = ""; } }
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
  };
  if (window.AT96_TEACHER_VIDEO) { apply(); return; }
  if (teacherVideoLoading === gender) return;
  teacherVideoLoading = gender;
  const sc = document.createElement("script");
  sc.src = "teacher-video.js?v=63"; sc.onload = apply;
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
// Recorded Urdu pack (Sultan 2026-12-20: Urdu voice not working, method
// too tough): 44 of 214 lessons + 9 phrases (170 starter lessons have no recorded Urdu yet; honest voice-missing note, never English as Urdu), free gTTS like FirstStep96, embedded
// in audio-ur.js, lazy-loaded only for Urdu, plays offline. No phone
// Urdu voice install needed. Fallback is a clear simple note, never
// English pretending to be Urdu.
let urduAudioPromise=null, currentAudio=null;
function loadUrduAudio(){
  if(window.AT96_AUDIO_UR) return Promise.resolve(window.AT96_AUDIO_UR);
  if(!urduAudioPromise) urduAudioPromise=new Promise(res=>{
    const sc=document.createElement("script"); sc.src="audio-ur.js?v=63";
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
  // On-device keyword RAG over the 64 saved chunks (rag.js): closest
  // saved lesson only, nothing generated, nothing leaves the phone.
  if (window.AT96Rag) {
    if (!ragIndex) ragIndex = window.AT96Rag.buildIndex(LESSONS);
    const hit = window.AT96Rag.best(ragIndex, question);
    if (hit) return hit;
  }
  // Private curricula (Oxford/American/IB/Cambridge/British), English
  // prepared material; Urdu/Punjabi model adopts it later.
  if (window.AT96_CURRICULA) {
    const q = String(question || "").toLowerCase();
    for (const c of window.AT96_CURRICULA) for (const l of c.lessons) {
      if (q.includes(l.topic.toLowerCase()) ||
          l.keys.some(k => k.length > 3 && q.includes(k))) {
        return { id: l.id, topic: l.topic, subject: l.subject, chapter: c.name,
          page: "Class " + l.className, label: l.label, className: l.className,
          en: l.en, ur: l.en, pa: l.en,
          example: { en: l.example.en, ur: l.example.en, pa: l.example.en },
          check: { en: l.check.en, ur: l.check.en, pa: l.check.en },
          weakNext: { en: "Revise " + l.topic + " with the example, then try again.",
            ur: "Revise " + l.topic + " with the example, then try again.",
            pa: "Revise " + l.topic + " with the example, then try again." },
          media: null };
      }
    }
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
  const pack = window.AT96_PREPARED && window.AT96_PREPARED.packs[lesson.id];
  const activity = pack && pack.activity[code]
    ? " " + (t().activityWord || "Try this activity") + ": " + pack.activity[code] : "";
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
  const grid = $("curriculaGrid"); if (!grid || !window.AT96_CURRICULA) return;
  const sel = $("curriculumSelect");
  const chosen = sel ? sel.value : "";
  grid.textContent = "";
  window.AT96_CURRICULA.filter(c => !chosen || c.id === chosen).forEach(c => {
    c.lessons.forEach(l => {
      const card = document.createElement("article"); card.className = "lessonCard";
      const h = document.createElement("h3"); h.textContent = l.topic;
      const meta = document.createElement("p");
      meta.textContent = l.label + " — " +
        (window.AT96_SOURCE ? AT96_SOURCE.sourceLine(l) : c.verify);
      const body = document.createElement("p"); body.textContent = l.en + " " + l.example.en;
      const act = document.createElement("p"); act.textContent = "Activity: " + l.activity.en;
      const btn = document.createElement("button"); btn.type = "button";
      btn.className = "btnAccent startLessonBtn"; btn.textContent = t().startLesson;
      btn.addEventListener("click", () => {
        try { localStorage.setItem("aiTeacher96.pendingLesson.v1", "Teach me " + l.topic); } catch(e) {}
        location.href = "index.html"; });
      card.append(h, meta, body, act, btn); grid.appendChild(card);
    });
  });
}
on("curriculumSelect", "change", renderCurricula);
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
  const pak = LESSONS.map(l => ({ lesson: l, board: "pakistan",
    boardName: "Pakistan boards", className: l.className,
    subject: l.subject, topic: l.topic, wording: l.en }));
  const priv = (window.AT96_CURRICULA || []).flatMap(c =>
    c.lessons.map(l => ({ lesson: l, board: c.id, boardName: c.name,
      className: l.className, subject: l.subject, topic: l.topic,
      wording: l.en })));
  return [...pak, ...priv];
}
function renderLibrary() {
  const box = $("libraryBox"); if (!box) return;
  const clsSel = $("libraryClass"), boardSel = $("libraryBoard");
  if (clsSel && clsSel.options.length === 1)
    for (let i = 1; i <= 12; i++) {
      const o = document.createElement("option");
      o.value = String(i); o.textContent = "Class " + i; clsSel.appendChild(o); }
  const cls = clsSel ? clsSel.value : "", board = boardSel ? boardSel.value : "";
  const entries = libraryEntries().filter(e =>
    (!cls || e.className === cls) && (!board || e.board === board));
  box.textContent = "";
  const head = document.createElement("h3");
  head.textContent = "Board → Syllabus → Publisher → Book → Chapter → Lesson → Page → Paragraph (" +
    entries.length + " lessons)";
  box.appendChild(head);
  // Group by publisher, then book, then chapter, in that order.
  const groups = new Map();
  entries.forEach(e => {
    const src = window.AT96_SOURCE ? AT96_SOURCE.sourceFor(e.lesson) : null;
    const pub = src ? src.publisher : "not verified yet";
    const book = src ? src.book : "not verified yet";
    const chapter = src ? src.chapter : "not verified yet";
    const boardName = e.boardName;
    const syllabus = window.AT96_SOURCE
      ? AT96_SOURCE.syllabusOf(e.lesson) : "Class " + e.className + " " + e.subject;
    const key = boardName + "\n" + syllabus + "\n" + pub + "\n" + book + "\n" + chapter;
    if (!groups.has(key)) groups.set(key,
      { boardName, syllabus, pub, book, chapter, items: [] });
    groups.get(key).items.push(e);
  });
  [...groups.values()].sort((a, b) =>
    (a.boardName + a.syllabus + a.pub + a.book + a.chapter)
      .localeCompare(b.boardName + b.syllabus + b.pub + b.book + b.chapter))
  .forEach(g => {
    const h = document.createElement("h4");
    h.textContent = "Board: " + g.boardName + " | Syllabus: " + g.syllabus +
      " | Publisher: " + g.pub + " | Book: " + g.book +
      " | Chapter: " + g.chapter + " (" + g.items.length + ")";
    box.appendChild(h);
    g.items.sort((a, b) => Number(a.className) - Number(b.className) ||
      a.boardName.localeCompare(b.boardName) || a.topic.localeCompare(b.topic))
    .forEach(e => {
      const card = document.createElement("article"); card.className = "lessonCard";
      const title = document.createElement("h3");
      title.textContent = "Lesson: " + e.topic + " — Class " + e.className +
        " / " + e.boardName + " / " + e.subject;
      const line = document.createElement("p");
      line.textContent = window.AT96_SOURCE
        ? AT96_SOURCE.sourceLine({ ...e.lesson, boardName: e.boardName }) : e.topic;
      const para = document.createElement("p");
      para.textContent = "Paragraph: " + e.wording;
      card.append(title, line, para); box.appendChild(card);
    });
  });
  if (!entries.length) moreLine("No lessons for this class and board yet.");
}
on("libraryBtn","click", renderLibrary);
on("libraryClass","change", renderLibrary);
on("libraryBoard","change", renderLibrary);
if ($("libraryBox")) renderLibrary();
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
  LESSONS.slice(0,5).forEach((l,i)=>moreLine((i+1)+". "+l.topic+": "+l.check[quizCode()]));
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
