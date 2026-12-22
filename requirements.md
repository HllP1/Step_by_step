# Step by Step — product requirements

## User and purpose
- Primary user: Arabic-speaking adult learner (Egyptian-friendly explanations), starting near A2 but needing a complete A1-to-B2 route.
- Product: Step by Step, a mobile-friendly browser-only learning platform, beginning with the English A1–B2 study path; no installation or app account is required. Not affiliated with Duolingo and not a replacement for a teacher.

## First visit
- Open with five short questions in simple Arabic: how the learner found us, what they need to learn, why, their current level, and how many minutes they can give each day.
- Turn those answers into a starting level, a focus skill, a daily target and the first three lessons; show that plan before the learner starts.
- Store the answers locally under their own versioned key and let the learner reopen and change them from Home at any time.
- The app installs from the browser to the Android or iOS home screen and opens full-screen from there.

## Learning experience
- Explain grammar and instructions in simple Arabic; keep all language practice and example sentences in English.
- Organize content progressively across CEFR A1, A2, B1 and B2.
- Each lesson has a goal, vocabulary, brief grammar explanation, examples, quick quiz, short writing or speaking prompt, and one-sentence review.
- Keep sessions in small blocks; default focus timer is 25 minutes followed by a 5-minute break. The learner's daily target is 30–40 minutes, with a short option for difficult days.
- Support spaced review, error tracking, weekly review and level checkpoint tests.

## Gamification and persistence
- Show XP, daily goal, streak, level path, completion state, and review items.
- Quizzes give immediate explanations; incorrect answers remain available for review.
- Persist progress locally in this browser with localStorage. No login, remote profile, payment, notification, or cross-device sync in this iteration.
- Include a reset-progress control with confirmation.
- Keep primary navigation to Home, Lessons, and Progress; put optional reviews and resource links inside Lessons.
- Offer optional AI handoff to Claude, ChatGPT, and Gemini by copying a lesson-specific prompt and opening the chosen service. Do not embed provider API keys or send learner data automatically in this version.

## Accessibility and interaction
- Responsive mobile-first layout; clear contrast, large tap targets, keyboard-accessible controls, reduced-motion preference.
- Arabic UI uses RTL; English examples remain LTR.
- Timer can be paused/reset; break reminder appears when the 25-minute focus period ends.

## Appearance and resources
- Provide Sage, Ocean, Lavender, and Sunrise color themes plus Compact, Comfort, and Manual layout modes.
- Manual mode exposes text size, content width, and spacing controls; appearance preferences persist separately from learning progress.
- Curate essential resources by skill and CEFR level, including grammar, listening, reading, writing, speaking, vocabulary, books, trusted video channels, and optional learning apps.
- Link the British Council's EnglishScore app and web placement test with an accurate note about what each assesses; a learner's official result must come from that learner's own test.

## Content model and expansion
- Organize content as reusable typed learning domains and course packs, with curriculum framework/levels, skill taxonomy, activities, resources and course-scoped learning events represented separately.
- English CEFR A1–B2 is the first full course pack. A knowledge map covers languages, programming, mathematics, data, design and business as topics with prerequisites, so the model stays subject-agnostic.
- Every topic lists what it needs first, what it unlocks, and two or more free resources; topics that map to a lesson open that lesson directly.
- Learners can search any topic in Arabic or English and filter by domain.
- Build structured activities from the existing lesson records and verify every lesson has a quiz, vocabulary cards, listening source, writing prompt and speaking prompt; keep the existing curriculum and links.
- Store learner progress locally under a versioned course-specific key. Migrate existing English progress and appearance settings without resetting XP, streaks, completed lessons, review items, or preferences.
- Record quiz answers, lesson completions and placement-test outcomes locally, with a bounded event history; no remote analytics or learner-data transmission is introduced.
- Display the Step by Step brand consistently in the app, browser metadata, route manifest and project documentation.

## Money
- The platform is free for learners: no subscription, paywall or paid unlock.
- Ad slots are the revenue source. Each slot is labelled «إعلان», carries no learner data or tracking, and shows its empty state until a sponsor is added in `client/src/data/ads.ts`.
- A third-party ad network added later needs its own consent banner and privacy note.

## Delivery
- Provide a separate PDF roadmap with the same curriculum sequence, level outcomes, reference books, verified YouTube/channel links, weekly rhythm, assessment and progress tools.
- Keep the web project unpublished unless the user requests publication.
