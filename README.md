# Fresh University Admissions — starter
No dependencies or build steps. Open index.html in a browser. Upload all five files to your repository root. The app is a standalone static site using hash navigation, relative assets, and localStorage. For integration, your friend can copy the folder into Fresh and link to its index.html and merge the source directly. No API or accounts included. Indigo theme inspired by Fresh; exact visual parity has not been verified. If the host uses iframe storage restrictions, progress may not persist.

## Content editing
Edit content.js. Each exam has lessons, questions and papers. Copy an existing question object, give it a unique id, change topic, text, options, answer (zero-based: 0 is first option), and solution. For proof questions use options: [] and omit answer. Add papers as {title:'Paper title',url:'https://official-source.example/paper'} using real authorised URLs. Add lessons using title, body, check and answer. Course entries are examples; verify requirements by entry year. Do not reproduce copyrighted papers without permission.

## Limitations
Four original demonstration questions, four lessons, TMUA resource index (70 references, no hosted PDFs), three directory entries. Five-minute mini mock is not an authentic exam. STEP proofs use self-review; no automatic proof grading. No cross-device syncing. Direct source integration requested; the final merge has not been tested. Test in your browser before publishing.

## Integration handoff
Suggested destination in the main Fresh repository: subjects/admissions/. Copy the five files into that folder and add a navigation link to subjects/admissions/index.html. Do not overwrite root files. All app assets are relative; no build step or external dependencies. Keep the app on its own document to avoid global CSS or JavaScript conflicts. The localStorage key is fresh-admissions-v1; replace the storage adapter if the main project needs shared progress. No account or backend code is provided.

## v0.3 TMUA library
58 user-listed PMT resources and 12 additional official UAT-UK references. The index uses source-page text fragments, not direct PDF links. If the browser cannot jump to the named title, locate it manually on the source page. Source index titles were checked; individual PDFs were not opened or checked. Historical specifications are not current guidance. No copyrighted PDFs or question text are bundled. The original mini mock and original practice samples remain unchanged.
