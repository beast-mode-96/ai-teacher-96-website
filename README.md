# AI Teacher 96 — Public Website

Free parent-controlled learning prototype for every child. Student data
stays on the parent phone/browser; no server memory.

- Urdu, English and Punjabi Shahmukhi UI; selected language is saved
  and restored on refresh until the user changes it
- Parents choose male or female teacher per child (no default), change anytime
- 44 labelled chunks, classes 1-12, 7 subjects; free for life, no fees/ads
- Voice with honest fallback, whiteboard, scan-to-WebP
- iPhone PWA: Safari > Share > Add to Home Screen; offline after
  first load

Prototype only: local labelled lesson chunks are included, but the real
AI teaching engine, verified curriculum/RAG, student voice recognition
and parent-phone pairing are not built yet.

## Pages
- `index.html` Home / Teacher, `parent.html` Parent setup,
  `lessons.html` Student lessons, `scan.html` Scan books,
  `tests.html` Tests & recap, `library.html` Library.
  No core values page: core values are private internal teacher
  behaviour rules only. Same theme, navbar, footer, quick-nav
  and phone bottom navigation on every page.
- Home/Teacher is public. Parent setup, Lessons, Scan, Tests
  and Library open after simple local parent
  signup/login (`login.html`, `signup.html`, `auth.js` guard with
  redirect to login, logout, local session, account phrase shown
  after login). No MSR 4096.
