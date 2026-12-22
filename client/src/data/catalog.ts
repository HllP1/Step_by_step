import { course, levelInfo, type CourseUnit, type LevelId } from "./course";
import { englishBooks, englishResources } from "./english-resources";
import type { CourseActivity, CoursePack, LearningDomain, LearningSkill } from "./platform";

export const languagesDomain: LearningDomain = {
  id: "languages",
  title: "Languages",
  titleAr: "اللغات",
  kind: "language-learning",
};

const englishSkills: LearningSkill[] = [
  { id: "grammar", title: "Grammar", titleAr: "القواعد" },
  { id: "vocabulary", title: "Vocabulary", titleAr: "المفردات" },
  { id: "listening", title: "Listening", titleAr: "الاستماع" },
  { id: "reading", title: "Reading", titleAr: "القراءة" },
  { id: "writing", title: "Writing", titleAr: "الكتابة" },
  { id: "speaking", title: "Speaking", titleAr: "التحدث" },
];

function activitiesFor(unit: CourseUnit, courseId: string): CourseActivity[] {
  return [
    {
      id: `${unit.id}-quiz`, courseId, unitId: unit.id, type: "multiple-choice", skillId: "grammar",
      prompt: unit.question, choices: unit.choices, correctChoiceIndex: unit.answer, feedback: unit.reason,
    },
    ...unit.words.map(([front, back], index): CourseActivity => ({
      id: `${unit.id}-vocab-${index + 1}`, courseId, unitId: unit.id, type: "vocabulary-card",
      skillId: "vocabulary", front, back,
    })),
    {
      id: `${unit.id}-listening`, courseId, unitId: unit.id, type: "listening", skillId: "listening",
      prompt: "اسمع الفيديو مرة للفكرة العامة، ثم مرة ثانية للكلمات والتعبيرات.", sourceUrl: unit.video,
    },
    { id: `${unit.id}-writing`, courseId, unitId: unit.id, type: "writing", skillId: "writing", prompt: unit.writing },
    { id: `${unit.id}-speaking`, courseId, unitId: unit.id, type: "speaking", skillId: "speaking", prompt: unit.speaking },
  ];
}

export const englishCoursePack: CoursePack<CourseUnit, LevelId> = {
  id: "english-cefr-a1-b2",
  version: 1,
  domain: languagesDomain,
  title: "English · CEFR A1–B2",
  titleAr: "الإنجليزي من A1 إلى B2",
  uiLanguage: "ar-EG",
  learningLanguage: "en",
  framework: {
    id: "cefr",
    name: "Common European Framework of Reference for Languages",
    domainId: languagesDomain.id,
    descriptionAr: "إطار مرجعي لمستويات اللغة من المبتدئ إلى المتقدم.",
  },
  levels: (["A1", "A2", "B1", "B2"] as LevelId[]).map((id, order) => ({
    id,
    title: id,
    titleAr: levelInfo[id].title,
    descriptionAr: levelInfo[id].description,
    order,
  })),
  skills: englishSkills,
  units: course,
  activities: course.flatMap(unit => activitiesFor(unit, "english-cefr-a1-b2")),
  resources: englishResources,
  books: englishBooks,
};

export const courseCatalog = [englishCoursePack];

export const learningCatalog = {
  domains: [languagesDomain],
  frameworks: [englishCoursePack.framework],
  courses: courseCatalog,
};
