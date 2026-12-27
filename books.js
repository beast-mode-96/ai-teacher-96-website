// AI Teacher 96 book verification library (Sultan 2026-12-27).
// Books-wise links: every book has its OWN separate official PDF
// link, not a whole-website link. Links are FOR VERIFICATION only:
// a person opens the official book PDF and checks Board, Syllabus,
// Publisher, Book, Chapter, Lesson, Page, Paragraph exact, offline
// or in the PDF. No book wording is copied here. A lesson goes live
// only after that check plus licence/permission for unchanged
// wording. Verified lessons: 0. No unverified lesson is live.
// Punjab: Class 9 books from the official PECTAA Books and
// Publications page (each link opened and recorded 2026-12-27).
// 13 further titles on that page have no link recorded yet
// (rate limit / duplicate index) and are NOT listed. Punjab
// Class 1-8 and 10-12 books are not listed yet.
// Sindh: official STBB eBooks per-book pages; portal states 196+
// textbooks, only the books below are listed, rest missing.
// Federal (FBISE/NBF) and AJK/Gilgit-Baltistan: 0 per-book official
// links verified yet, nothing invented.
(function (root) {
  "use strict";
  var BOOKS = [
  {
    "id": "punjab-9-1",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "TARJUMA-TUL-QURAN-UL MAJEED",
    "url": "https://drive.google.com/file/d/157EhLaNBr6h1XNrF6k2mflsdui9RfYaU/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-2",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Islamiat SNC 2023-24",
    "url": "https://drive.google.com/file/d/18XgCH9EanxBp5i2WHI562OPjyIVGdLce/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-3",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Islamiyat 2025-26",
    "url": "https://drive.google.com/file/d/1kiaCqhXsXuuZ7HAAuXYfjl4_WaBf-ARS/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-4",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Urdu",
    "url": "https://drive.google.com/file/d/1anDiX4MZVNmMOzwrwLS7AV0qm5gxO5RF/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-5",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Urdu 2025-26",
    "url": "https://drive.google.com/file/d/1JPgnI_hL6D0EMPG36IdjcqB2OFBHLp52/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-6",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "English 2023-24",
    "url": "https://drive.google.com/file/d/1FINjBKx-C1rlY1EiWGXIsiPVitYMx-5v/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-7",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "English 2025-26",
    "url": "https://drive.google.com/file/d/1mWBO-wzXqv0Oq9oazcjM-Y16EqmPqBtj/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-8",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "General Math (EM) 2020",
    "url": "https://drive.google.com/file/d/1NYkK6KoP96kJWpDX9YwhGLr8eaYof9T_/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-9",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "General Math (UM) 2020",
    "url": "https://drive.google.com/file/d/1DvhLz3Z_FusF9Wyv2EeItrXSucBLpoCp/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-10",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Math (Sc) EM 2020",
    "url": "https://pctb.punjab.gov.pk/system/files/2019-G09-Mathematics-EM_0.pdf",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-11",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Math (Sc) UM 2020",
    "url": "https://pctb.punjab.gov.pk/system/files/2019-G09-Math-UM_0.pdf",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-12",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Math (EM) 2025-26",
    "url": "https://drive.google.com/file/d/1IHxM96F221JY3uL4jEIRWQ8NxskXyilF/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-13",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Math (UM) 2025-26",
    "url": "https://drive.google.com/file/d/1uSduNMyaebkeOlAis_oh4KUBKssMAT2M/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-14",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Physics (EM) 2025-26",
    "url": "https://drive.google.com/file/d/14TEL4poDp5vvAP7JZ3dYXJ4U_9fPexm3/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-15",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Chemistry (EM) 2025-26",
    "url": "https://drive.google.com/file/d/1OY1Unpm8VkLCGQfbLFrE8wLn3fzXmZpc/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-16",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Chemistry (EM) 2020",
    "url": "https://drive.google.com/file/d/1ZANofRdLeLPqNXHuOHt8oilsgjs84yeT/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-17",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Computer (EM) 2025-26",
    "url": "https://drive.google.com/file/d/1K9AWmNIjYFUNWE_F8JkELmlEkZO9Ms85/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-18",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Chemistry (UM) 2020",
    "url": "https://drive.google.com/file/d/1nihyc6mbyX0HHbfkGpFzcIUX2-lDJPPP/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-19",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Biology (UM) 2020",
    "url": "https://drive.google.com/file/d/1e3G8f_Egp4v5VUiUkZxuk8c-Iomg2QKV/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-20",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Biology (EM)",
    "url": "https://drive.google.com/file/d/1-8dIJw92YsW4BA5EmPinhHMCHRl5WuyX/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-21",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Biology (EM) 2025-26",
    "url": "https://drive.google.com/file/d/1rH5qC3FM12nPcH1zIVbm25tMKWxMv-3P/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-22",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Computer Science (EM) 2020",
    "url": "https://drive.google.com/file/d/1j8QTq_tyjH_hUbsAqrkxZnmryoLPAq4F/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-23",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Computer Science (UM) 2020",
    "url": "https://drive.google.com/file/d/1pQdFJYXXBnkq6b8Nb8hnDyb0M0JpVKpP/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-24",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "PNB Computer Science (EM) 2023-24",
    "url": "https://drive.google.com/file/d/1FZcFzuUgfH90nwgZthdxekAmY9cDCWp_/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-25",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "PNB Computer Science (UM) 2023-24",
    "url": "https://drive.google.com/file/d/1yE84Wcsf6SiWmOvjCNCuJ53T3qtTeQN0/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-26",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Physics (UM)",
    "url": "https://drive.google.com/file/d/1rtZ0dcffy5v-TQljJZ2YNTO5ZZC_O461/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-27",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Aklaqiatat 9 2023-24",
    "url": "https://drive.google.com/file/d/1vS1TQhpOttZRfPhkcUPMz-YxVAn8kD55/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-28",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Pakistan Studies (EM) 2023-24",
    "url": "https://drive.google.com/file/d/1Z9fnK77LPs7FUHxeSEUY-w5osijGkl3t/view?usp=drive_link",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-29",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Pakistan Studies (UM) 2023-24",
    "url": "https://drive.google.com/file/d/1XYODJ4j1SXfvi1u2c3YVOge6gZ2hPKt8/view?usp=drive_link",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-30",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Ghiza aur Ghizayat",
    "url": "https://drive.google.com/file/d/1Yw2LWF9kHDwh1_7R48e4iKxa9f_4c5DQ/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-31",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Parcha Bafi (Textile and Clothing)",
    "url": "https://drive.google.com/file/d/1DOfWIk1Tt_WonJrNssSby3lYsJ6HjXe0/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-32",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "ART & Modal Drawing (UM) 2023-24",
    "url": "https://drive.google.com/file/d/1pn9tQfNMIP3j0UkjOXTXLY_Fv3dQY6Cx/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-33",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Art & Modal Drawing (EM) 2024-25",
    "url": "https://drive.google.com/file/d/10ysNFUXz8Xucox9uQY8nj6uFb2XtyWzB/view",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-34",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Home Economics",
    "url": "https://drive.google.com/file/d/11ek9V9O_OAExO6fWvWeexhOhkUwDgq3d/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-35",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "PNB Biology (EM) 2023-24",
    "url": "https://drive.google.com/file/d/1P8nFxlRfGXJ3Oz982r05egasRq9PWmXj/view?usp=drive_link",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-36",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "PNB Biology (UM) 2023-24",
    "url": "https://drive.google.com/file/d/1yofgNs45BuqiASIcFTtnPkEv2A1wEPPp/view?usp=drive_link",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-37",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "PNB Chemistry (EM) 2023-24",
    "url": "https://drive.google.com/file/d/1skSDdfQi8kXyHgApFR9Rgq-SD6VCA7ST/view?usp=drive_link",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-38",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Computer and entrepreneur Tech 9 UM",
    "url": "https://drive.google.com/file/d/1hTYUZQT9RmTDPDBCGfRpPsXwN_J4bSIN/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-39",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Computer and entrepreneur Tech 9 EM",
    "url": "https://drive.google.com/file/d/1YQNpbrn0gTJddb2mB7bAZJBiH8iqJ0cW/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-40",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Chemistry Tech 9 EM",
    "url": "https://drive.google.com/file/d/1h9xTQfWHhyVKMTT6oXyc86JIBVH3YecN/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-41",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Chemistry Tech 9 UM",
    "url": "https://drive.google.com/file/d/1W4H3cekH01iGPuFrpypdAnfsUTic-NRe/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-42",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Computer Tech 9 UM",
    "url": "https://pctb.punjab.gov.pk/system/files/COMPUTER%20Tech%209%20UM%20SHORT%20Version_Compressed%20final.pdf",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-43",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "General Science Tech 9 UM",
    "url": "https://drive.google.com/file/d/1M1rpSVxAW1CmqGkjxKlkMccMklrbK-NU/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-44",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Agriculture Science (Tech) 9 EM",
    "url": "https://drive.google.com/file/d/1l0VrqpNpeU2wTe2dn8wybuNWr9DDa32D/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "punjab-9-45",
    "board": "punjab",
    "boardName": "Punjab",
    "syllabus": "Class 9 official textbook",
    "className": 9,
    "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
    "book": "Physics 9 Tech UM",
    "url": "https://drive.google.com/file/d/1UlVvG_U8v2iRZLXmJiOLTBB_opTbflFp/view?usp=sharing",
    "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-324",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 11 official textbook, English medium",
    "className": 11,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Computer Science XI",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=324",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-319",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 7 official textbook, Sindhi medium",
    "className": 7,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Computer Ji Taleem",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=319",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-289",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 6 official textbook, Sindhi medium",
    "className": 6,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Computer Ji Taleem - VI",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=289",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-280",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 2 official textbook, Sindhi medium",
    "className": 2,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi II Sindhi",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=280",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-278",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 4 official textbook, Sindhi medium",
    "className": 4,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi Sindh IV",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=278",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-270",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 6 official textbook, Sindhi medium",
    "className": 6,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi Sindhi VI",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=270",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-268",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 5 official textbook, Sindhi medium",
    "className": 5,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi V",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=268",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-261",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 7 official textbook, English medium",
    "className": 7,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Islamiyat VII",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=261",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-89",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 3 official textbook, Sindhi medium",
    "className": 3,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Sindhi Reader III",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=89",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-282",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 7 official textbook, Sindhi medium",
    "className": 7,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi Sindhi VII",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=282",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-211",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 9 official textbook, Sindhi medium",
    "className": 9,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Sindhi Lazmi IX - X",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=211",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-88",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 2 official textbook, Sindhi medium",
    "className": 2,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Sindhi Reader II",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=88",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-92",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 6 official textbook, Sindhi medium",
    "className": 6,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Sindhi Reader VI",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=92",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-105",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 3 official textbook, Sindhi medium",
    "className": 3,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "General Knowledge III",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=105",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-79",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 2 official textbook, Sindhi medium",
    "className": 2,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "General Knowledge II",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=79",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-192",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 3 official textbook, Sindhi medium",
    "className": 3,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi III",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=192",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-241",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 3 official textbook, Sindhi medium",
    "className": 3,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Mazhabi Taleemat III",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=241",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-300",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 3 official textbook, Urdu medium",
    "className": 3,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Asan Sindhi III",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=300",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-264",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 9 official textbook, Sindhi medium",
    "className": 9,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Islamiyat X - IX",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=264",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-275",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 9 official textbook, Sindhi medium",
    "className": 9,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Riazi IX",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=275",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-212",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 9 official textbook, Urdu medium",
    "className": 9,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Asaan Sindhi IX - X",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=212",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-184",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 9 official textbook, Sindhi medium",
    "className": 9,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Computer Science IX",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=184",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  },
  {
    "id": "sindh-119",
    "board": "sindh",
    "boardName": "Sindh",
    "syllabus": "Class 9 official textbook, Sindhi medium",
    "className": 9,
    "publisher": "Sindh Textbook Board (STBB), Jamshoro",
    "book": "Biology IX",
    "url": "https://ebooks.stbb.edu.pk/book.php?id=119",
    "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
  }
];
  var MISSING_SOURCES = ["Federal (FBISE / National Book Foundation) - 0 per-book official links verified yet",
    "AJK / Gilgit-Baltistan (National Book Foundation) - 0 per-book official links verified yet",
    "Khyber Pakhtunkhwa (KPTBB)", "Balochistan (BTBB)", "Oxford",
    "American", "IB", "Cambridge", "British"];
  var COUNTS = {"punjabBooks": 45, "sindhBooks": 23, "totalBooks": 68, "federalBooks": 0, "ajkGilgitBooks": 0, "punjabMissingTitlesOnOfficialPage": 13, "sindhPortalStated": "196+", "sindhNotListedYet": "at least 173"};
  var SOURCES = []; // verified lessons only; none yet
  function sourceLine(s) {
    return "Board: " + s.boardName +
      " | Syllabus: " + s.syllabus +
      " | Publisher: " + s.publisher +
      " | Book: " + s.book +
      " | Chapter: verify in official PDF" +
      " | Lesson: verify in official PDF" +
      " | Page: verify in official PDF" +
      " | Paragraph: verify in official PDF" +
      " | Wording: not copied here - read unchanged in official PDF";
  }
  function isVerified(s) {
    if (!s) return false;
    var fields = ["boardName", "syllabus", "publisher", "book",
      "chapter", "lesson", "page", "paragraph", "licence"];
    for (var i = 0; i < fields.length; i++)
      if (!String(s[fields[i]] || "").trim()) return false;
    return s.wording === "book-unchanged" && s.offlineVerified === true;
  }
  var api = { SOURCES: SOURCES.filter(isVerified), BOOKS: BOOKS,
    MISSING_SOURCES: MISSING_SOURCES, COUNTS: COUNTS,
    sourceLine: sourceLine, isVerified: isVerified,
    verifiedLessons: 0 };
  root.AT96_BOOKS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
