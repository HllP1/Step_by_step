# GitHub Copilot instructions for Step by Step

## Product and architecture
- This is Step by Step, a mobile-friendly, browser-first learning platform. The current learner-facing course is English CEFR A1–B2, with Arabic (Egyptian-friendly) explanations and English practice.
- Read `requirements.md` and `architecture.md` before changing product behavior or data architecture.
- Keep the reusable platform model subject-agnostic. `client/src/data/platform.ts` owns shared domain, course-pack, activity, resource, and learning-event types; `client/src/data/catalog.ts` registers the English pack. Add another subject as a separate pack rather than hard-coding English assumptions into shared platform code.
- `client/src/data/course.ts` is the source for the existing 32 English lesson records. `client/src/data/english-resources.ts` owns the English resource and book shelf. `client/src/data/catalog.ts` composes those into typed course-pack activities. Keep these sources aligned and avoid duplicating curriculum or links in UI components.

## Learner data and privacy
- Progress and appearance are browser-local. `client/src/data/progress.ts` owns the course-scoped versioned progress format and legacy migration; preserve completed lessons, XP, streak, review items, and appearance preferences.
- Never reset, discard, or silently rename localStorage keys or change their schema without a backward-compatible migration and regression tests.
- Learning events are kept locally and bounded. Do not add remote learner analytics, accounts, voice uploads, external AI calls, or API keys unless explicitly requested.
- The in-app placement quiz is only a rough starting suggestion. Do not present it as an official British Council result; learners take official tests themselves.

## UI and learning experience
- Keep learner-facing explanations and interface copy in simple Egyptian-friendly Arabic; preserve right-to-left layout for Arabic and left-to-right direction for English examples and exercises.
- Maintain the existing responsive layout, keyboard-accessible controls, readable contrast, four themes, and Compact / Comfort / Manual appearance modes.
- Keep lessons small and actionable. Preserve the one-lesson-at-a-time flow, self-guided writing/speaking prompts, review queue, and voluntary 25-minute focus / 5-minute break timer unless the request explicitly changes them.
- Avoid new paid services, unnecessary dependencies, or a backend for this browser-only product.

## Changes and verification
- Make the smallest focused change that satisfies the request. For curriculum, storage, or progress logic, add or update tests under `client/src` and include regression coverage for migration or learner-data preservation where relevant.
- Before handing off, run `pnpm check`, `pnpm test`, and `pnpm build:static`; report any command that cannot be run or any unresolved failure.
- Review the final diff for accidental data loss, duplicated lesson/resource data, secrets, and unrelated generated files.
- Do not commit, push, merge, publish, or alter repository settings unless the user explicitly asks for that action. Keep generated outputs and local secrets out of Git.
