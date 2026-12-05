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
