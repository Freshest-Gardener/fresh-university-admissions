# Fresh TMUA — development workspace

Reserved directory for organising the existing TMUA course in a future release, alongside `ucat/`.

The live TMUA v0.7.9.4 implementation remains in the repository root (`index.html`, `fresh-app-v078.js`, `fresh-style-v078.css`, `tmua-timestamps.js`). No existing files have been moved, copied, or removed. This scaffold does not change live routes or local progress.

## Planned organisation

- `course/`: interactive lessons, logic and proof.
- `question-bank/`: original practice questions and worked solutions.
- `exam-studio/`: native mocks and historical answer workspaces.
- `video-solutions/`: historical video index and acknowledgements.
- `assets/`: TMUA-specific styles and visual assets.
- `analytics/`: performance tracking, adaptive practice and mistake notebook.

Before migrating the live implementation, verify routes, embedded playback, question IDs, and compatibility with existing browser storage.
