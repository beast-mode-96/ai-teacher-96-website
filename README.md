# AI Teacher 96 — Public Website

Free parent-controlled learning prototype for every child. Student data
stays on the parent phone/browser; no server memory.

- Urdu, English and Punjabi Shahmukhi UI; selected language is saved
  and restored on refresh until the user changes it
- Parents choose male or female teacher per child (no default), change anytime
- 214 labelled lessons, classes 1-12, 158 class-subject catalog entries (68-subject registry), 72-day mind routine
  (subjects.js generated from react-native/src/subjects.ts; lessons
  synced from react-native/src/lessons.ts by
  tools/generate-website-lessons.mjs); free to start, no payment
  needed to start, no ads
- Voice with honest fallback, whiteboard, scan-to-WebP
- On-device keyword search (rag.js) over the 214 lessons; no network
- iPhone PWA: Safari > Share > Add to Home Screen; offline after
  first load

Prototype only: local labelled lesson chunks are included, but the real
AI teaching engine, verified curriculum, student voice recognition
and parent-phone pairing are not built yet.

## Pages
- Live address: https://teacher.msr4096.com/welcome.html
  (96 fingerprint sign-in only works on our own msr4096.com
  address; the old github.io address sends parents here).
- `welcome.html` is the only public page. `index.html` Teacher,
  `parent.html` Parent setup, `lessons.html` Student lessons,
  `scan.html` Scan books, `tests.html` Tests & recap and
  `library.html` Library all open inside after adult login.
  Old `login.html` / `signup.html` links land on the welcome page.
  No core values page: core values are private internal teacher
  behaviour rules only. Same theme, navbar, footer, quick-nav
  and phone bottom navigation on every inside page.
- Responsive on every machine: phone stacked with bottom nav,
  tablet two columns, laptop wide with top nav, PC wider capped
  layout. One theme.css, no inline styles.


Privacy hardening: scanned Drive backups require encryption, with opaque filenames rather than student/class labels. New recovery exports and Drive custodian copies use authenticated encryption under a separate parent-held recovery phrase. Legacy raw key files in Drive are never accepted from Drive or automatically deleted; an explicitly selected legacy local raw export can be imported after fresh parent sign-in and confirmation. Export a protected replacement and review/remove old exposed copies after secure backup verification. Existing local key/profile storage and unencrypted offline PDF Drive sync still require separate hardening. No live OAuth or real-device test.
