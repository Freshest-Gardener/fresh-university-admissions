# Fresh TMUA — v0.7.9.4

The active course and all existing source files are organised here. Open `index.html` (or the repository root, which redirects here). The active runtime is `fresh-app-v078.js`, the stylesheet is `assets/fresh-style-v078.css`, and the chapter overlay is `video-solutions/tmua-timestamps.js`. The runtime bundle and chapter overlay were moved without content changes; only HTML asset paths and root forwarding pages were changed.

- `course/`: original lesson and advanced source modules, including `course.js` and `advanced.js`.
- `question-bank/`: original question bank and library/search source modules.
- `exam-studio/`: historical archive and mock source modules.
- `video-solutions/`: timestamp overlay and video metadata.
- `assets/`: stylesheets.
- `runtime-source/`: shared shell and application source modules.
- `legacy/`: older versioned bundle and stylesheet.
- `analytics/`: reserved for future extraction of analytics from the current bundle.
- `video-check.html`: playback diagnostics.
- `RELEASE-NOTES.md`: preserved historical documentation; old paths in those notes describe earlier releases.

The separate source modules are retained for maintenance; they are not loaded individually by the active HTML. Do not assume concatenating them reproduces the latest runtime. UCAT and STEP starter content remains in the shared runtime until separate implementations are ready. No question IDs or localStorage keys were changed. GitHub Pages deployment and actual browser playback still require verification.
