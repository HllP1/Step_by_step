# Product requirements

## User and purpose
- Primary user: Arabic-speaking adult learner (Egyptian-friendly explanations), starting near A2 but needing a complete A1-to-B2 route.
- Product: a mobile-friendly browser-only web companion to the downloadable study guide; no installation or app account is required. Not affiliated with Duolingo and not a replacement for a teacher.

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

## Delivery
- Provide a separate PDF roadmap with the same curriculum sequence, level outcomes, reference books, verified YouTube/channel links, weekly rhythm, assessment and progress tools.
- Keep the web project unpublished unless the user requests publication.
