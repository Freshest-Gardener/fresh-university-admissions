# Fresh Admissions v0.7.9.4 — Complete historical video index

- All 320 question positions across the 16 historical TMUA papers (2016–2023) now have a supplied chapter or individual walkthrough reference. The 2018 Paper 2 R2Drew2 chapters complete the index. Mapping tests passed; live playback and deployment are not independently verified.
- Acknowledgements in Video Solutions credit [R2Drew2](https://www.youtube.com/@rtwodrew2), and link to [TMUA.co.uk](https://tmua.co.uk/) as a separate resource featured in his videos. No endorsement or ownership of the site is implied.
- MAT removed from the active admissions workspace; TMUA, UCAT and STEP remain. Historical source bundles remain for version history. Old MAT routes return to the admissions home page.
- The active entry point is `index.html`, loading `fresh-app-v078.js?v=0794` and `tmua-timestamps.js?v=0794`. No manual upload or new repository required for the existing Pages deployment.

---

# Fresh Admissions v0.7.6 — R2Drew2 video upgrade

- Adds R2Drew2 full-paper video references for all 16 published historical papers (2016–2023, Paper 1 and Paper 2), plus two community mock videos and the TMUA playlist.
- Retains 74 exact question references (40 timestamped positions, 34 individual Warwick videos). The remaining 246 historical question positions have full-paper fallback, not exact timestamps. Public chapter lists were not accessible; no new timestamps were fabricated.
- Embedded playback inside Fresh in both Video Solutions and submitted Historical Exam Studio review. For missing chapter times, the interface clearly labels the full-paper player as starting at the beginning.
- Local chapter editor accepts Q1 — 0:46 or 0:46 Q1, validates entries, stores them locally and exports JSON for later maintainer integration. Local additions do not automatically publish to GitHub or other devices.
- Retains 475 practice items, 60 native mock questions, historical answer sheets, mistake notebook, analytics and prior design. No official question text reproduced.
- Sources: R2Drew2 public channel https://www.youtube.com/@rtwodrew2 ; video links and paper mappings from direct YouTube search and https://tmua.examday.co.uk/papers ; individual Warwick references and Vantage chapters retained from earlier release. Each full-paper record has its source link in drew076.js. Third-party links and actual video playback not independently tested.
- Deploy all files to the existing repository root. index.html now loads fresh-app-v076.js and fresh-style-v076.css. No credentials or API key required. Old files may remain unreferenced.

# Fresh Admissions v0.7.5 — Expanded Digital Library

## Current release
- 475 original searchable practice items (151 retained + 324 new).
- 324 new items span 54 technique families, six parameterised variants per family; 18 new items per each of the 18 curriculum groups. Variants support targeted repetition rather than representing 324 different solution strategies.
- New practice items are labelled Advanced practice or Technique practice; prior elite problems retain their existing labels. Difficulty is editorial and not calibrated to official examinations.
- 60 separate native mock questions remain hidden until attempted; the 18 historical paper references, 360 answer positions and 74 indexed video references from v0.7.4 are retained. No new official question text or video timestamps were imported.
- Library topic-count buttons, broader aliases, searchable technique tags, 12/24/48 results per page, jump-to-page and newest-first sort. New questions are integrated into practice, bookmarks, notes, mistakes and analytics.
- Existing local-storage keys and question IDs unchanged. No account or backend needed.

## Deploy
Extract this ZIP and upload all files to the existing GitHub repository root, then commit to the Pages publishing branch. `index.html` loads `fresh-app-v075.js` and `fresh-style-v075.css`. The bundle is the deployable runtime; separate JS files are included for reference/maintenance, not loaded separately. Old version-specific files may remain in GitHub but are not referenced by this entry point.

## Verification
Chromium interaction tests on the assembled HTML, CSS and JS with simulated browser storage: 475 unique practice IDs; 324 new items; search, exact topic count, pagination, new question marking, bookmarks, mistake retry, historical and video routes. Browser navigation to file/hosted URLs was blocked by the environment; Safari, actual persistent browser storage, live GitHub deployment and video playback are unverified. The new answer formulas and option structure were checked during generation; no independent academic review of the entire bank has been performed.

---

## Previous release notes (historical)
# Fresh University Admissions v0.6.5 — Advanced-first native learning

Open `index.html` directly in Finder or serve the directory as a static site. No build command or backend is needed. For GitHub Pages upload every file at the repository root (including mastery.js). Existing URLs for TMUA papers/mock/studio and support now go to the native Exam Studio or proof guide. The previous studio.js is intentionally a stub so an old file is overwritten.

## Changes
- Default entry: advanced TMUA algebra, with 18 mastery lessons across the existing topic groups. Basic material is an optional closed refresher, and the challenge bank starts with advanced questions.
- Exam Studio: three original 20-question practice sets, each timed (75 minutes) or untimed. Questions, options, answer sheet, flags, result and worked solutions are displayed as HTML inside Fresh. Challenge Mock C is separate from lesson questions. Raw marks only, not official scaled TMUA scores. Difficulty is editorial and requires educator review.
- No PDF viewer or download required in the TMUA course, proof guide, question bank or tests. Legacy paper URLs route to native test selection rather than a PDF. Original official historical questions are not included; do not imply original mocks are official past papers.
- Existing video and timestamp features remain optional and use the original hosting services. On local files, YouTube links are offered rather than broken embeds; video playback and external source availability are not guaranteed.
- Local progress remains browser-based. Other exam sections remain starter-level sample content, not complete courses.

## Source references (not required to use the course)
- Official UAT-UK historical materials and specifications: https://esat-tmua.ac.uk/tmua-preparation-materials/
- Physics & Maths Tutor: https://www.physicsandmathstutor.com/admissions/tmua/
- University of Warwick TMUA support: https://warwick.ac.uk/fac/sci/maths/studywithus/ug/entrance-exams/tmua-support/
- YouTube preparation playlist: https://www.youtube.com/playlist?list=PL5cY5CwQvGSTTZ4y1wfjw5dpM84h0lL_X

No official paper PDFs or transcribed official questions are redistributed. Historical resource metadata remains in content.js for reference. Obtain permission before converting copyrighted papers into native questions.

## Integration
The project uses static HTML/CSS/JS and relative asset paths. Keep all files together; hash-based navigation works without special routing. Fresh integration and actual hosted video playback need testing. No secrets or student account system are included.

## v0.6.6
Unique runtime filenames fresh-app-v066.js and fresh-style-v066.css prevent reuse of older JS/CSS after the new HTML loads. Upload every file. The HTML uses the generated bundle; if editing individual source files, rebuild it by concatenating content.js, course.js, advanced.js, deep.js, challenge.js, mastery.js, elite.js, native.js, script.js in that order with semicolon separators. Native original practice, not official past papers. External video sources optional.

## v0.7 — Intelligent Practice and Digital Library
- The live page loads `fresh-app-v070.js` and `fresh-style-v070.css`. Upload all files in this ZIP to the repository root, including `library.js` and `additional.js`. Old unreferenced v066 assets may remain in GitHub without affecting the new page.
- Rebuild the bundle after editing source files: concatenate `content.js course.js advanced.js deep.js challenge.js mastery.js elite.js additional.js native.js library.js script.js` with semicolon separators, in that order. Copy `style.css` to `fresh-style-v070.css`.
- 85 original practice questions (13 new) plus three 20-question original mock sets. Native question library supports search, topic/difficulty/status filters, paging, and review. Unattempted mock items are hidden to prevent spoilers. The diagnostic and mastery checks reuse practice questions. No official historical papers are reproduced.
- Mistake notebook includes questions whose latest recorded attempt was wrong; correct retries remove them from the active list. The all-past-mistakes view retains history. Bookmarks, revision notes, chapter bookmarks and attempts stay in localStorage on the current browser/origin. Do not enter personal information. Browser storage may be cleared; no cloud sync.
- Adaptive practice uses a simple ranking of mistakes, unattempted items and topic accuracy. Performance reports raw accuracy and approximate timing, not official scores. Practice timing starts when cards are displayed; mock timing accumulates time with each question selected. No AI API or keys.
- Saved video chapter manager accepts individual YouTube URLs and mm:ss or hh:mm:ss; chapter links use t=seconds. Four direct Warwick question video references are added at their actual start (0:00). Specific internal timestamps for the playlist could not be verified; none are fabricated. Video playback depends on publisher/browser permissions. The original playlist and Warwick reference directory remain.
- Math content retains the existing Unicode notation and diagrams; a comprehensive LaTeX renderer, alternative solution bank, and larger independently reviewed question bank remain future improvements. Difficulty labels are editorial, not calibrated.
- Tested JavaScript syntax and assembled interface with Chromium using injected assets and a simulated localStorage. Tests covered practice marking, bookmark, note, mistake retry, diagnostic launch, timestamp link generation and old paper routing. Direct file URL and test-site navigation were blocked by the environment; actual Finder/Safari, GitHub Pages deployment and external video playback need testing. Existing v0.6.6 source used as the baseline, not a live GitHub write.

## v0.7.1 — Extended advanced curriculum and video index
- Start with `index.html` (references `fresh-app-v071.js` and `fresh-style-v071.css`). Upload **all 22 files** in the release ZIP to your existing repository root. Old version-specific assets are harmless when unreferenced.
- Adds 66 original learning sections with worked reasoning, checkpoints, two hints and 66 practice questions across all 18 TMUA topic groups. 54 are advanced reasoning sections and 12 are additional challenge sections; difficulty is editorial, not official or independently calibrated. The main searchable practice bank now holds 151 distinct IDs; three separate 20-question mock sets add 60 items. Optional prerequisite questions are not included in this total. Some techniques are enrichment rather than an exact official syllabus match.
- Search normalises case, whitespace and Unicode, matches multiple terms and searches question text, topic, solution, hints, options, difficulty, technique tags and common mathematical aliases. Clear filters resets the result count; unattempted mock items remain hidden. Notebook, bookmarks, timing, adaptive practice and local progress use the existing storage keys.
- Video Solutions now has year/paper/question controls and a 20-button question grid. 74 distinct indexed historical question references: 20 contributor-supplied 2021 Paper 1 chapters, 20 Vantage Admissions 2022 Paper 1 chapters, and 34 individual Warwick videos (all 2021 Paper 2, selected 2016/2018/2020 items). Missing questions show an explicit unavailable state. Historical videos are not attached to unrelated original practice questions. Embedded playback is opt-in; local Finder opens YouTube links at the selected timestamp. Direct media playback was not verified.
- Timestamp sources: contributor-provided https://www.youtube.com/watch?v=Pe2GLZIIfvg ; published chapter lists https://www.youtube.com/watch?v=quwc5O9SOTE and https://www.youtube.com/watch?v=Xe9qnNBt5cQ ; individual video references linked on https://warwick.ac.uk/fac/sci/maths/studywithus/ug/entrance-exams/tmua-support/ . No times are invented. No official exam questions or video media are copied.
- MathQuest-aligned layout: a 240px workspace sidebar, compact sticky header, warm graph-paper light theme, midnight dark theme, violet accent, 14px cards, responsive mobile menu and shared Fresh-style return header. Reference: https://github.com/206713-dotcom/fresh/blob/main/subjects/mathquest/css/app.css and https://github.com/206713-dotcom/fresh/blob/main/fresh-subject-header.css . Uses system typography and existing Unicode mathematical notation; full Inter/KaTeX integration is deferred. Freshly AI/accounts remain outside this static app.
- Build: concatenate `content.js course.js advanced.js deep.js challenge.js mastery.js elite.js additional.js expansion.js elite071.js search071.js native.js library.js videos071.js script.js shell071.js` in order with semicolon separators into `fresh-app-v071.js`; copy `style.css` to `fresh-style-v071.css`.
- Tests: JavaScript syntax; 151 distinct practice IDs, 60 mock questions, 74 video entries; Chromium with injected assembled HTML/CSS/JS and simulated localStorage: calculus/quartic/conditional probability/proof searches, no-result and filter reset, exact timestamp link generation, Warwick link generation, expanded algebra lesson, mistake recording and correct retry, native studio/legacy paper routing, theme and mobile menu. File URL navigation blocked by environment policy. Finder/Safari, GitHub Pages and actual third-party video playback not verified. Independent mathematical review is still needed before publication. No GitHub repository changed.

## v0.7.4
Historical answer workspace: 2016–2023 and early specimen, 18 references / 360 answer positions. Keys and URLs inherited from v0.6.1; not independently reverified. No copyrighted question text redistributed; use lawful original paper separately. Existing 74 video references retained; in-page playback button uses YouTube embed or publisher video. No new verified timestamps obtained. Local file playback and third-party embed availability not guaranteed. Original native mocks remain available. Historical scores saved separately in local browser storage.

## v0.7.7 — Video playback repair
- Standard YouTube embed with explicit HTTP(S) origin and strict-origin-when-cross-origin referrer policy, privacy-enhanced retry, IFrame API diagnostics (153, 101/150, 100 and other errors), no forced YouTube redirect. Local file previews do not launch a YouTube iframe; the hosted Fresh link retains year/paper/question. Browser privacy policies and publisher restrictions are outside the app’s control.
- Added 20 alternative Warwick MP4 links for 2021 Paper 1 from https://warwick.ac.uk/fac/sci/maths/studywithus/ug/entrance-exams/tmua-support/ (publisher links inspected; actual video bytes not tested). Existing 74 unique question positions and 16 full-paper mappings retained; 94 question-level source references including duplicates/alternatives. No new R2Drew2 chapters could be confirmed.
- TMUA has no 2000 papers: 2016–2023 + specimen in this app. STEP and MAT are still starter modules with no past paper lists; do not mislabel older STEP/MAT papers as TMUA.
- Upload all files to repository root. Test on HTTPS GitHub Pages, not Finder. No repository write performed.
- Source: https://developers.google.com/youtube/iframe_api_reference and https://support.google.com/youtube/answer/171780 ; official paper archive https://esat-tmua.ac.uk/tmua-preparation-materials/ .

- Tests: Chromium assembled HTML/JS injected at about:blank with simulated origin/storage/player events: exact timestamp 83 seconds, referrer attribute, origin URL construction, error 153 feedback, privacy retry, Warwick alternate, missing chapter full-paper playback, historical answer review, 475-question library and local-origin guard. Actual network navigation blocked by environment policy; no live media playback tested.

## v0.7.8 — independent playback repair
- Default YouTube playback now uses a plain official iframe without the IFrame JS API or extra startup scripts. Explicit strict-origin-when-cross-origin referrer policy, normal timestamp parameter, one active player at a time. No proxy, referrer spoofing or copied video files.
- Warwick individual publisher MP4s are preferred where available (including all of 2021); timestamped alternatives remain. Missing chapters remain full-paper references, not exact jumps. All 475 practice questions, 60 mock items and existing video metadata preserved.
- New `video-check.html` isolates a YouTube developer sample and selected TMUA video from the app. The sample and chosen clip have separate test controls, and no API loading. The app cannot read internal iframe errors in this mode; the test explains the displayed codes.
- The repository returned v0.6.6 when checked, so ensure the entire v0.7.8 release is committed to the root of the deployed branch. The header and `index.html` should say v0.7.8; `fresh-app-v078.js` must be loaded. Check GitHub Actions.
- To test the extracted folder locally on macOS, open Terminal, type `cd ` then drag the extracted folder into Terminal and press Return. Run `python3 -m http.server 8000 --bind 127.0.0.1`, then visit `http://localhost:8000/` in your browser. Python 3 must be installed. Stop with Control-C. This is a local-only HTTP server, not a public deployment. Do not double-click index.html to test YouTube.
- Official documentation: https://developers.google.com/youtube/terms/required-minimum-functionality and https://developers.google.com/youtube/player_parameters . Actual YouTube availability depends on publisher, browser and network. No live streaming or deployment verified.
