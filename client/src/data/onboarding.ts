import type { CourseUnit, LevelId } from "./course";
import { knowledgeDomains, learningTopics, topicById, type LearningTopic } from "./knowledge";

export type OnboardingSource = "tiktok" | "instagram" | "facebook" | "youtube" | "friend" | "search" | "teacher" | "other";
export type OnboardingReason = "career" | "study" | "travel" | "family" | "confidence" | "daily";
export type SelfLevel = "new" | "basics" | "conversational" | "intermediate";
export type DailyMinutes = 10 | 20 | 35 | 45;
export type SubjectId = "languages" | "programming" | "math" | "data" | "design" | "business";

export type OnboardingProfile = {
  version: 2;
  completedAt: string;
  sources: OnboardingSource[];
  subjects: SubjectId[];
  topics: string[];
  reasons: OnboardingReason[];
  note: string;
  selfLevel: SelfLevel;
  minutes: DailyMinutes;
  startFromBasics: boolean;
};

export const ONBOARDING_STORAGE_KEY = "step-by-step:onboarding:v1";
export const ONBOARDING_NOTE_LIMIT = 140;
export const ONBOARDING_QUESTION_COUNT = 7;

export const sourceOptions: { id: OnboardingSource; label: string; hint: string; emoji: string }[] = [
  { id: "tiktok", label: "تيك توك", hint: "فيديو قصير", emoji: "🎬" },
  { id: "instagram", label: "إنستجرام", hint: "ريلز أو ستوري", emoji: "📸" },
  { id: "facebook", label: "فيسبوك", hint: "بوست أو جروب", emoji: "👥" },
  { id: "youtube", label: "يوتيوب", hint: "فيديو شرح", emoji: "▶️" },
  { id: "friend", label: "صاحب أو قريب", hint: "حد رشّحلنا", emoji: "🤝" },
  { id: "search", label: "بحث على جوجل", hint: "بحث شخصي", emoji: "🔎" },
  { id: "teacher", label: "مدرس أو كورس", hint: "عن طريق الدراسة", emoji: "🎓" },
  { id: "other", label: "حاجة تانية", hint: "مش من القائمة", emoji: "✨" },
];

const subjectCopy: Record<SubjectId, { emoji: string; hint: string }> = {
  languages: { emoji: "🗣️", hint: "إنجليزي A1–B2 بدرس قصير كل يوم" },
  programming: { emoji: "💻", hint: "من أول سطر كود لحد واجهة شغالة" },
  math: { emoji: "📐", hint: "حساب وكسور للتفاضل والإحصاء" },
  data: { emoji: "📊", hint: "جداول وSQL وتحليل أرقام" },
  design: { emoji: "🎨", hint: "ألوان وتخطيط وتجربة استخدام" },
  business: { emoji: "📈", hint: "تسويق ومنتج وإدارة شغل" },
};

export const subjectOptions: { id: SubjectId; label: string; hint: string; emoji: string }[] = knowledgeDomains.map(domain => ({
  id: domain.id as SubjectId,
  label: domain.titleAr,
  ...subjectCopy[domain.id as SubjectId],
}));

export const reasonOptions: { id: OnboardingReason; label: string; hint: string; emoji: string }[] = [
  { id: "career", label: "فرصة شغل أحسن", hint: "مقابلة أو ترقية", emoji: "🚀" },
  { id: "study", label: "دراسة أو منحة", hint: "جامعة أو سفر للتعلم", emoji: "🎓" },
  { id: "travel", label: "سفرة قريبة", hint: "محطة أو مطار قريب", emoji: "🧳" },
  { id: "family", label: "أهل أو شريك حياة", hint: "فهم ورد أقرب", emoji: "🏠" },
  { id: "confidence", label: "الثقة في النفس", hint: "كلام من غير توتر", emoji: "🌱" },
  { id: "daily", label: "استخدام يومي بسيط", hint: "مشاهدة وقراءة وتصفح", emoji: "☀️" },
];

