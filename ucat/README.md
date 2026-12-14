# Fresh UCAT — v0.8 development workspace

This directory reserves a separate home for UCAT within the existing Fresh University Admissions repository. The current TMUA website and its video index remain unchanged. This is a scaffold only: no UCAT course, questions, mock exams or live navigation have been added.

## Planned structure

- `course/` — original lessons and skills trainers for Verbal Reasoning, Decision Making, Quantitative Reasoning and Situational Judgement.
- `question-bank/` — original practice items, generators, worked explanations and validation metadata.
- `exam-studio/` — timed sectional and full mock exams, calculator and review tools.
- `assets/` — UCAT-specific interface styles, charts and visual assets.
- `analytics/` — future progress tracking, mistake notebook and adaptive practice.

The planned bank target is 10,000 original practice questions, not an existing inventory. Keep mock questions separate and validate content before publication. Use official UCAT specifications and appropriately licensed sources; do not copy proprietary question banks. Acknowledge reference providers without implying endorsement.

## Integration

The existing root `index.html` and TMUA runtime are not modified by this scaffold. When the UCAT workspace is ready, add its own entry point and connect it to the Fresh admissions navigation. Preserve existing TMUA URLs and progress data.
