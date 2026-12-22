import { describe, expect, it } from "vitest";
import { appendLearningEvent, type LearningEvent } from "./platform";
import { LEGACY_ENGLISH_PROGRESS_KEY, progressStorageKey, readProgress, writeProgress } from "./progress";

function memoryStorage(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
  };
}

describe("course-scoped learner progress", () => {
  it("migrates old English progress without resetting XP, lessons, or review items", () => {
    const oldRecord = { xp: 42, streak: 3, lastActive: "2026-12-20", completed: ["a1-01"], reviews: ["a1-02"], currentLevel: "A1", placementDone: true, placementScore: 2, dayMinutes: { "2026-12-20": 25 }, version: 1 };
    const storage = memoryStorage({ [LEGACY_ENGLISH_PROGRESS_KEY]: JSON.stringify(oldRecord) });
    const migrated = readProgress(storage, "english-cefr-a1-b2");
    expect(migrated).toMatchObject({ ...oldRecord, version: 2, learningEvents: [] });
    writeProgress(storage, "english-cefr-a1-b2", migrated);
    expect(JSON.parse(storage.getItem(progressStorageKey("english-cefr-a1-b2")) ?? "null")).toMatchObject({ xp: 42, completed: ["a1-01"], reviews: ["a1-02"], version: 2 });
  });

  it("does not apply English legacy state to a different future course", () => {
    const storage = memoryStorage({ [LEGACY_ENGLISH_PROGRESS_KEY]: JSON.stringify({ xp: 99, completed: ["a1-01"] }) });
    expect(readProgress(storage, "math-foundations").xp).toBe(0);
  });

  it("retains recent event history up to the storage cap", () => {
    const makeEvent = (index: number): LearningEvent => ({ eventId: `e${index}`, schemaVersion: 1, courseId: "english-cefr-a1-b2", unitId: "a1-01", activityId: "a1-01-quiz", eventType: "answer_submitted", occurredAt: new Date(index).toISOString(), selectedIndex: 0 });
    const events = Array.from({ length: 510 }, (_, index) => makeEvent(index));
    const kept = events.reduce((history, event) => appendLearningEvent(history, event), [] as LearningEvent[]);
    expect(kept).toHaveLength(500);
    expect(kept[0].eventId).toBe("e10");
    expect(kept.at(-1)?.eventId).toBe("e509");
  });
});