export const selfLevelOptions: { id: SelfLevel; label: string; hint: string }[] = [
  { id: "new", label: "مبتدئ خالص", hint: "البداية من الصفر" },
  { id: "basics", label: "أساسيات بسيطة", hint: "كلمات وجمل قصيرة" },
  { id: "conversational", label: "محادثة بسيطة", hint: "فهم ورد ببطء" },
  { id: "intermediate", label: "مستوى متوسط", hint: "محتاج تثبيت وثقة" },
];

// Two answers only: a short session or a longer one. Both are real daily targets.
export const paceOptions: { minutes: DailyMinutes; label: string; hint: string; emoji: string }[] = [
  { minutes: 20, label: "جلسة خفيفة", hint: "٢٠ دقيقة في اليوم", emoji: "🌱" },
  { minutes: 35, label: "جلسة أطول", hint: "٣٥ دقيقة في اليوم", emoji: "🔥" },
];

// The verification question: build from zero, or skip what is already known.
export const startOptions: { value: boolean; label: string; hint: string; emoji: string }[] = [
  { value: true, label: "من الأساسيات", hint: "نبني من الأول، خطوة صغيرة", emoji: "🧱" },
  { value: false, label: "من اللي أعرفه", hint: "نعدّي الأساسيات وندخل أسرع", emoji: "⏩" },
];

const LEVEL_BY_SELF: Record<SelfLevel, LevelId> = { new: "A1", basics: "A2", conversational: "B1", intermediate: "B2" };

const LEVEL_LABEL: Record<LevelId, string> = { A1: "المبتدئ", A2: "الأساسي", B1: "المتوسط", B2: "فوق المتوسط" };

export type LearningPath = {
  level: LevelId;
  levelLabel: string;
  minutes: DailyMinutes;
  subjectLabels: string[];
  reasonLabels: string[];
  includesEnglish: boolean;
  focusLine: string;
  summary: string;
  steps: { title: string; detail: string; unitId?: string }[];
  topics: { id: string; title: string }[];
};

const sourceIds = sourceOptions.map(option => option.id);
const subjectIds = subjectOptions.map(option => option.id);
const reasonIds = reasonOptions.map(option => option.id);
const selfLevelIds = selfLevelOptions.map(option => option.id);
const minuteValues = paceOptions.map(option => option.minutes);
const legacyMinuteValues: DailyMinutes[] = [10, 20, 35, 45];

export function toggleChoice<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter(item => item !== value) : [...list, value];
}

export function startingTopicOptions(subjects: SubjectId[]): LearningTopic[] {
  const pool = learningTopics.filter(topic => subjects.includes(topic.domainId as SubjectId));
  const start = pool.filter(topic => topic.level === "start");
  return start.length ? start : pool.slice(0, 6);
}

function pickIds<T extends string>(value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is T => typeof item === "string" && (allowed as readonly string[]).includes(item)))];
}

export function readOnboardingProfile(storage: Pick<Storage, "getItem">): OnboardingProfile | null {
  try {
    const raw = storage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<OnboardingProfile> & { source?: string; goal?: string; reason?: string; density?: string };
    const completedAt = typeof value.completedAt === "string" ? value.completedAt : new Date().toISOString();
    const note = typeof value.note === "string" ? value.note.slice(0, ONBOARDING_NOTE_LIMIT) : "";

    if (value.version === 2) {
      const selfLevel = selfLevelIds.includes(value.selfLevel as SelfLevel) ? value.selfLevel as SelfLevel : null;
      const minutes = legacyMinuteValues.includes(value.minutes as DailyMinutes) ? value.minutes as DailyMinutes : null;
      const sources = pickIds(value.sources, sourceIds);
      const subjects = pickIds(value.subjects, subjectIds);
      const reasons = pickIds(value.reasons, reasonIds);
      if (!selfLevel || !minutes || !sources.length || !subjects.length || !reasons.length) return null;
      return {
        version: 2,
        completedAt,
        sources,
        subjects,
        topics: pickIds(value.topics, learningTopics.map(topic => topic.id)),
        reasons,
        note,
        selfLevel,
        minutes,
        startFromBasics: value.startFromBasics !== false,
      };
    }

    // Older single-answer records keep their plan: the one answer becomes the first choice.
    const sources = pickIds([value.source], sourceIds);
    const reasons = pickIds([value.reason], reasonIds);
    const selfLevel = selfLevelIds.includes(value.selfLevel as SelfLevel) ? value.selfLevel as SelfLevel : null;
    const minutes = legacyMinuteValues.includes(value.minutes as DailyMinutes) ? value.minutes as DailyMinutes : null;
    if (!sources.length || !reasons.length || !selfLevel || !minutes) return null;
    return {
      version: 2,
      completedAt,
      sources,
      subjects: ["languages"],
      topics: [],
      reasons,
      note,
      selfLevel,
      minutes,
      startFromBasics: selfLevel === "new",
    };
  } catch {
    return null;
  }
}

