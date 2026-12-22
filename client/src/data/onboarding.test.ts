import { describe, expect, it } from "vitest";
import type { CourseUnit } from "./course";
import {
  ONBOARDING_STORAGE_KEY,
  buildLearningPath,
  readOnboardingProfile,
  writeOnboardingProfile,
  type OnboardingProfile,
} from "./onboarding";

function memoryStorage(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
  };
}

function unit(id: string, level: CourseUnit["level"]): CourseUnit {
  return {
    id, level, title: `درس ${id}`, titleEn: `Lesson ${id}`, goal: "هدف", grammar: "Grammar",
    explanation: "شرح", words: [["word", "كلمة"]], examples: ["Example."], question: "Question?",
    choices: ["a", "b", "c"], answer: 1, reason: "سبب", writing: "Write.", speaking: "Speak.", video: "https://example.com",
  };
}

const units = [unit("a1-01", "A1"), unit("a2-01", "A2"), unit("a2-02", "A2"), unit("a2-03", "A2"), unit("b1-01", "B1")];

const profile: OnboardingProfile = {
  version: 1,
  completedAt: "2026-12-22T00:00:00.000Z",
  source: "tiktok",
  goal: "speaking",
  reason: "career",
  note: "عايز أتكلم في الشغل",
  selfLevel: "basics",
  minutes: 20,
};

describe("learner onboarding profile", () => {
  it("returns null until the learner finishes the opening questions", () => {
    expect(readOnboardingProfile(memoryStorage())).toBeNull();
  });

  it("ignores a stored record that does not answer the questions", () => {
    const storage = memoryStorage({ [ONBOARDING_STORAGE_KEY]: JSON.stringify({ goal: "speaking" }) });
    expect(readOnboardingProfile(storage)).toBeNull();
  });

  it("round-trips the answers and keeps the free-text note bounded", () => {
    const storage = memoryStorage();
    writeOnboardingProfile(storage, profile);
    expect(readOnboardingProfile(storage)).toEqual(profile);
    writeOnboardingProfile(storage, { ...profile, note: "x".repeat(400) });
    expect(readOnboardingProfile(storage)?.note).toHaveLength(140);
  });

  it("builds a path from the learner's own level, goal, reason and time", () => {
    const path = buildLearningPath(profile, units);
    expect(path.level).toBe("A2");
    expect(path.minutes).toBe(20);
    expect(path.goalLabel).toBe("أتكلم بثقة");
    expect(path.focusSkill.id).toBe("speaking");
    expect(path.summary).toContain("A2");
    expect(path.summary).toContain("التحدث");
    expect(path.steps.map(step => step.unitId)).toEqual(["a2-01", "a2-02", "a2-03"]);
  });

  it("starts beginners at A1 and points a work goal at writing", () => {
    const path = buildLearningPath({ ...profile, selfLevel: "new", goal: "work", minutes: 10 }, units);
    expect(path.level).toBe("A1");
    expect(path.focusSkill.id).toBe("writing");
    expect(path.steps[0].unitId).toBe("a1-01");
  });
});
