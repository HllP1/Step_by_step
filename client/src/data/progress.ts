import type { LevelId } from "./course";
import type { LearningEvent } from "./platform";

export type ProgressState = {
  xp: number;
  streak: number;
  lastActive: string;
  completed: string[];
  reviews: string[];
  currentLevel: LevelId;
  placementDone: boolean;
  placementScore: number | null;
  dayMinutes: Record<string, number>;
  learningEvents: LearningEvent[];
  version: 2;
};

export const LEGACY_ENGLISH_PROGRESS_KEY = "english-step-progress-v1";
const ENGLISH_COURSE_ID = "english-cefr-a1-b2";
const LEVEL_IDS: LevelId[] = ["A1", "A2", "B1", "B2"];

export function progressStorageKey(courseId: string): string {
  return `step-by-step:progress:${courseId}:v2`;
}

export function createEmptyProgress(): ProgressState {
  return {
    xp: 0, streak: 0, lastActive: "", completed: [], reviews: [], currentLevel: "A2",
    placementDone: false, placementScore: null, dayMinutes: {}, learningEvents: [], version: 2,
  };
}

export function readProgress(storage: Pick<Storage, "getItem">, courseId: string): ProgressState {
  const fallback = createEmptyProgress();
  try {
    const raw = storage.getItem(progressStorageKey(courseId))
      ?? (courseId === ENGLISH_COURSE_ID ? storage.getItem(LEGACY_ENGLISH_PROGRESS_KEY) : null);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const currentLevel = LEVEL_IDS.includes(parsed.currentLevel as LevelId)
      ? parsed.currentLevel as LevelId
      : fallback.currentLevel;
    return {
      ...fallback,
      ...parsed,
      currentLevel,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      dayMinutes: parsed.dayMinutes && typeof parsed.dayMinutes === "object" ? parsed.dayMinutes : {},
      learningEvents: Array.isArray(parsed.learningEvents) ? parsed.learningEvents.slice(-500) : [],
      version: 2,
    };
  } catch {
    return fallback;
  }
}

export function writeProgress(storage: Pick<Storage, "setItem">, courseId: string, state: ProgressState): void {
  storage.setItem(progressStorageKey(courseId), JSON.stringify({ ...state, version: 2 }));
}
