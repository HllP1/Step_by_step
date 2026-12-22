# Step by Step — architecture and design

## Product architecture
- React 19 + Vite + TypeScript frontend from the managed Web starter; static runtime, no server, database, app account, or direct external LLM API needed. Optional lesson-specific prompts are copied by the learner and handed off to Claude, ChatGPT, or Gemini in a separate tab.
- The platform catalog separates learning domains, curriculum frameworks, levels, skills, course packs, activities, resources and learner events. English CEFR A1–B2 is the first pack; adding another subject should add its own data pack rather than change the platform's core model.
- The existing 32 English lessons remain the source for the pack's structured quiz, five vocabulary-card, listening, writing and speaking activities. Books and curated links are typed pack resources rather than UI literals.
- Progress is stored locally under a versioned, course-specific localStorage key. The English pack migrates the existing `english-step-progress-v1` record without deleting it; appearance remains separate and also migrates the former key. No remote learner profile or analytics is added.
- A single-page dashboard uses three primary tabs: Home, Lessons, and Progress. Review and Guide are secondary actions inside Lessons. Appearance controls offer four color themes and Compact, Comfort, or Manual layout settings; the selected lesson and quiz state stay client-side.
- Production output is static. The PDF is a separate, authoritative study roadmap and includes the same level order and references.
- A first visit runs a five-question onboarding (source, goal, reason, level, daily minutes) and stores the answers under `step-by-step:onboarding:v1`. `buildLearningPath` derives the starting level, focus skill, daily target and first three lessons from the same course pack; Home shows that plan and reopens the questions on request.
- A web app manifest, icons and a no-op service worker let the browser install the app to an Android or iOS home screen; the worker caches nothing, so every request still reaches the server.
- `client/src/data/knowledge.ts` holds the knowledge map: six domains and 54 topics with prerequisite edges, level tags and curated free resources. Helpers resolve prerequisites, unlocks, a topic trail and Arabic/English search; the Explore tab renders the map, and English topics link back to course units.
- Revenue comes from ad slots, never from learners: `AdSlot` renders a labelled placement and, when `client/src/data/ads.ts` holds a campaign for that slot, the campaign itself. Placements carry no tracking, so no consent banner is needed until a network is added.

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
- Brand essence: a calm, Arabic-friendly learning platform that turns a large goal into one small step at a time, starting with English. Personality: patient, clear, practical.
- Voice: short, warm, direct. Example: “ابدأ بخطوة صغيرة.” / “Nice try. جرّب تاني.”
- Wordmark: a simple path-and-speech-bubble mark; do not imitate another language app's logo.
- Signature color: deep teal.

## Data flow
1. Load the selected typed course pack and its versioned, course-scoped learner state.
2. Select a level/unit/lesson, present one activity at a time.
3. Grade a multiple-choice item locally; show answer and Arabic reason.
4. Award XP once per completed lesson; update streak from local calendar date, review queue and last-active timestamp.
5. Append quiz, completion and placement events to a bounded local history, then save state; provide a local reset without deleting another course's state or appearance settings.

## Safety and scope
- No app account, cloud backup, collection of voice recordings, API keys, or automatic reminders are implemented. AI handoff is user-initiated and copies only the selected lesson context.
- Speaking practice is self-recorded by the learner outside the app; the app provides a prompt and self-check rubric.
- The resource directory groups verified publisher, channel, book, and app links by learning skill and level. Links open the publisher or channel directly; users can follow current playlist order.
- Placement-test results are learner-provided: the app links to British Council's own tests and does not claim to take or validate a learner's score on their behalf.
