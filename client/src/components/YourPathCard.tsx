import { ArrowLeft, Sparkles } from "lucide-react";
import type { LearningPath, OnboardingProfile } from "../data/onboarding";
import { sourceOptions } from "../data/onboarding";
import "./path.css";

type Props = {
  profile: OnboardingProfile;
  path: LearningPath;
  nextUnitTitle: string;
  onStart: () => void;
  onEdit: () => void;
};

export default function YourPathCard({ profile, path, nextUnitTitle, onStart, onEdit }: Props) {
  const sourceLabel = sourceOptions.find(option => option.id === profile.source)?.label;
  return (
    <section className="card path-card">
      <div className="path-head">
        <div>
          <span className="eyebrow"><Sparkles size={12} /> مسارك المخصص</span>
          <h2>{path.goalLabel} · {path.reasonLabel}</h2>
        </div>
        <button className="text-button" onClick={onEdit}>عدّل مسارك</button>
      </div>
      <p className="path-line">{path.summary}{sourceLabel ? ` وصلتنا من ${sourceLabel}.` : ""}</p>
      <div className="path-chips">
        <span>يبدأ من <b dir="ltr">{path.level}</b></span>
        <span><b>{path.minutes}</b> دقيقة يوميًا</span>
        <span>تركيز: <b>{path.focusSkill.titleAr}</b></span>
      </div>
      <div className="path-next">
        <span>خطوتك الجاية: <b>{nextUnitTitle}</b></span>
        <button className="primary-button" onClick={onStart}>ابدأ دلوقتي <ArrowLeft size={17} /></button>
      </div>
    </section>
  );
}
