import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, X } from "lucide-react";
import type { CourseUnit } from "../data/course";
import { topicById } from "../data/knowledge";
import {
  ONBOARDING_NOTE_LIMIT,
  ONBOARDING_QUESTION_COUNT,
  buildLearningPath,
  paceOptions,
  reasonOptions,
  selfLevelOptions,
  sourceOptions,
  startOptions,
  startingTopicOptions,
  subjectOptions,
  toggleChoice,
  type DailyMinutes,
  type LearningPath,
  type OnboardingProfile,
  type OnboardingReason,
  type OnboardingSource,
  type SelfLevel,
  type SubjectId,
} from "../data/onboarding";
import "./path.css";

const QUESTIONS = ONBOARDING_QUESTION_COUNT;
const PLAN_STEP = QUESTIONS + 1;

type Props = {
  units: CourseUnit[];
  initial?: OnboardingProfile | null;
  theme: string;
  onComplete: (profile: OnboardingProfile, path: LearningPath) => void;
  onClose?: () => void;
};

export default function OnboardingFlow({ units, initial, theme, onComplete, onClose }: Props) {
  const [step, setStep] = useState(initial ? 1 : 0);
  const [sources, setSources] = useState<OnboardingSource[]>(initial?.sources ?? []);
  const [subjects, setSubjects] = useState<SubjectId[]>(initial?.subjects ?? []);
  const [topics, setTopics] = useState<string[]>(initial?.topics ?? []);
  const [reasons, setReasons] = useState<OnboardingReason[]>(initial?.reasons ?? []);
  const [startFromBasics, setStartFromBasics] = useState<boolean | null>(initial ? initial.startFromBasics : null);
  const [selfLevel, setSelfLevel] = useState<SelfLevel | null>(initial?.selfLevel ?? null);
  const [minutes, setMinutes] = useState<DailyMinutes | null>(initial?.minutes ?? null);
  const [note, setNote] = useState(initial?.note ?? "");

  const ready = sources.length > 0 && subjects.length > 0 && reasons.length > 0 && startFromBasics !== null && selfLevel !== null && minutes !== null;
  const draft: OnboardingProfile | null = ready
    ? {
        version: 2,
        completedAt: new Date().toISOString(),
        sources,
        subjects,
        topics,
        reasons,
        note: note.trim().slice(0, ONBOARDING_NOTE_LIMIT),
        selfLevel: selfLevel as SelfLevel,
        minutes: minutes as DailyMinutes,
        startFromBasics: Boolean(startFromBasics),
      }
    : null;
  const path = draft ? buildLearningPath(draft, units) : null;
  const topicChoices = startingTopicOptions(subjects);
  const canContinue = [sources.length > 0, subjects.length > 0, true, startFromBasics !== null, reasons.length > 0, selfLevel !== null, minutes !== null][step - 1] ?? false;

  const next = () => setStep(current => (current >= QUESTIONS ? PLAN_STEP : current + 1));
  const back = () => setStep(current => (current <= 1 ? 0 : current - 1));

  function toggleSubject(id: SubjectId) {
    const nextSubjects = toggleChoice(subjects, id);
    setSubjects(nextSubjects);
    setTopics(current => current.filter(topicId => nextSubjects.includes(topicById(topicId)?.domainId as SubjectId)));
  }

  return (
    <div className="app-shell onboarding-shell" data-theme={theme} dir="rtl">
      <div className="onboarding-wrap">
        <header className="onboarding-top">
          <span className="onboarding-brand"><span className="brand-mark"><span>S</span><i /></span><span className="brand-name">Step <b>by Step</b></span></span>
          {onClose
            ? <button className="icon-button" onClick={onClose} aria-label="إغلاق"><X size={18} /></button>
            : <span className="onboarding-meta">{QUESTIONS} أسئلة · دقيقة واحدة</span>}
        </header>

        {step > 0 && <div className="onboarding-progress" aria-hidden="true">{Array.from({ length: QUESTIONS }, (_, index) => <span key={index} className={index < Math.min(step, QUESTIONS) ? "filled" : ""} />)}</div>}

        {step === 0 && (
          <section className="onboarding-card onboarding-welcome">
            <div className="onboarding-art" aria-hidden="true">
              <span className="art-node">A1</span><span className="art-line" />
              <span className="art-node active">A2</span><span className="art-line" />
              <span className="art-node">B1</span>
            </div>
            <span className="eyebrow">قبل ما نبدأ</span>
            <h1>٧ أسئلة صغيرة<br /><em>والمسار يبقى على مقاسك.</em></h1>
            <p>من فين عرفتنا، إيه اللي ناقصك، وليه دلوقتي. بعض الأسئلة فيها أكتر من اختيار، وبعضها أيوه ولا لأ — مفيش إجابة غلط، وكل حاجة قابلة للتغيير.</p>
            <button className="primary-button onboarding-cta" onClick={() => setStep(1)}>يلا نبدأ <ArrowLeft size={18} /></button>
            <small className="onboarding-footnote">مفيش حساب، والإجابات بتتحفظ على الجهاز بس.</small>
          </section>
        )}

        {step === 1 && (
          <Question index={1} title="من فين عرفتنا؟" subtitle="أكتر من اختيار مسموح. الإجابة بتفضل على جهازك." fun="سؤال خفيف، وبيساعدنا نوصل لناس زي حالك.">
            <div className="onboarding-options">
              {sourceOptions.map(option => <Option key={option.id} multi selected={sources.includes(option.id)} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setSources(current => toggleChoice(current, option.id))} />)}
            </div>
          </Question>
        )}

        {step === 2 && (
          <Question index={2} title="إيه اللي ناقصك؟" subtitle="كل اللي ينفعك دلوقتي — مش لازم اختيار واحد." fun="اختار براحتك، والمسار بيتظبط على اللي تختاره.">
            <div className="onboarding-options">
              {subjectOptions.map(option => <Option key={option.id} multi selected={subjects.includes(option.id)} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => toggleSubject(option.id)} />)}
            </div>
          </Question>
        )}

        {step === 3 && (
          <Question index={3} title="إيه أول محطة؟" subtitle="أول موضوع بس. اللي بعده بيتفتح لوحده." fun={topics.length ? `${topics.length} محطة مختارة` : "تقدر تسيبها فاضية ونبدأ من أول موضوع."}>
            <div className="onboarding-topics">
              {topicChoices.map(topic => {
                const selected = topics.includes(topic.id);
                return <button key={topic.id} type="button" className={`onboarding-topic ${selected ? "selected" : ""}`} aria-pressed={selected} onClick={() => setTopics(current => toggleChoice(current, topic.id))}>
                  <span>{topic.title}</span>
                  {selected ? <Check size={14} /> : <small>{topicById(topic.id)?.domainId === "languages" ? "إنجليزي" : "خريطة"}</small>}
                </button>;
              })}
            </div>
          </Question>
        )}

        {step === 4 && (
          <Question index={4} title="نبدأ من الأساسيات؟" subtitle="سؤال واحد، إجابة واحدة." fun="لو مش متأكد، الأساسيات أأمن بداية.">
            <div className="onboarding-options onboarding-binary">
              {startOptions.map(option => <Option key={option.label} selected={startFromBasics === option.value} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setStartFromBasics(option.value)} />)}
            </div>
          </Question>
        )}

        {step === 5 && (
          <Question index={5} title="ليه دلوقتي؟" subtitle="كل الأسباب اللي تنطبق. ده اللي هنفكرك بيه في اليوم الصعب." fun="السبب الواضح بيخلي الاستمرار أسهل.">
            <div className="onboarding-options">
              {reasonOptions.map(option => <Option key={option.id} multi selected={reasons.includes(option.id)} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setReasons(current => toggleChoice(current, option.id))} />)}
            </div>
            <div className="onboarding-note">
              <label htmlFor="onboarding-note">كلامك بكلماتك (اختياري)</label>
              <textarea id="onboarding-note" value={note} maxLength={ONBOARDING_NOTE_LIMIT} onChange={event => setNote(event.target.value)} placeholder="مثال: عندي مقابلة شغل الشهر الجاي." />
              <small>بيتحفظ مع المسار، وبيرجعلك في الرئيسية عشان تفتكر ليه بدأت.</small>
            </div>
          </Question>
        )}

        {step === 6 && (
          <Question index={6} title="المستوى الحالي؟" subtitle="تقدير سريع — مش امتحان." fun="التقدير بيحدد أول درس، وبيتغير بعدين.">
            <div className="onboarding-options">
              {selfLevelOptions.map(option => <Option key={option.id} selected={selfLevel === option.id} label={option.label} hint={option.hint} onClick={() => setSelfLevel(option.id)} />)}
            </div>
          </Question>
        )}

        {step === 7 && (
          <Question index={7} title="الوقت اليومي؟" subtitle="جلسة واحدة في اليوم — القريب من يومك العادي أفضل من الأحسن." fun="آخر سؤال 👌">
            <div className="onboarding-options onboarding-binary">
              {paceOptions.map(option => <Option key={option.minutes} selected={minutes === option.minutes} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setMinutes(option.minutes)} />)}
            </div>
          </Question>
        )}

        {step === PLAN_STEP && path && draft && (
          <section className="onboarding-card onboarding-plan">
            <span className="eyebrow">خطتك جاهزة</span>
            <h1>تمام — المسار اتبنى على إجاباتك ✨</h1>
            <p className="onboarding-plan-summary">{path.summary}</p>
            <div className="onboarding-chips">
              <span><b dir="ltr">{path.level}</b> · {path.levelLabel}</span>
              <span><b>{path.minutes}</b> دقيقة يوميًا</span>
              {path.subjectLabels.map(label => <span key={label}>{label}</span>)}
            </div>
            <p className="onboarding-focus-line">{path.focusLine}</p>
            {path.topics.length > 0 && <div className="onboarding-chips">{path.topics.map(topic => <span key={topic.id}>{topic.title}</span>)}</div>}
            {draft.note && <blockquote className="onboarding-quote">«{draft.note}»<small>محفوظ مع المسار، وبيرجعلك في الرئيسية.</small></blockquote>}
            <ol className="onboarding-steps">
              {path.steps.map((stepItem, index) => <li key={stepItem.unitId ?? stepItem.title}><span>{index + 1}</span><div><b>{stepItem.title}</b><small dir={stepItem.unitId ? "ltr" : "rtl"}>{stepItem.detail}</small></div></li>)}
            </ol>
            <button className="primary-button onboarding-cta" onClick={() => onComplete(draft, path)}>ابدأ المسار <ArrowLeft size={18} /></button>
            <button className="text-button onboarding-edit" onClick={() => setStep(1)}>تعديل الإجابات</button>
            <small className="onboarding-footnote"><CheckCircle2 size={13} /> المسار بيتغير في أي وقت من الرئيسية.</small>
          </section>
        )}

        {step > 0 && step <= QUESTIONS && (
          <div className="onboarding-actions">
            <button className="back-button onboarding-back" onClick={back}><ArrowRight size={16} /> رجوع</button>
            <button className="primary-button" disabled={!canContinue} onClick={next}>{step === QUESTIONS ? "شوف المسار" : "كمّل"} <ArrowLeft size={17} /></button>
          </div>
        )}
      </div>
    </div>
  );
}

function Question({ index, title, subtitle, fun, children }: { index: number; title: string; subtitle: string; fun?: string; children: React.ReactNode }) {
  return (
    <section className="onboarding-card">
      <span className="eyebrow">سؤال {index} من {QUESTIONS}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
      {fun && <p className="onboarding-fun">{fun}</p>}
    </section>
  );
}

function Option({ selected, multi, emoji, label, hint, onClick }: { selected: boolean; multi?: boolean; emoji?: string; label: string; hint?: string; onClick: () => void }) {
  return (
    <button type="button" className={`onboarding-option ${selected ? "selected" : ""} ${multi ? "multi" : ""}`} aria-pressed={selected} onClick={onClick}>
      {emoji && <span className="onboarding-emoji" aria-hidden="true">{emoji}</span>}
      <span className="onboarding-option-copy"><b>{label}</b>{hint && <small>{hint}</small>}</span>
      {selected ? <Check size={17} /> : multi ? <span className="option-box" aria-hidden="true" /> : null}
    </button>
  );
}
