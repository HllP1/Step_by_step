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

const units = [unit("a1-01", "A1"), unit("a2-01", "A2"), unit("a2-02", "A2"), unit("a2-03", "A2"), unit("a2-04", "A2"), unit("b1-01", "B1")];

const profile: OnboardingProfile = {
  version: 2,
  completedAt: "2026-12-22T00:00:00.000Z",
  sources: ["tiktok", "friend"],
  subjects: ["languages"],
  topics: [],
  reasons: ["career", "confidence"],
  note: "عندي مقابلة شغل",
  selfLevel: "basics",
  minutes: 20,
  startFromBasics: true,
};

describe("learner onboarding profile", () => {
  it("returns null until the learner finishes the opening questions", () => {
    expect(readOnboardingProfile(memoryStorage())).toBeNull();
  });

  it("ignores a stored record that does not answer the questions", () => {
    const storage = memoryStorage({ [ONBOARDING_STORAGE_KEY]: JSON.stringify({ sources: ["tiktok"] }) });
    expect(readOnboardingProfile(storage)).toBeNull();
  });

  it("round-trips every multiple choice and keeps the note bounded", () => {
    const storage = memoryStorage();
    writeOnboardingProfile(storage, profile);
    expect(readOnboardingProfile(storage)).toEqual(profile);
    writeOnboardingProfile(storage, { ...profile, note: "x".repeat(400) });
    expect(readOnboardingProfile(storage)?.note).toHaveLength(140);
  });

  it("keeps the plan of an older single-answer record", () => {
    const legacy = {
      version: 1, completedAt: "2026-12-20T00:00:00.000Z", source: "youtube", goal: "speaking",
      reason: "study", note: "ملاحظة", selfLevel: "new", minutes: 35,
    };
    const stored = readOnboardingProfile(memoryStorage({ [ONBOARDING_STORAGE_KEY]: JSON.stringify(legacy) }));
    expect(stored?.version).toBe(2);
    expect(stored?.sources).toEqual(["youtube"]);
    expect(stored?.subjects).toEqual(["languages"]);
    expect(stored?.reasons).toEqual(["study"]);
    expect(stored?.minutes).toBe(35);
    expect(stored?.startFromBasics).toBe(true);
  });

  it("builds a path from every answer, not just one", () => {
    const path = buildLearningPath(profile, units);
    expect(path.level).toBe("A2");
    expect(path.minutes).toBe(20);
    expect(path.includesEnglish).toBe(true);
    expect(path.subjectLabels).toEqual(["اللغات"]);
    expect(path.reasonLabels).toEqual(["فرصة شغل أحسن", "الثقة في النفس"]);
    expect(path.summary).toContain("A2");
    expect(path.summary).toContain("اللغات");
    expect(path.steps.map(step => step.unitId)).toEqual(["a2-01", "a2-02", "a2-03"]);
  });

  it("skips the first lesson when the learner does not want the basics", () => {
    const path = buildLearningPath({ ...profile, startFromBasics: false }, units);
    expect(path.steps[0].unitId).toBe("a2-02");
    expect(path.focusLine).toContain("الأساسيات");
  });

  it("builds a map path when the learner picked another subject", () => {
    const path = buildLearningPath({ ...profile, subjects: ["programming"], topics: ["prog-logic"], reasons: ["career"] }, units);
    expect(path.includesEnglish).toBe(false);
    expect(path.subjectLabels).toEqual(["البرمجة"]);
    expect(path.topics.map(topic => topic.id)).toEqual(["prog-logic"]);
    expect(path.steps[0].title).toBe("أساسيات البرمجة والمنطق");
    expect(path.summary).toContain("البرمجة");
  });
});