export function writeOnboardingProfile(storage: Pick<Storage, "setItem">, profile: OnboardingProfile): void {
  storage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify({ ...profile, version: 2 }));
}

export function buildLearningPath(profile: OnboardingProfile, units: CourseUnit[]): LearningPath {
  const level = LEVEL_BY_SELF[profile.selfLevel];
  const subjectLabels = subjectOptions.filter(option => profile.subjects.includes(option.id)).map(option => option.label);
  const reasonLabels = reasonOptions.filter(option => profile.reasons.includes(option.id)).map(option => option.label);
  const includesEnglish = profile.subjects.includes("languages");
  const topics = profile.topics
    .map(id => topicById(id))
    .filter((topic): topic is LearningTopic => Boolean(topic))
    .map(topic => ({ id: topic.id, title: topic.title }));

  const levelUnits = units.filter(unit => unit.level === level);
  const pool = levelUnits.length ? levelUnits : units;
  const offset = profile.startFromBasics ? 0 : Math.max(0, Math.min(1, pool.length - 3));
  const englishSteps = includesEnglish
    ? pool.slice(offset, offset + 3).map(unit => ({ title: unit.title, detail: unit.grammar, unitId: unit.id }))
    : [];
  const mapSteps = topics
    .filter(topic => topicById(topic.id)?.domainId !== "languages")
    .map(topic => ({ title: topic.title, detail: topicById(topic.id)?.summary ?? "" }));
  const steps = [...englishSteps, ...mapSteps].slice(0, 4);
  const fallback = (steps.length ? steps : pool.slice(0, 3).map(unit => ({ title: unit.title, detail: unit.grammar, unitId: unit.id })));

  const subjectText = subjectLabels.join(" و ");
  const levelText = `${level} · ${LEVEL_LABEL[level]}`;
  const summary = includesEnglish
    ? `بنبدأ من ${levelText} في ${subjectText}${mapSteps.length ? `، والمسار المفتوح كمان: ${mapSteps.map(step => step.title).join("، ")}` : ""} — ${reasonLabels.join("، ")}.`
    : `المسار مفتوح على ${subjectText}${topics.length ? ` من ${topics[0].title}` : ""} — ${reasonLabels.join("، ")}.`;

  const focusLine = includesEnglish
    ? profile.startFromBasics
      ? "بنبدأ من الأساسيات: قاعدة واحدة، كلمات قليلة، وسؤال واحد — من غير استعجال."
      : "بنعدّي الأساسيات وندخل على اللي ينفعك بسرعة، ونرجع للأساس أول ما يحتاجه المسار."
    : "الخريطة بتمشي بالمتطلبات: أول موضوع من غير متطلبات، وبعده اللي بيفتحه.";

  return {
    level,
    levelLabel: LEVEL_LABEL[level],
    minutes: profile.minutes,
    subjectLabels,
    reasonLabels,
    includesEnglish,
    focusLine,
    summary,
    steps: fallback,
    topics,
  };
}
