# Fresh UCAT 0.9.6 — staging release

## Mock browser
- Three full-length mock forms: 01 (preserved), 02 and 03. Each has 44 VR, 35 DM, 36 QR and 69 SJT items (184 items), using the existing per-section timers and instruction flow.
- Full mock identity is stored with each run and restored after save/resume. Review, history, flags, navigator and answer marking work with all three forms.
- Repetition is intentionally allowed between learning activities. Distinct question IDs are used in each full mock; content-level recurrence is permitted for revision.
- Mock 02 draws 184 selected questions from the new submissions. Mock 03 uses the three remaining selected VR questions, existing timed VR/DM/QR content and 69 revision items from the previously edited SJT practice bank. This is not a claim that all 368 items are newly authored.

## Inventory and editorial decisions
- 1,177 untimed practice items (including 41 selected SJT format drills), 859 entries in the timed bank (including 256 new timed entries), 17 section tests, three full mocks, 69 study notes.
- 187 selected new question entries: VR 47, DM 35, QR 36, SJT 69. The remaining 69 new timed entries are revision copies of previously edited SJT practice items.
- Two unambiguous answer-key errors in the latest DM batch corrected. Ambiguous single-choice puzzles, numerical items with incorrect keys/options, specialist clinical calculations, and unreviewed submissions are withheld. Repeated passage topics are not excluded merely because they recur.
- The new SJT form follows the supplied key for selected general professionalism scenarios. Some clinical detail was replaced with general educational context. SJT ratings remain provisional, not professionally calibrated and not medical or legal advice. The remaining submitted scenarios have not been added automatically; retain for later appropriate editorial review.
- New QR items have five answer options; extra distractors are independently authored and option order is varied while preserving the correct choice. Linked passage contexts are retained where feasible.

## QA
Run `node tools/test096.cjs` in the UCAT directory. The lightweight DOM test covers unique IDs, valid question schemas, three 184-item mock definitions, all three completion flows, save/resume, timers, flags, navigator, feedback, results history and learning navigation. This is not a real-browser/cross-device visual audit or independent professional calibration of SJT.

Status: locally built and tested. Not yet committed or deployed to GitHub Pages.

## Learning experience and performance (v0.9.6)
- 41 selected/adapted questions from the latest 100-item SJT submission: 1,177 untimed items total. Source numbering is retained in question IDs. Uncertain, over-specific and ambiguous items are withheld rather than presented as verified clinical guidance.
- SJT format lab on Overview and searchable collection in Digital Library. Native ranking interaction, feedback and notebook support; ranking is supplemental training rather than an official-format claim.
- New performance analytics: actual completed session history, section/mode filters, per-skill accuracy, unresolved and repeated errors, recommendations and exam mistake retries. Local browser storage only.
- Illustrative cognitive practice score estimate is a linear exact-match index based on up to three distinct full mocks. No official conversion, partial credit, SJT bands or calibrated forecast.
- Original animated cognitive-pathways introduction with replay, keyboard exit and reduced-motion support; no external visual or audio assets.
- Extended tests include ranking answer handling, score index, session logging, recommendations and notebook retries.
