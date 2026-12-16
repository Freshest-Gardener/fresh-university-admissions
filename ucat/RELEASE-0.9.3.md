# Fresh UCAT v0.9.3 — exam interface

## Changes
- Independent exam-mode layout derived from the maintainer's screenshots: instruction and start-confirmation screens; 60/40 VR and SJT split, single-pane DM and QR; flag, navigator, previous/next and review.
- Existing native calculator is mounted in QR and DM, with memory, draggable window and keyboard operation. Alt+C opens it; Alt+N/P/F navigate or flag where available.
- Three colour schemes, keyboard-focus outlines, five-statement DM click/drag placement, five-option QR, native SVG bar charts and paired SJT responses.
- 120 maintainer-supplied items from Pasted text(6).txt (14 Dec 2026), adapted and recalculated: 40 sets/Venn, 40 numerical reasoning, 40 ratios/proportions. Two extra original draft SJT paired-response examples. Total 933 practice items (278 VR, 318 DM, 231 QR, 106 SJT), excluding the previous 20 mini-mock items.
- Retains prior TMUA, study notes, lecture references, bank search, bookmarks, mistake history and local storage keys. Adds one section-length practice simulation per section, drawn from the existing bank. These are not unseen or official mocks.

## Editorial corrections
Source Q6–10: applicant total changed from 180 to 200 to avoid a negative Venn region. Q17–18: outside all sets changed from 40 to 20 to make the counts consistent. Q21: minimum triple overlap is zero; explicit feasible allocation in rationale. Q42–45: recomputed clinic profits, weighted mean and minimum integer visits. Q60: corrected electricity cost to £1,220.10. Q82: corrected the partition and specified rounding. Q83: changed departures to 9 to ensure whole people; Q93: changed transfer count to 12 for whole people. Q84, Q115 and Q120: corrected missing options. All new items include rationales; contexts are rephrased, and medical arithmetic examples are recast as abstract/non-clinical exercises. DM multiple-choice items have four options; QR has five. Source questions are not claimed to be official UCAT papers.

## Checks
Executed all page scripts together against a lightweight simulated DOM, verified 933 distinct IDs and answer indices, all four section-length entry points, intro and start confirmation, timed explanation hiding, MCQ selection, flag/navigator, review/submission, five-statement DM placement, calculator opening/closing, SVG chart rendering, and paired SJT exact-answer mapping. Tested calculator 12 × 3 = 36. These checks are not a browser rendering, accessibility or independent educational validation audit. SJT explanations remain draft pending professional review; scoring is exact match, not official scaled scoring or partial-credit simulation.

## Manual browser smoke test before deployment
1. Open ucat/index.html through the existing site host; confirm 0.9.3 and 933 items.
2. Open each section in practice mode, test navigation and answer persistence between questions, colour schemes and desktop/mobile layout.
3. Test calculator mouse/keyboard operation, calculator drag, and multi-statement drag/drop; use the click or keyboard alternative.
4. Run a timed section, confirm explanations are hidden and the timer starts only after the confirmation screen; check review, submission and mistake notebook.
5. Confirm prior TMUA and dashboard links continue to work. No official question screenshots/passages are included.
