import type { CourseUnit, LevelId } from "./course";

export type OnboardingSource = "tiktok" | "instagram" | "facebook" | "youtube" | "friend" | "search" | "teacher" | "other";
export type OnboardingGoal = "speaking" | "travel" | "work" | "exams" | "media" | "basics";
export type OnboardingReason = "career" | "study" | "travel" | "family" | "confidence" | "daily";
export type SelfLevel = "new" | "basics" | "conversational" | "intermediate";
export type DailyMinutes = 10 | 20 | 35 | 45;

export type OnboardingProfile = {
  version: 1;
  completedAt: string;
  source: OnboardingSource;
  goal: OnboardingGoal;
  reason: OnboardingReason;
  note: string;
  selfLevel: SelfLevel;
  minutes: DailyMinutes;
};

export const ONBOARDING_STORAGE_KEY = "step-by-step:onboarding:v1";
export const ONBOARDING_NOTE_LIMIT = 140;

export const sourceOptions: { id: OnboardingSource; label: string; hint: string; emoji: string }[] = [
  { id: "tiktok", label: "تيك توك", hint: "فيديو قصير", emoji: "🎬" },
  { id: "instagram", label: "إنستجرام", hint: "ريلز أو ستوري", emoji: "📸" },
  { id: "facebook", label: "فيسبوك", hint: "بوست أو جروب", emoji: "👥" },
  { id: "youtube", label: "يوتيوب", hint: "فيديو شرح", emoji: "▶️" },
  { id: "friend", label: "صاحب أو قريب", hint: "حد رشّحلنا", emoji: "🤝" },
  { id: "search", label: "بحث على جوجل", hint: "دورت بنفسك", emoji: "🔎" },
  { id: "teacher", label: "مدرس أو كورس", hint: "عن طريق الدراسة", emoji: "🎓" },
  { id: "other", label: "حاجة تانية", hint: "مش من القائمة", emoji: "✨" },
];

export const goalOptions: { id: OnboardingGoal; label: string; hint: string; emoji: string }[] = [
  { id: "speaking", label: "أتكلم بثقة", hint: "محادثات يومية من غير خوف", emoji: "🗣️" },
  { id: "travel", label: "أسافر وأتعامل", hint: "مطار، فندق، مطاعم", emoji: "✈️" },
  { id: "work", label: "الشغل والكارير", hint: "إيميلات واجتماعات ومقابلات", emoji: "💼" },
  { id: "exams", label: "امتحانات ودراسة", hint: "مدرسة، جامعة، آيلتس", emoji: "📝" },
  { id: "media", label: "أفهم الأفلام والمسلسلات", hint: "من غير ترجمة", emoji: "🎧" },
  { id: "basics", label: "أبني الأساس من الأول", hint: "قواعد ومفردات", emoji: "🧱" },
];

export const reasonOptions: { id: OnboardingReason; label: string; hint: string; emoji: string }[] = [
  { id: "career", label: "فرصة شغل أحسن", hint: "مقابلة أو ترقية", emoji: "🚀" },
  { id: "study", label: "دراسة أو منحة", hint: "جامعة أو سفر للتعلم", emoji: "🎓" },
  { id: "travel", label: "سفرة قريبة", hint: "هسافر قريب", emoji: "🧳" },
  { id: "family", label: "أهلي أو شريك حياتي", hint: "عايز أفهم وأرد", emoji: "🏠" },
  { id: "confidence", label: "ثقتي في نفسي", hint: "أتكلم من غير توتر", emoji: "🌱" },
  { id: "daily", label: "استخدام يومي بسيط", hint: "مشاهدة، قراءة، تصفح", emoji: "☀️" },
];

export const selfLevelOptions: { id: SelfLevel; label: string; hint: string }[] = [
  { id: "new", label: "مبتدئ خالص", hint: "ببدأ من الصفر" },
  { id: "basics", label: "أعرف أساسيات", hint: "كلمات وجمل بسيطة" },
  { id: "conversational", label: "بتكلم شوية", hint: "أفهم وأرد ببطء" },
  { id: "intermediate", label: "مستواي متوسط", hint: "محتاج أتحسن وأثبت" },
];

export const minuteOptions: { minutes: DailyMinutes; label: string; hint: string }[] = [
  { minutes: 10, label: "١٠ دقايق", hint: "بداية خفيفة" },
  { minutes: 20, label: "٢٠ دقيقة", hint: "إيقاع ثابت" },
  { minutes: 35, label: "٣٥ دقيقة", hint: "الهدف الموصى به" },
  { minutes: 45, label: "٤٥ دقيقة", hint: "لو عندك وقت" },
];

