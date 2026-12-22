export type LearningDomain = {
  id: string;
  title: string;
  titleAr: string;
  kind: string;
};

export type CurriculumFramework = {
  id: string;
  name: string;
  domainId: string;
  descriptionAr: string;
};

export type CourseLevel<TLevel extends string = string> = {
  id: TLevel;
  title: string;
  titleAr: string;
  descriptionAr: string;
  order: number;
};

export type LearningSkill = {
  id: string;
  title: string;
  titleAr: string;
};

export type CourseResource = {
  id: string;
  title: string;
  detail: string;
  url: string;
  tag: string;
  category: "assessment" | "skill-practice" | "video" | "app" | "practice";
  skillIds?: string[];
  levelIds?: string[];
};

export type CourseBook = {
  id: string;
  title: string;
  level: string;
  detail: string;
  url: string;
  linkText: string;
};

export type CourseActivity =
  | { id: string; courseId: string; unitId: string; type: "multiple-choice"; skillId: string; prompt: string; choices: string[]; correctChoiceIndex: number; feedback: string }
  | { id: string; courseId: string; unitId: string; type: "vocabulary-card"; skillId: string; front: string; back: string }
  | { id: string; courseId: string; unitId: string; type: "listening"; skillId: string; prompt: string; sourceUrl: string }
  | { id: string; courseId: string; unitId: string; type: "writing" | "speaking"; skillId: string; prompt: string };

export type CoursePack<TUnit, TLevel extends string = string> = {
  id: string;
  version: number;
  domain: LearningDomain;
  title: string;
  titleAr: string;
  uiLanguage: string;
  learningLanguage: string;
  framework: CurriculumFramework;
  levels: CourseLevel<TLevel>[];
  skills: LearningSkill[];
  units: TUnit[];
  activities: CourseActivity[];
  resources: CourseResource[];
  books: CourseBook[];
};

export type LearningEvent = {
  eventId: string;
  schemaVersion: 1;
  courseId: string;
  unitId: string;
  activityId: string;
  eventType: "answer_submitted" | "lesson_completed" | "placement_completed";
  occurredAt: string;
  skillId?: string;
  isCorrect?: boolean;
  selectedIndex?: number;
  score?: number;
  levelId?: string;
};

const MAX_RETAINED_EVENTS = 500;

export function appendLearningEvent(events: LearningEvent[], event: LearningEvent): LearningEvent[] {
  return [...events.slice(-(MAX_RETAINED_EVENTS - 1)), event];
}

export function createLearningEventId(): string {
  return `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}
