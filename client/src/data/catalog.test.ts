import { describe, expect, it } from "vitest";
import { englishCoursePack, learningCatalog } from "./catalog";

describe("English course pack", () => {
  it("keeps the full A1–B2 lesson path and organized levels", () => {
    expect(learningCatalog.courses).toHaveLength(1);
    expect(englishCoursePack.levels.map(level => level.id)).toEqual(["A1", "A2", "B1", "B2"]);
    expect(englishCoursePack.units).toHaveLength(32);
    for (const level of englishCoursePack.levels) {
      expect(englishCoursePack.units.filter(unit => unit.level === level.id)).toHaveLength(8);
    }
  });

  it("has complete quiz, vocabulary, listening, writing, and speaking activities for every lesson", () => {
    for (const unit of englishCoursePack.units) {
      const activities = englishCoursePack.activities.filter(activity => activity.unitId === unit.id);
      expect(unit.words).toHaveLength(5);
      expect(unit.examples.length).toBeGreaterThanOrEqual(2);
      expect(activities.filter(activity => activity.type === "multiple-choice")).toHaveLength(1);
      expect(activities.filter(activity => activity.type === "vocabulary-card")).toHaveLength(5);
      expect(activities.filter(activity => activity.type === "listening")).toHaveLength(1);
      expect(activities.filter(activity => activity.type === "writing")).toHaveLength(1);
      expect(activities.filter(activity => activity.type === "speaking")).toHaveLength(1);
    }
    expect(new Set(englishCoursePack.activities.map(activity => activity.id)).size).toBe(englishCoursePack.activities.length);
  });

  it("keeps English skills, books, and resource records categorized and linkable", () => {
    expect(englishCoursePack.skills.map(skill => skill.id)).toEqual(expect.arrayContaining(["grammar", "vocabulary", "listening", "reading", "writing", "speaking"]));
    expect(englishCoursePack.books.length).toBeGreaterThanOrEqual(3);
    expect(englishCoursePack.resources.length).toBeGreaterThanOrEqual(15);
    for (const resource of englishCoursePack.resources) expect(resource.url).toMatch(/^https:\/\//);
    expect(englishCoursePack.resources.some(resource => resource.id === "bc-web-placement")).toBe(true);
    expect(englishCoursePack.resources.some(resource => resource.id === "zamerican-course-order")).toBe(true);
  });
});