const LEVEL_BY_SELF: Record<SelfLevel, LevelId> = { new: "A1", basics: "A2", conversational: "B1", intermediate: "B2" };

const LEVEL_LABEL: Record<LevelId, string> = { A1: "المبتدئ", A2: "الأساسي", B1: "المتوسط", B2: "فوق المتوسط" };

const FOCUS_BY_GOAL: Record<OnboardingGoal, { id: string; title: string; titleAr: string; line: string }> = {
  speaking: { id: "speaking", title: "Speaking", titleAr: "التحدث", line: "كل درس فيه جزء كلام تقوله بصوتك، ومش هنستعجل عليك." },
  travel: { id: "vocabulary", title: "Vocabulary", titleAr: "مفردات المواقف", line: "هنركز على كلمات الموقف: المطار، الفندق، الأكل، والاتجاهات." },
  work: { id: "writing", title: "Writing", titleAr: "الكتابة العملية", line: "هنركز على إيميل قصير، رسالة، وتقديم نفسك في اجتماع." },
  exams: { id: "reading", title: "Reading", titleAr: "القراءة", line: "هنركز على القراءة والقواعد اللي بتتكرر في الامتحانات." },
  media: { id: "listening", title: "Listening", titleAr: "الاستماع", line: "هنركز على الاستماع: الفكرة العامة الأول، بعدها التفاصيل." },
  basics: { id: "grammar", title: "Grammar", titleAr: "القواعد", line: "هنبني القاعدة من الأول: جملة صحيحة قصيرة أهم من كلام كثير غلط." },
};

const REASON_LABEL: Record<OnboardingReason, string> = {
  career: "عشان فرصة شغل أحسن",
  study: "عشان الدراسة والمنح",
  travel: "عشان سفرة قريبة",
  family: "عشان أهلك أو شريكك",
  confidence: "عشان ثقتك في نفسك",
  daily: "عشان استخدامك اليومي",
};

export type LearningPath = {
  level: LevelId;
  levelLabel: string;
  minutes: DailyMinutes;
  goalLabel: string;
  reasonLabel: string;
  focusSkill: { id: string; title: string; titleAr: string };
  focusLine: string;
  summary: string;
  steps: { title: string; detail: string; unitId: string }[];
};

export function readOnboardingProfile(storage: Pick<Storage, "getItem">): OnboardingProfile | null {
  try {
    const raw = storage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<OnboardingProfile>;
    const valid =
      sourceOptions.some(option => option.id === value.source) &&
      goalOptions.some(option => option.id === value.goal) &&
      reasonOptions.some(option => option.id === value.reason) &&
      selfLevelOptions.some(option => option.id === value.selfLevel) &&
      minuteOptions.some(option => option.minutes === value.minutes);
    if (!valid) return null;
    return {
      version: 1,
      completedAt: typeof value.completedAt === "string" ? value.completedAt : new Date().toISOString(),
      source: value.source as OnboardingSource,
      goal: value.goal as OnboardingGoal,
      reason: value.reason as OnboardingReason,
      note: typeof value.note === "string" ? value.note.slice(0, ONBOARDING_NOTE_LIMIT) : "",
      selfLevel: value.selfLevel as SelfLevel,
      minutes: value.minutes as DailyMinutes,
    };
  } catch {
    return null;
  }
}

export function writeOnboardingProfile(storage: Pick<Storage, "setItem">, profile: OnboardingProfile): void {
  storage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify({ ...profile, version: 1 }));
}

export function buildLearningPath(profile: OnboardingProfile, units: CourseUnit[]): LearningPath {
  const level = LEVEL_BY_SELF[profile.selfLevel];
  const goal = goalOptions.find(option => option.id === profile.goal) ?? goalOptions[0];
  const reason = reasonOptions.find(option => option.id === profile.reason) ?? reasonOptions[0];
  const focus = FOCUS_BY_GOAL[profile.goal];
  const levelUnits = units.filter(unit => unit.level === level);
  const steps = (levelUnits.length ? levelUnits : units).slice(0, 3).map(unit => ({
    title: unit.title,
    detail: unit.grammar,
    unitId: unit.id,
  }));
  return {
    level,
    levelLabel: LEVEL_LABEL[level],
    minutes: profile.minutes,
    goalLabel: goal.label,
    reasonLabel: reason.label,
    focusSkill: { id: focus.id, title: focus.title, titleAr: focus.titleAr },
    focusLine: focus.line,
    summary: `بنبدأ من ${level} · ${LEVEL_LABEL[level]}، ونركز على ${focus.titleAr} — ${REASON_LABEL[profile.reason]}.`,
    steps,
  };
}
