import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, X } from "lucide-react";
import type { CourseUnit } from "../data/course";
import {
  ONBOARDING_NOTE_LIMIT,
  buildLearningPath,
  goalOptions,
  minuteOptions,
  reasonOptions,
  selfLevelOptions,
  sourceOptions,
  type DailyMinutes,
  type LearningPath,
  type OnboardingGoal,
  type OnboardingProfile,
  type OnboardingReason,
  type OnboardingSource,
  type SelfLevel,
} from "../data/onboarding";
import "./path.css";

const QUESTION_COUNT = 5;

type Props = {
  units: CourseUnit[];
  initial?: OnboardingProfile | null;
  theme: string;
  onComplete: (profile: OnboardingProfile, path: LearningPath) => void;
  onClose?: () => void;
};

export default function OnboardingFlow({ units, initial, theme, onComplete, onClose }: Props) {
  const [step, setStep] = useState(initial ? 1 : 0);
  const [source, setSource] = useState<OnboardingSource | null>(initial?.source ?? null);
  const [goal, setGoal] = useState<OnboardingGoal | null>(initial?.goal ?? null);
  const [reason, setReason] = useState<OnboardingReason | null>(initial?.reason ?? null);
  const [note, setNote] = useState(initial?.note ?? "");
  const [selfLevel, setSelfLevel] = useState<SelfLevel | null>(initial?.selfLevel ?? null);
  const [minutes, setMinutes] = useState<DailyMinutes | null>(initial?.minutes ?? null);

  const draft: OnboardingProfile | null = source && goal && reason && selfLevel && minutes
    ? { version: 1, completedAt: new Date().toISOString(), source, goal, reason, note: note.trim().slice(0, ONBOARDING_NOTE_LIMIT), selfLevel, minutes }
    : null;
  const path = draft ? buildLearningPath(draft, units) : null;
  const canContinue = [Boolean(source), Boolean(goal), Boolean(reason), Boolean(selfLevel), Boolean(minutes)][step - 1] ?? false;

  const next = () => setStep(current => (current === QUESTION_COUNT ? QUESTION_COUNT + 1 : current + 1));
  const back = () => setStep(current => (current <= 1 ? 0 : current - 1));

  return (
    <div className="app-shell onboarding-shell" data-theme={theme} dir="rtl">
      <div className="onboarding-wrap">
        <header className="onboarding-top">
          <span className="onboarding-brand"><span className="brand-mark"><span>S</span><i /></span><span className="brand-name">Step <b>by Step</b></span></span>
          {onClose
            ? <button className="icon-button" onClick={onClose} aria-label="إغلاق"><X size={18} /></button>
            : <span className="onboarding-meta">٥ أسئلة · دقيقة واحدة</span>}
        </header>

        {step > 0 && <div className="onboarding-progress" aria-hidden="true">{Array.from({ length: QUESTION_COUNT }, (_, index) => <span key={index} className={index < Math.min(step, QUESTION_COUNT) ? "filled" : ""} />)}</div>}

        {step === 0 && (
          <section className="onboarding-card onboarding-welcome">
            <div className="onboarding-art" aria-hidden="true">
              <span className="art-node">A1</span><span className="art-line" />
              <span className="art-node active">A2</span><span className="art-line" />
              <span className="art-node">B1</span>
            </div>
            <span className="eyebrow">قبل ما نبدأ</span>
            <h1>عايزين نعرف ٣ حاجات عنك<br /><em>عشان المسار يبقى على مقاسك.</em></h1>
            <p>عرفتنا منين، عايز تتعلم إيه، وليه. مع سؤالين عن مستواك ووقتك — وبعدها بنبني لك مسار واضح بدل ما تلف في محتوى كتير.</p>
            <button className="primary-button onboarding-cta" onClick={() => setStep(1)}>يلا نبدأ <ArrowLeft size={18} /></button>
            <small className="onboarding-footnote">مش محتاج حساب، وإجاباتك بتتحفظ على جهازك بس.</small>
          </section>
        )}

        {step === 1 && (
          <Question
            index={1}
            title="عرفتنا منين؟"
            subtitle="عشان نعرف نوصل لناس زيك من نفس المكان، ومش بنشارك إجابتك مع حد."
          >
            <div className="onboarding-options">
              {sourceOptions.map(option => <Option key={option.id} selected={source === option.id} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setSource(option.id)} />)}
            </div>
          </Question>
        )}

        {step === 2 && (
          <Question index={2} title="إيه أكتر حاجة محتاج تتعلمها؟" subtitle="اختار اللي يوجعك أكتر دلوقتي. الباقي هييجي مع الوقت.">
            <div className="onboarding-options">
              {goalOptions.map(option => <Option key={option.id} selected={goal === option.id} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setGoal(option.id)} />)}
            </div>
          </Question>
        )}

        {step === 3 && (
          <Question index={3} title="وليه عايز تتعلمها؟" subtitle="السبب هو اللي بيخليك تكمل في اليوم اللي مش فيه مزاج. اختار الأقرب ليك.">
            <div className="onboarding-options">
              {reasonOptions.map(option => <Option key={option.id} selected={reason === option.id} emoji={option.emoji} label={option.label} hint={option.hint} onClick={() => setReason(option.id)} />)}
            </div>
            <div className="onboarding-note">
              <label htmlFor="onboarding-note">تحب تقول لنا أكتر؟ (اختياري)</label>
              <textarea id="onboarding-note" value={note} maxLength={ONBOARDING_NOTE_LIMIT} onChange={event => setNote(event.target.value)} placeholder="مثال: عندي مقابلة شغل الشهر الجاي ومحتاج أتكلم عن نفسي." />
              <small>بنحفظ الكلام ده مع مسارك عشان نفكرك بيه.</small>
            </div>
          </Question>
        )}

        {step === 4 && (
          <Question index={4} title="مستواك دلوقتي إيه؟" subtitle="اختار اللي يشبهك بصراحة. مش امتحان، ولو غلط تقدر تعدّله بعدين.">
            <div className="onboarding-options onboarding-options-levels">
              {selfLevelOptions.map(option => <Option key={option.id} selected={selfLevel === option.id} label={option.label} hint={option.hint} onClick={() => setSelfLevel(option.id)} />)}
            </div>
          </Question>
        )}

        {step === 5 && (
          <Question index={5} title="كام دقيقة تقدر تدّي كل يوم؟" subtitle="الاستمرار أهم من الكمية. اختار وقت تقدر عليه في اليوم العادي، مش في أحسن يوم.">
            <div className="onboarding-options onboarding-options-minutes">
              {minuteOptions.map(option => <Option key={option.minutes} selected={minutes === option.minutes} label={option.label} hint={option.hint} onClick={() => setMinutes(option.minutes)} />)}
            </div>
          </Question>
        )}

        {step === QUESTION_COUNT + 1 && path && draft && (
          <section className="onboarding-card onboarding-plan">
            <span className="eyebrow">خطتك جاهزة</span>
            <h1>أهلًا بيك من {sourceOptions.find(option => option.id === source)?.label} 👋</h1>
            <p className="onboarding-plan-summary">{path.summary}</p>
            <div className="onboarding-chips">
              <span><b dir="ltr">{path.level}</b> · {path.levelLabel}</span>
              <span><b>{path.minutes}</b> دقيقة يوميًا</span>
              <span>تركيز: <b>{path.focusSkill.titleAr}</b></span>
            </div>
            <p className="onboarding-focus-line">{path.focusLine}</p>
            {draft.note && <blockquote className="onboarding-quote">«{draft.note}»<small>محفوظ مع مسارك، وهنفكرك بيه في المراجعة.</small></blockquote>}
            <ol className="onboarding-steps">
              {path.steps.map((stepItem, index) => <li key={stepItem.unitId}><span>{index + 1}</span><div><b>{stepItem.title}</b><small dir="ltr">{stepItem.detail}</small></div></li>)}
            </ol>
            <button className="primary-button onboarding-cta" onClick={() => onComplete(draft, path)}>ابدأ مساري <ArrowLeft size={18} /></button>
            <button className="text-button onboarding-edit" onClick={() => setStep(1)}>عدّل الإجابات</button>
            <small className="onboarding-footnote"><CheckCircle2 size={13} /> المسار بيتبني من إجاباتك، وتقدر تغيّره في أي وقت من الرئيسية.</small>
          </section>
        )}

        {step > 0 && step <= QUESTION_COUNT && (
          <div className="onboarding-actions">
            <button className="back-button onboarding-back" onClick={back}><ArrowRight size={16} /> رجوع</button>
            <button className="primary-button" disabled={!canContinue} onClick={next}>{step === QUESTION_COUNT ? "شوف مساري" : "كمّل"} <ArrowLeft size={17} /></button>
          </div>
        )}
      </div>
    </div>
  );
}

function Question({ index, title, subtitle, children }: { index: number; title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="onboarding-card">
      <span className="eyebrow">سؤال {index} من {QUESTION_COUNT}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
    </section>
  );
}

function Option({ selected, emoji, label, hint, onClick }: { selected: boolean; emoji?: string; label: string; hint?: string; onClick: () => void }) {
  return (
    <button type="button" className={`onboarding-option ${selected ? "selected" : ""}`} aria-pressed={selected} onClick={onClick}>
      {emoji && <span className="onboarding-emoji" aria-hidden="true">{emoji}</span>}
      <span className="onboarding-option-copy"><b>{label}</b>{hint && <small>{hint}</small>}</span>
      {selected && <Check size={17} />}
    </button>
  );
}
