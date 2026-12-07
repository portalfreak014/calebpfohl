# Fursa Arabic study site: changes on 2026-12-07

Paths are relative to `arabic/` unless noted. "Verified" means Caleb confirmed it in a browser. Everything else was pushed to `main` but not browser-tested by the assistant.

## 1. Glossary corrections

- **Data file:** `data/glossary-corrections.json`. Original book glossary files are untouched. Corrected meanings appear in an ⓘ card showing corrected meaning, book wording, reason, sources and reporter. The ⓘ card is **verified working**.
- **Entries added (Units 1–9):** U1 ch3 أشقر; U2 ch7 غالبًا; U3 ch11 لوحة المفاتيح (uncertain) and شغف; U3 ch12 رصيف; U6 ch26 حياكة; U6 ch30 ورك; U7 ch32 احتجّ; U9 ch42 محلاة (مياه); U9 ch43 ضراوة.
- **Existing:** U10 ch48 شجب corrected from "to grieve" to "to condemn, censure" (the only entry with source links).
- **Removed at Caleb's request:** U7 ch31 مشى. The book gloss "to go together" stays.
- **Policy:** Only blatant inaccuracies. Most sources are generic ("standard Arabic–English dictionaries") and should be replaced with specific links when available.

## 2. Area Studies

- Fill-in questions are off by default; a checkbox turns them on.
- Removed duplicate questions and overlap between multiple-choice and fill-in questions.
- Removed the credits/disclaimer from quiz pages.
- Added a Learn pill and module study-guide popups for M1, M2, M3, M4, M6, M7, M9, M10, M11 (facts, terms, Arabic vocabulary with audio).
- **Needs review:** The study-guide content was researched by the assistant, not taken from Caleb's course materials. Check vocabulary and transliterations.
- Added the shared scroll-up button to the page. It is loaded by `pill-nav.js` (see section 5), not by a script tag in `area-studies.html`.

## 3. Text-to-speech (`tts-voice.js`) and Anki audio

- Android: voice install and settings prompts, detection and retry.
- Remembers the chosen voice and waits for the voice list.
- iOS: attempts to play through the Silent switch using `navigator.audioSession.type = 'playback'` and a silent audio track. The effect on `speechSynthesis` is uncertain; **test on a real iPhone**.
- `scripts/anki-audio-extract.py`: run locally on a compatible `.apkg` exported with media. It writes `anki-index.json` and the audio files; commit the files to `audio/anki/`. The site should play recordings first and fall back to web speech. The original `.apkg` was too large to upload, and **the import is still pending**.

## 4. Homepage and menus

- Shared menu logo links home. Area Studies added to the side menu.
- Practice selector, Chapter Quizzes and Flashcards are grouped in a tinted "Arabic ⇄ English practice" panel, with a muted "More study tools" divider and Area Studies below it.
- Flashcard picker restyled: Browse all sets, unit rows, chapter tiles.
- Arabic/English direction setting now also applies to flashcards (see section 6).

## 5. Pill navigation (`pill-nav.js`)

- Items: Home, Glossary, Study (center), Profile (replaces Match via `account-profile.js`), Settings (placeholder, coming soon).
- **Study fan menu:** tapping Study opens three rounded buttons (left Chapter Quizzes, top Flashcards, right Area Studies) with icon bubbles, black/white labels with shadow, and a blurred scrim.
- **Build fix:** `prepare-navigation.mjs` modifying `pill-nav.js` was reportedly fixed earlier.
- **Chapter Quizzes on the home page:** no reload. The nav now treats `/arabic` and `/arabic.html` as the same page, then opens the quizzes section and scrolls to it. From other pages it still goes to `arabic.html#chapter-quizzes`.
- **Study button colors:** fixed for hover, focus and press. The page's generic `.nav button:hover` rule had turned the button dark while its label stayed dark purple.
- **Icons:** drawn as inline SVG, so they no longer depend on the Google icon font (the font-based icons were blank in the flashcards page's bottom nav). The Chapter Quizzes icon uses the Material Symbols Rounded `quiz` path to match the home page; the others use the older filled Material icon paths, so they differ slightly from the home page's outlined style.
- The nav also loads the icon font if the page has not, and converts the Profile icon after `account-profile.js` swaps it in.

## 6. Flashcards (`flashcards.html`, `flashcards-audio.js`, `flashcards-pill.js`)

Most changes live in `flashcards-audio.js` and `flashcards-pill.js` so the build-generated `flashcards.html` is not edited.

- **Icon class:** `flashcards.html` never defined `.material-symbols-rounded`, so icon names showed as text. A global rule is now injected. It deliberately sets no `display`, because a `display:inline-block` rule pushed chapter-tile icons to the top-left corner instead of centering them.
- **Close (X) button:** moved to the top right.
- **English to Arabic mode:** follows the shared `arabicStudy.quizDirection` setting from the home page. English shows on the front and Arabic on the back, with labels and hints swapped. A toggle on the picker changes it live. Audio plays on flip in this mode (not when the card appears). "Take quiz" passes `mode=en-to-ar`.
- **Icon font axes:** `flashcards-pill.js` rewrites the page's icon-font link to request the same variable axes as the home page.

## 7. Fonts (`theme.js`)

- Arabic text (`[lang="ar"]`, `[dir="rtl"]`, `.arabic`) is hidden until Noto Sans Arabic weights 400–800 load, up to 2.5 seconds, to stop flashes of the system fallback font. Arabic text without one of those attributes could still flash.
- Longer-term fix: self-host the Noto Sans Arabic font files.

## Known open items

- Anki audio import is still pending.
- iOS Silent-switch behavior is untested on a real iPhone.
- Study-guide vocabulary and transliterations need review.
- Most corrections cite generic sources; لوحة المفاتيح is uncertain.
- The scroll-up script for Area Studies could move into `area-studies.html` itself.
- The font-hiding fix and the SVG nav icons have not been confirmed on the deployed site, apart from Caleb's reports that the pill nav and flashcard tile icons now look right.
