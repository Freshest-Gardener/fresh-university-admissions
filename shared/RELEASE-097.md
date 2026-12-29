# Fresh Foundations · interactive mini-classes

- UCAT v0.9.7: eight chapters, six formative checks: evidence, quantifiers, sets, successive percentages, pacing, and professional judgement. All examples are original general educational practice.
- TMUA v0.7.9.5: nine chapters, seven checks: graph translations, discriminant, signs, coordinate rotation, tangent gradients, geometric sequences, implication and counterexample.
- Each course offers a chapter map, interactive controls or decision demonstrations, concise feedback, a recap, skip and replay. The intro never modifies submitted practice, mock statistics, or existing learning content. Only first-visit dismissal is stored on-device; saved UCAT sessions and direct TMUA exercise links bypass automatic opening.
- Keyboard navigation, Escape, mobile layout and reduced-motion styling are included. No new runtime libraries or external assets.
- Regression: `node shared/test-foundations097-dom.cjs`; historic UCAT suite: `node ucat/tools/test096.cjs`. Optional real-browser test: run a local static server at root and use `FRESH_TEST_URL=http://127.0.0.1:8766 node shared/test-foundations097.cjs` with Playwright and Chromium.
