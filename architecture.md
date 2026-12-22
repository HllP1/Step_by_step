# English Step — architecture and design

## Product architecture
- React 19 + Vite + TypeScript frontend from the managed Web starter; static runtime, no server, database, app account, or direct external LLM API needed. Optional lesson-specific prompts are copied by the learner and handed off to Claude, ChatGPT, or Gemini in a separate tab.
- Curriculum and answer key live in typed local data files. Browser progress and appearance preferences are stored under separate localStorage keys, so changing themes or resetting progress does not erase the other.
- A single-page dashboard uses three primary tabs: Home, Lessons, and Progress. Review and Guide are secondary actions inside Lessons. Appearance controls offer four color themes and Compact, Comfort, or Manual layout settings; the selected lesson and quiz state stay client-side.
- Production output is static. The PDF is a separate, authoritative study roadmap and includes the same level order and references.

## Visual direction
- Style options: playful language-learning notebook (0.07); restrained editorial workbook (0.06); arcade learning dashboard (0.05). Chosen: playful language-learning notebook.
- Design movement: contemporary educational editorial with friendly, tactile shapes; not a clone of Duolingo branding.
- Core principles: very clear next action; gentle gamification; short bilingual content; progress is visible without pressure.
- Color philosophy: warm paper background for calm reading, deep teal for trusted instruction, coral and lime for small reward accents, dark ink for contrast.
- Layout paradigm: a narrow lesson trail on mobile becomes a two-column dashboard on wider screens; one strong “continue” card rather than dense grids.
- Signature elements: level-colored progress trail; small XP badge; vocabulary cards with English-first examples and Arabic support.
- Interaction: every action yields immediate feedback; answered prompts advance to next step; timer offers a voluntary 25/5 focus block; streak rewards consistency but never locks content.
- Animation: short progress fill and button feedback; respect reduced-motion settings; no distracting looping motion.
- Typography: installed system sans fonts for Arabic/Latin fallback; large headings, readable 16px+ body, clear LTR English-example regions.
- Brand essence: a calm, Arabic-friendly English coach that turns a large goal into one small lesson at a time. Personality: patient, clear, practical.
- Voice: short, warm, direct. Example: “ابدأ بخطوة صغيرة.” / “Nice try. جرّب تاني.”
- Wordmark: a simple path-and-speech-bubble mark; do not imitate another language app's logo.
- Signature color: deep teal.

## Data flow
1. Load immutable course content and versioned learner state.
2. Select a level/unit/lesson, present one activity at a time.
3. Grade a multiple-choice item locally; show answer and Arabic reason.
4. Award XP once per completed lesson; update streak from local calendar date, review queue and last-active timestamp.
5. Save state after each event; provide export/import-free local reset in this first iteration.

## Safety and scope
- No app account, cloud backup, collection of voice recordings, API keys, or automatic reminders are implemented. AI handoff is user-initiated and copies only the selected lesson context.
- Speaking practice is self-recorded by the learner outside the app; the app provides a prompt and self-check rubric.
- The resource directory groups verified publisher, channel, book, and app links by learning skill and level. Links open the publisher or channel directly; users can follow current playlist order.
- Placement-test results are learner-provided: the app links to British Council's own tests and does not claim to take or validate a learner's score on their behalf.
