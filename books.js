// AI Teacher 96 book verification library (Sultan 2026-12-27).
// Books-wise links: every book has its OWN separate official book/PDF
// link, not a whole-website link. Links are FOR VERIFICATION only:
// a person opens the official book link/PDF and checks Board, Syllabus,
// Publisher, Book, Chapter, Lesson, Page, Paragraph exact, offline
// or in the PDF. No book wording is copied here. A lesson goes live
// only after that check plus licence/permission for unchanged
// wording. Verified lessons: 0. No unverified lesson is live.
// Update 2026-12-27 baqi boards check: Punjab 72 Class 9, Sindh 74,
// private official syllabus/sample links 18 (not full textbooks).
// Sultan approved 2026-12-27: +94 government/official verified
// publisher entries with a separate per-book official link
// (Paramount 7, Cantab 87 incl. 26 FBISE Class 10-12), total 258.
// Skipped from the 149+280 lists: 335 (shared category/catalogue
// links, non-HTTPS link, or summary-only rows with no per-book
// official link in the list). No wording copied.
// Sindh check stopped on STBB 429; at least 122 not listed yet.
// Punjab Class 1-8 and 10-12: 0 per-book official links found yet.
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
  },
{
  "id": "punjab-9-46",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Chemistry (UM) 2023-24",
  "url": "https://drive.google.com/file/d/1nGnK-KRG8_PQpqanTORfv5qYrb-osxu-/view?usp=drive_link",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-47",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Physics (EM) 2023-24",
  "url": "https://drive.google.com/file/d/1z4U1eg79ArFl2PbHB0TpErB4YGSICPbp/view?usp=drive_link",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-48",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB physics (UM) 2023-24",
  "url": "https://drive.google.com/file/d/1cMY08hSQfVRaeSNPJ5Htc4_WgGwNbL_b/view?usp=drive_link",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-49",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Bio Tech 9 UM",
  "url": "https://drive.google.com/file/d/18hKlhb7UJUDtIsn5Q_tNgz321h93PDN9/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-50",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Bio Tech 9 EM",
  "url": "https://drive.google.com/file/d/1I9F9tqWqaGBndZSR3DzyaBtsG1ImpU5l/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-51",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "General Science Tech 9",
  "url": "https://drive.google.com/file/d/1y-R2gAB30M3D9dOPfNiITyVs_HZHFYmN/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-52",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Agriculture Science (Tech) 9 UM",
  "url": "https://drive.google.com/file/d/1JhPqFvbXYYFklaMIFge9vWNk5ADCuclV/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-53",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Communication Skills Tech 9",
  "url": "https://drive.google.com/file/d/1Zvc7OuZLU7K3NJlBAsItESw6QCwLTZs-/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-54",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Fashion Design 9 Tech 2025",
  "url": "https://drive.google.com/file/d/1FBo8CD6rbbFDKJLzYSggRycinmZOTRgS/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-55",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "ICT 9 TECH",
  "url": "https://drive.google.com/file/d/1VC3YVN_XfwM8O1TGnUUcXqVXbDFeKbkM/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-56",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Health Sciences 9 Tech",
  "url": "https://drive.google.com/file/d/1WCBIfuzuY3Un3ZLTl9A58RWElBcx1RFG/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-57",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Physics 9 Tech EM",
  "url": "https://drive.google.com/file/d/1xYy8pSLJ_izsnvaI72PczXvpeMJ9rZnI/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-58",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Math (EM)",
  "url": "https://drive.google.com/file/d/1qJF9YsdVpOKk-HzRUwftZZzINLmVkJv3/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-59",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Math (UM)",
  "url": "https://drive.google.com/file/d/16fvRipI6vSaoEBPTq8jMrYReKkmYb8g5/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-60",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Christanity (27.08.2026)",
  "url": "https://drive.google.com/file/d/1XxgeUphI_i48YmKl4nrRoGZ5g85Gf1Pm/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-61",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Chemistry 9 (UM) 03.09.26",
  "url": "https://drive.google.com/file/d/1sbP5nnysHqXB-T3qVb55chS93LdqqBoN/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-62",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Biology 9 (UM) 03.09.26",
  "url": "https://drive.google.com/file/d/1LxUO75kyWQQWZZPTpg9oGYetAgYAjql3/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-63",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Physics 9 (UM)",
  "url": "https://drive.google.com/file/d/17UbTKUKdiVeK-_AZRFXgqnzBfwjtq92p/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-64",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Physics 9 (EM)",
  "url": "https://drive.google.com/file/d/1Afzgg1sukw1-qBOj61VnMGs6-b1x82ae/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-65",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Computer and Entrepreneur 9 (2026-27)",
  "url": "https://drive.google.com/file/d/1C8pGmjCU0swY_N4fhpeVcx_-0oRrEss3/view?usp=drive_link",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-66",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "Computer Science 9 Tech",
  "url": "https://drive.google.com/file/d/1mtrXz_gox74c9WkCMb3BqJBQasxrnNji/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-67",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB (ICT) -9",
  "url": "https://drive.google.com/file/d/1KfiJvtOAoMK8wm0yrRzzCjr5VWlR25eg/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-68",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Agriculture Science -9",
  "url": "https://drive.google.com/file/d/1HI8NskD_3ZO_GTc9d2eR1CXTcDCS-sWS/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-69",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Agriculture Science-9 (UM)",
  "url": "https://drive.google.com/file/d/1-wdQchPy73ktBKe5QkMWh--guUZpA6Vi/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-70",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Health Sciences -9",
  "url": "https://drive.google.com/file/d/1jp3wURZdt_j7HZi3lwO-DQll85guX26d/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-71",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Biology -9",
  "url": "https://drive.google.com/file/d/1WM07t1BCgxuJ7QjkvQ0rjX6GobczNo-f/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "punjab-9-72",
  "board": "punjab",
  "boardName": "Punjab",
  "syllabus": "Class 9 official textbook",
  "className": 9,
  "publisher": "PECTAA (Punjab Education, Curriculum, Training and Assessment Authority)",
  "book": "PNB Communication Skills and Personal Grooming 9",
  "url": "https://drive.google.com/file/d/19dCZte1mLM79G2vMCHKeJF1JDmDX1bQU/view?usp=sharing",
  "licence": "Official e-book free for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-213",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "ECCE official textbook, Sindhi medium",
  "className": 0,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Sindhi Primer",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=213",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-14",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "ECCE official textbook, Urdu medium",
  "className": 0,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Urdu Qaida",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=14",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-104",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 2 official textbook, English medium",
  "className": 2,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "General Knowledge II",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=104",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-135",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 2 official textbook, Urdu medium",
  "className": 2,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "General Knowledge II",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=135",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-140",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 2 official textbook, English medium",
  "className": 2,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "My English II",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=140",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-86",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 2 official textbook, English medium",
  "className": 2,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Math II",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=86",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-281",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 2 official textbook, Urdu medium",
  "className": 2,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Riazi II Urdu",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=281",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-16",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 2 official textbook, Urdu medium",
  "className": 2,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Urdu Reader II",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=16",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-236",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, Urdu medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Asan Urdu III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=236",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-113",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, English medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "General Knowledge III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=113",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-112",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, Urdu medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "General Knowledge III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=112",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-256",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, English medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Islamiyat III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=256",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-257",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, Urdu medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Ismaiyat III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=257",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-85",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, English medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Math III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=85",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-244",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, Urdu medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mazhabi taleemat III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=244",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-141",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, English medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "My English III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=141",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-209",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, Urdu medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Riazi III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=209",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-17",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 3 official textbook, Urdu medium",
  "className": 3,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Urdu Reader III",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=17",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-312",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Asan Sindhi IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=312",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-237",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Asan Urdu IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=237",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-258",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, English medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Islamiyat IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=258",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-128",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mashrati Uloom IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=128",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-87",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, English medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Math IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=87",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-242",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mazhabi taleemat IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=242",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-246",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Sindhi medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mazhabi taleemat IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=246",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-142",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, English medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "My English IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=142",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-269",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Riazi Urdu IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=269",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-84",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, English medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Science IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=84",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-101",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Science IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=101",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-103",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Sindhi medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Science IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=103",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-90",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Sindhi medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Sindhi Reader IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=90",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-107",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Sindhi medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Smajhi Abhiyas IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=107",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-124",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, English medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Social Studies IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=124",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-18",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 4 official textbook, Urdu medium",
  "className": 4,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Urdu Reader IV",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=18",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-65",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Sindhi medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Asaan Sindhi V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=65",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-10",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Urdu medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Asan Urdu V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=10",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-259",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, English medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Islamiyat V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=259",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-129",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Urdu medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mashrati Uloom V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=129",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-95",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, English medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Math V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=95",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-243",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Urdu medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mazhabi taleemat V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=243",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-245",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Sindhi medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Mazhabi taleemat V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=245",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-144",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, English medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "My English V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=144",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-210",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Urdu medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Riazi V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=210",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-83",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, English medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Science V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=83",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-102",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Urdu medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Science V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=102",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-120",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Sindhi medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Science V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=120",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-91",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Sindhi medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Sindhi Reader V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=91",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-108",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Sindhi medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Smajhi Abhiyas V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=108",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-80",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, English medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Social Studies V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=80",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-19",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 5 official textbook, Urdu medium",
  "className": 5,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Urdu Reader V",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=19",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "sindh-288",
  "board": "sindh",
  "boardName": "Sindh",
  "syllabus": "Class 6 official textbook, Urdu medium",
  "className": 6,
  "publisher": "Sindh Textbook Board (STBB), Jamshoro",
  "book": "Computer Ki Taleem - VI",
  "url": "https://ebooks.stbb.edu.pk/book.php?id=288",
  "licence": "Official free digital library for students; republication permission not stated - verification link only, no wording copied"
},
{
  "id": "oxford-official-1",
  "board": "oxford",
  "boardName": "Oxford",
  "syllabus": "Oxford International Curriculum subject overview/sample, not full textbook",
  "className": 0,
  "publisher": "Oxford University Press",
  "book": "Computing Subject Overview",
  "url": "https://fdslive.oup.com/www.oup.com/oxed/international/internationalcurriculum/OUP_OIC_Computing-subject-overview.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "oxford-official-2",
  "board": "oxford",
  "boardName": "Oxford",
  "syllabus": "Oxford International Curriculum subject overview/sample, not full textbook",
  "className": 0,
  "publisher": "Oxford University Press",
  "book": "English Subject Overview",
  "url": "https://fdslive.oup.com/www.oup.com/oxed/international/internationalcurriculum/OUP_OIC_English-subject-overview.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "oxford-official-3",
  "board": "oxford",
  "boardName": "Oxford",
  "syllabus": "Oxford International Curriculum subject overview/sample, not full textbook",
  "className": 0,
  "publisher": "Oxford University Press",
  "book": "Maths Subject Overview",
  "url": "https://fdslive.oup.com/www.oup.com/oxed/international/internationalcurriculum/OUP_OIC_Maths-subject-overview.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "oxford-official-4",
  "board": "oxford",
  "boardName": "Oxford",
  "syllabus": "Cambridge IGCSE & O Level publisher look-inside sample, not full textbook",
  "className": 0,
  "publisher": "Oxford University Press",
  "book": "Complete Accounting for Cambridge IGCSE & O Level — Second Edition",
  "url": "https://fdslive.oup.com/www.oup.com/oxed/look-inside/9780198425236.pdf?region=uk",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "american-official-5",
  "board": "american",
  "boardName": "American",
  "syllabus": "Common Core standards, not textbook",
  "className": 0,
  "publisher": "Common Core State Standards Initiative",
  "book": "Common Core State Standards for Mathematics",
  "url": "https://www.thecorestandards.org/assets/CCSSI_Math%20Standards.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "american-official-6",
  "board": "american",
  "boardName": "American",
  "syllabus": "AP course and exam description, not textbook",
  "className": 0,
  "publisher": "College Board",
  "book": "AP English Language and Composition Course and Exam Description",
  "url": "https://apcentral.collegeboard.org/media/pdf/ap-english-language-and-composition-course-and-exam-description.pdf?plcstate=ia&",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "ib-official-7",
  "board": "ib",
  "boardName": "IB",
  "syllabus": "IB Diploma Programme subject brief, not full guide/textbook",
  "className": 0,
  "publisher": "International Baccalaureate Organization",
  "book": "Diploma Programme Subject Brief — Individuals and societies: Philosophy — SL and HL",
  "url": "https://ibo.org/globalassets/new-structure/university-admission/pdfs/dp-philosophy-brief-sl-hl-en.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "ib-official-8",
  "board": "ib",
  "boardName": "IB",
  "syllabus": "IB Diploma Programme subject brief, not full guide/textbook",
  "className": 0,
  "publisher": "International Baccalaureate Organization",
  "book": "Diploma Programme Subject Brief — Individuals and Societies: Psychology",
  "url": "https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/dp_psychology_subjectbrief_en.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "ib-official-9",
  "board": "ib",
  "boardName": "IB",
  "syllabus": "IB Diploma Programme subject brief, not full guide/textbook",
  "className": 0,
  "publisher": "International Baccalaureate Organization",
  "book": "Diploma Programme Subject Brief — Studies in language and literature/individuals and societies: Language and culture",
  "url": "https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/language-and-culture-subject-brief-en.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "ib-official-10",
  "board": "ib",
  "boardName": "IB",
  "syllabus": "IB school-based syllabus guide, not textbook",
  "className": 0,
  "publisher": "International Baccalaureate Organization",
  "book": "World arts and cultures guide — School-based syllabus",
  "url": "https://xmltwo.ibo.org/publications/EAD/2021_EN/SBS/SBS_WorldArtsCultures_2019_EN.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "cambridge-official-11",
  "board": "cambridge",
  "boardName": "Cambridge",
  "syllabus": "Cambridge IGCSE official syllabus, not textbook",
  "className": 0,
  "publisher": "Cambridge University Press & Assessment",
  "book": "Cambridge IGCSE 0454 Enterprise syllabus for exams in 2029",
  "url": "https://www.cambridgeinternational.org/Images/764253-2029-syllabus.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "cambridge-official-12",
  "board": "cambridge",
  "boardName": "Cambridge",
  "syllabus": "Cambridge IGCSE official syllabus, not textbook",
  "className": 0,
  "publisher": "Cambridge University Press & Assessment",
  "book": "Cambridge IGCSE 0472 English (as an Additional Language) syllabus for exams in 2029",
  "url": "https://www.cambridgeinternational.org/Images/764286-2029-2030-syllabus.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "cambridge-official-13",
  "board": "cambridge",
  "boardName": "Cambridge",
  "syllabus": "Cambridge IGCSE official syllabus, not textbook",
  "className": 0,
  "publisher": "Cambridge University Press & Assessment",
  "book": "Cambridge IGCSE 0971 Chemistry syllabus for exams in 2029",
  "url": "https://www.cambridgeinternational.org/Images/764365-2029-syllabus.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "cambridge-official-14",
  "board": "cambridge",
  "boardName": "Cambridge",
  "syllabus": "Publisher excerpt/sample, not full coursebook",
  "className": 0,
  "publisher": "Cambridge University Press & Assessment",
  "book": "Cambridge IGCSE™ International Mathematics Coursebook with Digital Version (2 Years' Access)",
  "url": "https://assets.cambridge.org/97810093/77676/excerpt/9781009377676_excerpt.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "cambridge-official-15",
  "board": "cambridge",
  "boardName": "Cambridge",
  "syllabus": "Publisher excerpt/sample, not full coursebook",
  "className": 0,
  "publisher": "Cambridge University Press",
  "book": "Cambridge IGCSE® and O Level Additional Mathematics Coursebook",
  "url": "https://assets.cambridge.org/97811084/11660/excerpt/9781108411660_excerpt.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "british-official-16",
  "board": "british",
  "boardName": "British",
  "syllabus": "Pearson Edexcel GCSE specification, not textbook",
  "className": 0,
  "publisher": "Pearson Education Limited / Pearson Edexcel",
  "book": "GCSE (9-1) History Specification Issue 6",
  "url": "https://qualifications.pearson.com/content/dam/pdf/GCSE/History/2016/specification-and-sample-assessments/gcse-9-1-history-specification.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "british-official-17",
  "board": "british",
  "boardName": "British",
  "syllabus": "Pearson Edexcel International GCSE specification, not textbook",
  "className": 0,
  "publisher": "Pearson Education Limited / Pearson Edexcel",
  "book": "International GCSE Economics Specification",
  "url": "https://qualifications.pearson.com/content/dam/pdf/International GCSE/Economics/2017/Specification and SAMS/international-gcse-spec-9781446942789.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
},
{
  "id": "british-official-18",
  "board": "british",
  "boardName": "British",
  "syllabus": "England National Curriculum framework, not textbook",
  "className": 0,
  "publisher": "UK Government / Department for Education",
  "book": "National curriculum in England: framework for key stages 1 to 4",
  "url": "https://assets.publishing.service.gov.uk/media/6b09c2fedd1c746a6c9dc0ae/National_curriculum_in_England_-_framework_for_key_stages_1_to_4.pdf",
  "licence": "Official publisher syllabus/specification/sample for verification link only; copyright applies, no wording copied or rehosted, full textbook not included"
}
,
{
  "id": "paramount-books-ltd-1-life-with-values-class-1-a-course-in-value-education",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 Social Studies",
  "className": 1,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "LIFE WITH VALUES CLASS 1: A COURSE IN VALUE EDUCATION",
  "url": "https://paramountbooks.com.pk/products/life-with-class-1-a-course-in-value-education",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "paramount-books-ltd-2-paramount-akhlaqi-silsila-class-2",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 Ethics",
  "className": 2,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "PARAMOUNT AKHLAQI SILSILA CLASS 2",
  "url": "https://paramountbooks.com.pk/products/akhlaqi-silsila-class-2-9789692108782",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "paramount-books-ltd-3-paramount-akhlaqi-silsila-class-3",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 Ethics",
  "className": 3,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "PARAMOUNT AKHLAQI SILSILA CLASS 3",
  "url": "https://paramountbooks.com.pk/products/akhlaqi-silsila-class-3-9789692108799",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "paramount-books-ltd-5-paramount-akhlaqi-silsila-class-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Ethics",
  "className": 5,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "PARAMOUNT AKHLAQI SILSILA CLASS 5",
  "url": "https://paramountbooks.com.pk/products/akhlaqi-silsila-class-5-9789692108812",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "paramount-books-ltd-6-paramount-akhlaqi-silsila-class-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Ethics",
  "className": 6,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "PARAMOUNT AKHLAQI SILSILA CLASS 6",
  "url": "https://paramountbooks.com.pk/products/akhlaqi-silsila-class-6-9789692108829",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "paramount-books-ltd-7-paramount-akhlaqi-silsila-class-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Ethics",
  "className": 7,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "PARAMOUNT AKHLAQI SILSILA CLASS 7",
  "url": "https://paramountbooks.com.pk/collections/onlinepay15-eligible/products/akhlaqi-silsila-class-7-9789692108836",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "paramount-books-ltd-8-apsacs-urdu-adab-silsila-class-8",
  "board": "apsacs",
  "boardName": "APSACS",
  "syllabus": "Class 8 Urdu (APSACS)",
  "className": 8,
  "publisher": "Paramount Books (Pvt) Ltd.",
  "book": "APSACS URDU ADAB SILSILA CLASS 8",
  "url": "https://paramountbooks.com.pk/collections/class-8/products/apsacs-urdu-adab-silsila-book-8",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-computer-1",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 Computer",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "Computer 1",
  "url": "https://cantabpublisher.com/product/computer-1/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-english-1",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 English",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "English 1",
  "url": "https://cantabpublisher.com/product/english-1/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-g-k-sience-1-b-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 G.K Sience",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "G.K Sience 1-B (E )",
  "url": "https://cantabpublisher.com/product/g-k-sience-1-b-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-g-k-sience-1-b-u",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 G.K Sience",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "G.K Sience 1-B (U)",
  "url": "https://cantabpublisher.com/product/g-k-sience-1-b-u/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-g-k-social-studies-1-a-u",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 G.K Social Studies",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "G.K Social Studies 1-A (U)",
  "url": "https://cantabpublisher.com/product/g-k-social-studies-1-a-u/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-islamiat-1",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 Islamiat",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 1",
  "url": "https://cantabpublisher.com/product/islamiat-1/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-mathematics-1",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 Mathematics",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 1",
  "url": "https://cantabpublisher.com/product/mathematics-1/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-1-urdu-1",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 1 Urdu",
  "className": 1,
  "publisher": "Cantab Publishers",
  "book": "Urdu 1",
  "url": "https://cantabpublisher.com/product/urdu-1/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-computer-2",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 Computer",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "Computer 2",
  "url": "https://cantabpublisher.com/product/computer-2/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-english-2",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 English",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "English 2",
  "url": "https://cantabpublisher.com/product/english-2/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-g-k-sience-2-b-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 G.K Sience",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "G.K Sience 2-B (E )",
  "url": "https://cantabpublisher.com/product/g-k-sience-2-b-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-g-k-sience-2-b-u",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 G.K Sience",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "G.K Sience 2-B (U)",
  "url": "https://cantabpublisher.com/product/g-k-sience-2-b-u/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-islamiat-2",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 Islamiat",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 2",
  "url": "https://cantabpublisher.com/product/islamiat-2/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-mathematics-2",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 Mathematics",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 2",
  "url": "https://cantabpublisher.com/product/mathematics-2/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-2-urdu-2",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 2 Urdu",
  "className": 2,
  "publisher": "Cantab Publishers",
  "book": "Urdu 2",
  "url": "https://cantabpublisher.com/product/urdu-2/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-computer-3",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 Computer",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "Computer 3",
  "url": "https://cantabpublisher.com/product/computer-3/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-english-3",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 English",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "English 3",
  "url": "https://cantabpublisher.com/product/english-3/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-g-k-sience-3-b-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 G.K Sience",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "G.K Sience 3-B (E )",
  "url": "https://cantabpublisher.com/product/g-k-sience-3-b-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-g-k-sience-3-b-u",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 G.K Sience",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "G.K Sience 3-B (U)",
  "url": "https://cantabpublisher.com/product/g-k-sience-3-b-u/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-islamiat-3",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 Islamiat",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 3",
  "url": "https://cantabpublisher.com/product/islamiat-3/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-mathematics-3",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 Mathematics",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 3",
  "url": "https://cantabpublisher.com/product/mathematics-3/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-3-urdu-3",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 3 Urdu",
  "className": 3,
  "publisher": "Cantab Publishers",
  "book": "Urdu 3",
  "url": "https://cantabpublisher.com/product/urdu-3/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-computer-4",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Computer",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Computer 4",
  "url": "https://cantabpublisher.com/product/computer-4/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-english-4",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 English",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "English 4",
  "url": "https://cantabpublisher.com/product/english-4/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-islamiat-4",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Islamiat",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 4",
  "url": "https://cantabpublisher.com/product/islamiat-4/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-mathematics-4",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Mathematics",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 4",
  "url": "https://cantabpublisher.com/product/mathematics-4/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-science-4",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Science",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Science 4",
  "url": "https://cantabpublisher.com/product/science-4/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-social-studies-4-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Social Studies",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Social Studies 4 (E )",
  "url": "https://cantabpublisher.com/product/social-studies-4-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-social-studies-4-u",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Social Studies",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Social Studies 4 (U)",
  "url": "https://cantabpublisher.com/product/social-studies-4-u/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-4-urdu-4",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 4 Urdu",
  "className": 4,
  "publisher": "Cantab Publishers",
  "book": "Urdu 4",
  "url": "https://cantabpublisher.com/product/urdu-4/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-computer-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Computer",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Computer 5",
  "url": "https://cantabpublisher.com/product/computer-5/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-english-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 English",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "English 5",
  "url": "https://cantabpublisher.com/product/english-5/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-islamiat-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Islamiat",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 5",
  "url": "https://cantabpublisher.com/product/islamiat-5/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-mathematics-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Mathematics",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 5",
  "url": "https://cantabpublisher.com/product/mathematics-5/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-science-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Science",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Science 5",
  "url": "https://cantabpublisher.com/product/science-5/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-social-studies-5-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Social Studies",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Social Studies 5 (E )",
  "url": "https://cantabpublisher.com/product/social-studies-5-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-social-studies-5-u",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Social Studies",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Social Studies 5 (U)",
  "url": "https://cantabpublisher.com/product/social-studies-5-u/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-5-urdu-5",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 5 Urdu",
  "className": 5,
  "publisher": "Cantab Publishers",
  "book": "Urdu 5",
  "url": "https://cantabpublisher.com/product/urdu-5/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-computer-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Computer",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "Computer 6",
  "url": "https://cantabpublisher.com/product/computer-6/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-english-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 English",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "English 6",
  "url": "https://cantabpublisher.com/product/english-6/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-geography-6-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Geography",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "Geography 6 (E )",
  "url": "https://cantabpublisher.com/product/geography-6-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-history-6-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 History",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "History 6 (E )",
  "url": "https://cantabpublisher.com/product/history-6-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-islamiat-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Islamiat",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 6",
  "url": "https://cantabpublisher.com/product/islamiat-6/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-mathematics-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Mathematics",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 6",
  "url": "https://cantabpublisher.com/product/mathematics-6/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-science-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Science",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "Science 6",
  "url": "https://cantabpublisher.com/product/science-6/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-6-urdu-6",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 6 Urdu",
  "className": 6,
  "publisher": "Cantab Publishers",
  "book": "Urdu 6",
  "url": "https://cantabpublisher.com/product/urdu-6/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-computer-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Computer",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "Computer 7",
  "url": "https://cantabpublisher.com/product/computer-7/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-english-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 English",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "English 7",
  "url": "https://cantabpublisher.com/product/english-7/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-geography-7-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Geography",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "Geography 7 (E )",
  "url": "https://cantabpublisher.com/product/geography-7-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-history-7-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 History",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "History 7 (E )",
  "url": "https://cantabpublisher.com/product/history-7-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-islamiat-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Islamiat",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 7",
  "url": "https://cantabpublisher.com/product/islamiat-7/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-mathematics-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Mathematics",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 7",
  "url": "https://cantabpublisher.com/product/mathematics-7/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-science-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Science",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "Science 7",
  "url": "https://cantabpublisher.com/product/science-7/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-7-urdu-7",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 7 Urdu",
  "className": 7,
  "publisher": "Cantab Publishers",
  "book": "Urdu 7",
  "url": "https://cantabpublisher.com/product/urdu-7/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-computer-8",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 Computer",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "Computer 8",
  "url": "https://cantabpublisher.com/product/computer-8/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-english-8",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 English",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "English 8",
  "url": "https://cantabpublisher.com/product/english-8/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-history-8-e",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 History",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "History 8 (E )",
  "url": "https://cantabpublisher.com/product/history-8-e/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-islamiat-8",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 Islamiat",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 8",
  "url": "https://cantabpublisher.com/product/islamiat-8/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-mathematics-8",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 Mathematics",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 8",
  "url": "https://cantabpublisher.com/product/mathematics-8/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-science-8",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 Science",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "Science 8",
  "url": "https://cantabpublisher.com/product/science-8/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-8-urdu-8",
  "board": "not-stated",
  "boardName": "Board not stated on official publisher page",
  "syllabus": "Class 8 Urdu",
  "className": 8,
  "publisher": "Cantab Publishers",
  "book": "Urdu 8",
  "url": "https://cantabpublisher.com/product/urdu-8/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-biology-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Biology (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Biology 10",
  "url": "https://cantabpublisher.com/product/biology-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-chemistry-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Chemistry (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Chemistry 10",
  "url": "https://cantabpublisher.com/product/chemistry-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-computer-science-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Computer Science (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Computer Science 10",
  "url": "https://cantabpublisher.com/product/computer-science-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-english-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 English (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "English 10",
  "url": "https://cantabpublisher.com/product/english-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-islamiat-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Islamiat (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 10",
  "url": "https://cantabpublisher.com/product/islamiat-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-mathematics-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Mathematics (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 10",
  "url": "https://cantabpublisher.com/product/mathematics-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-pakistan-studies-em-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Pakistan Studies (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Pakistan Studies (EM) 10",
  "url": "https://cantabpublisher.com/product/pakistan-studies-em-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-pakistan-studies-um-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Pakistan Studies (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Pakistan Studies (UM) 10",
  "url": "https://cantabpublisher.com/product/pakistan-studies-um-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-physics-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Physics (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Physics 10",
  "url": "https://cantabpublisher.com/product/physics-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-10-urdu-10",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 10 Urdu (FBISE)",
  "className": 10,
  "publisher": "Cantab Publishers",
  "book": "Urdu 10",
  "url": "https://cantabpublisher.com/product/urdu-10/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-biology-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 Biology (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "Biology 11",
  "url": "https://cantabpublisher.com/product/biology-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-chemistry-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 Chemistry (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "Chemistry 11",
  "url": "https://cantabpublisher.com/product/chemistry-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-english-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 English (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "English 11",
  "url": "https://cantabpublisher.com/product/english-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-islamiat-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 Islamiat (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "Islamiat 11",
  "url": "https://cantabpublisher.com/product/islamiat-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-mathematics-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 Mathematics (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 11",
  "url": "https://cantabpublisher.com/product/mathematics-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-physics-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 Physics (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "Physics 11",
  "url": "https://cantabpublisher.com/product/physics-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-11-urdu-11",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 11 Urdu (FBISE)",
  "className": 11,
  "publisher": "Cantab Publishers",
  "book": "Urdu 11",
  "url": "https://cantabpublisher.com/product/urdu-11/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-biology-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Biology (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Biology 12",
  "url": "https://cantabpublisher.com/product/biology-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-chemistry-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Chemistry (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Chemistry 12",
  "url": "https://cantabpublisher.com/product/chemistry-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-computer-science-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Computer Science (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Computer Science 12",
  "url": "https://cantabpublisher.com/product/computer-science-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-english-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 English (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "English 12",
  "url": "https://cantabpublisher.com/product/english-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-mathematics-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Mathematics (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Mathematics 12",
  "url": "https://cantabpublisher.com/product/mathematics-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-pakistan-studies-em-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Pakistan Studies (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Pakistan Studies (EM) 12",
  "url": "https://cantabpublisher.com/product/pakistan-studies-em-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-pakistan-studies-um-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Pakistan Studies (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Pakistan Studies (UM) 12",
  "url": "https://cantabpublisher.com/product/pakistan-studies-um-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-physics-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Physics (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Physics 12",
  "url": "https://cantabpublisher.com/product/physics-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
},
{
  "id": "cantab-12-urdu-12",
  "board": "federal",
  "boardName": "Federal (FBISE)",
  "syllabus": "Class 12 Urdu (FBISE)",
  "className": 12,
  "publisher": "Cantab Publishers",
  "book": "Urdu 12",
  "url": "https://cantabpublisher.com/product/urdu-12/",
  "licence": "Official publisher book page for verification only; no wording copied; republication permission not stated"
}
];
  var MISSING_SOURCES = ["Federal (FBISE / National Book Foundation) - 26 Cantab FBISE per-book official publisher links added; NBF per-book links 0 yet",
    "AJK / Gilgit-Baltistan (National Book Foundation) - 0 per-book official links verified yet",
    "Khyber Pakhtunkhwa - Babar Book Depot 27 government DCTE KP approved entries found; 0 per-book official links yet, so not added",
    "Balochistan (BTBB) - official catalogue needs live-browser check, 0 strictly verified yet",
    "Oxford / American / IB / Cambridge / British - official syllabus/sample links only, 0 full textbooks",
    "Punjab Class 1-8 and 10-12 - 0 per-book official links found yet",
    "Sindh - at least 122 books not listed yet (STBB rate limit stopped check)"];
  var COUNTS = {"punjabBooks": 72, "sindhBooks": 74, "privateOfficialSyllabusSampleLinks": 18, "publisherOfficialPerBookLinksAdded": 94, "paramountBooks": 7, "cantabBooks": 87, "totalBooks": 258, "federalBooks": 26, "ajkGilgitBooks": 0, "kpBooks": 0, "balochistanBooks": 0, "punjabMissingTitlesOnOfficialPage": 1, "sindhPortalStated": "196+", "sindhNotListedYet": "at least 122"};
  var SOURCES = []; // verified lessons only; none yet
  function sourceLine(s) {
    return "Board: " + s.boardName +
      " | Syllabus: " + s.syllabus +
      " | Publisher: " + s.publisher +
      " | Book: " + s.book +
      " | Chapter: verify in official book" +
      " | Lesson: verify in official book" +
      " | Page: verify in official book" +
      " | Paragraph: verify in official book" +
      " | Wording: not copied here - read unchanged in official book";
  }
  // Sultan 2026-12-27: class mention with every book in selection.
  // Numeric class from the verified entry; ECCE as stated; otherwise
  // honest "Class not stated" with the level named in the syllabus
  // field itself. No class is invented.
  function classLabel(s) {
    var n = Number(s && s.className);
    if (n >= 1 && n <= 12) return "Class " + n;
    var text = String((s && s.syllabus) || "") + " " + String((s && s.book) || "");
    if (/ECCE/i.test(text)) return "ECCE (early years)";
    var levels = ["IGCSE", "O Level", "GCSE", "Diploma Programme",
      "Common Core", "key stages 1 to 4", "Oxford International Curriculum"];
    for (var i = 0; i < levels.length; i++)
      if (text.indexOf(levels[i]) !== -1)
        return "Class not stated (" + levels[i] + ")";
    if (/\bAP\b/.test(text)) return "Class not stated (AP)";
    return "Class not stated";
  }
  // Sultan 2026-12-27: books list class wise. Order: ECCE first,
  // then Class 1 to Class 12, then class not stated last. Inside a
  // class: Board, then Publisher, then Book A-Z. Source line order
  // stays Board | Syllabus | Publisher | Book | Chapter | Lesson |
  // Page | Paragraph. No class is invented.
  function classKey(s) {
    var n = Number(s && s.className);
    if (n >= 1 && n <= 12) return String(n);
    return classLabel(s).indexOf("ECCE") === 0 ? "ecce" : "not-stated";
  }
  function classRank(s) {
    var k = classKey(s);
    return k === "ecce" ? 0 : k === "not-stated" ? 13 : Number(k);
  }
  var CLASS_GROUPS = [{ key: "ecce", label: "ECCE (early years)" }];
  for (var ci = 1; ci <= 12; ci++)
    CLASS_GROUPS.push({ key: String(ci), label: "Class " + ci });
  CLASS_GROUPS.push({ key: "not-stated", label: "Class not stated" });
  function classGroupLabel(key) {
    for (var i = 0; i < CLASS_GROUPS.length; i++)
      if (CLASS_GROUPS[i].key === key) return CLASS_GROUPS[i].label;
    return "Class not stated";
  }
  function compareClassWise(a, b) {
    return classRank(a) - classRank(b) ||
      String(a.boardName || "").localeCompare(String(b.boardName || "")) ||
      String(a.publisher || "").localeCompare(String(b.publisher || "")) ||
      String(a.book || "").localeCompare(String(b.book || ""));
  }
  function sortedClassWise(list) {
    return (list || BOOKS).slice().sort(compareClassWise);
  }
  function classCounts(list) {
    var counts = {};
    (list || BOOKS).forEach(function (s) {
      var k = classKey(s); counts[k] = (counts[k] || 0) + 1; });
    return counts;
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
    sourceLine: sourceLine, isVerified: isVerified, classLabel: classLabel,
    classKey: classKey, classRank: classRank, CLASS_GROUPS: CLASS_GROUPS,
    classGroupLabel: classGroupLabel, compareClassWise: compareClassWise,
    sortedClassWise: sortedClassWise, classCounts: classCounts,
    verifiedLessons: 0 };
  root.AT96_BOOKS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
