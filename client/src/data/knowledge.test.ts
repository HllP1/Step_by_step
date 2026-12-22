import { describe, expect, it } from "vitest";
import { course } from "./course";
import {
  knowledgeDomains,
  learningTopics,
  prerequisitesOf,
  searchTopics,
  startingTopics,
  topicById,
  topicTrail,
  unlocksOf,
} from "./knowledge";

describe("knowledge graph", () => {
  it("links every topic to a known domain and every prerequisite to a real topic", () => {
    const domainIds = new Set(knowledgeDomains.map(domain => domain.id));
    const topicIds = new Set(learningTopics.map(topic => topic.id));
    for (const topic of learningTopics) {
      expect(domainIds.has(topic.domainId), `${topic.id} has an unknown domain`).toBe(true);
      for (const prerequisite of topic.prerequisites) {
        expect(topicIds.has(prerequisite), `${topic.id} requires unknown ${prerequisite}`).toBe(true);
      }
      expect(topic.resources.length, `${topic.id} needs a resource`).toBeGreaterThan(0);
    }
  });

  it("has no dependency cycle", () => {
    const visit = (id: string, trail: string[]) => {
      expect(trail.includes(id), `cycle at ${id}`).toBe(false);
      const topic = topicById(id);
      for (const prerequisite of topic?.prerequisites ?? []) visit(prerequisite, [...trail, id]);
    };
    for (const topic of learningTopics) visit(topic.id, []);
  });

  it("gives every domain a starting point", () => {
    for (const domain of knowledgeDomains) {
      expect(startingTopics(domain.id).length, `${domain.id} has no entry topic`).toBeGreaterThan(0);
    }
  });

  it("points English topics at lessons that exist in the course", () => {
    const unitIds = new Set(course.map(unit => unit.id));
    for (const topic of learningTopics.filter(item => item.unitIds?.length)) {
      for (const unitId of topic.unitIds ?? []) {
        expect(unitIds.has(unitId), `${topic.id} links missing lesson ${unitId}`).toBe(true);
      }
    }
  });

  it("finds topics in Arabic and English, ignoring alef spelling", () => {
    expect(searchTopics("جافاسكريبت").map(topic => topic.id)).toContain("prog-js");
    expect(searchTopics("react").map(topic => topic.id)).toContain("prog-react");
    expect(searchTopics("احتمالات").map(topic => topic.id)).toContain("math-probability");
    expect(searchTopics("احتمالات", "design")).toHaveLength(0);
  });

  it("builds a trail from the start topics to the chosen one", () => {
    const trail = topicTrail("data-ml").map(topic => topic.id);
    expect(trail.at(-1)).toBe("data-ml");
    expect(trail).toEqual(expect.arrayContaining(["data-python", "data-stats", "math-linear-algebra", "math-probability"]));
    expect(trail.indexOf("data-stats")).toBeLessThan(trail.indexOf("data-ml"));
  });

  it("shows what a topic unlocks and what it needs", () => {
    expect(prerequisitesOf("lang-daily-talk").map(topic => topic.id)).toEqual(["lang-core-grammar"]);
    expect(unlocksOf("prog-js").map(topic => topic.id)).toEqual(expect.arrayContaining(["prog-dom", "prog-react", "prog-node", "prog-ts"]));
  });
});
