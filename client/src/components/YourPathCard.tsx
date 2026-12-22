import { ArrowLeft, Sparkles } from "lucide-react";
import type { LearningPath, OnboardingProfile } from "../data/onboarding";
import "./path.css";

type Props = {
  profile: OnboardingProfile;
  path: LearningPath;
  nextUnitTitle: string;
  onStart: () => void;
  onEdit: () => void;
};

export default function YourPathCard({ profile, path, nextUnitTitle, onStart, onEdit }: Props) {
  return (
    <section className="card path-card">
      <div className="path-head">
        <div>
          <span className="eyebrow"><Sparkles size={12} /> مسارك المخصص</span>
          <h2>{path.subjectLabels.join(" · ")}</h2>
        </div>
        <button className="text-button" onClick={onEdit}>تعديل المسار</button>
      </div>
      <p className="path-line">{path.summary}</p>
      {profile.note && <p className="path-note">«{profile.note}»</p>}
      <div className="path-chips">
        <span>يبدأ من <b dir="ltr">{path.level}</b></span>
        <span><b>{path.minutes}</b> دقيقة يوميًا</span>
        {path.reasonLabels.slice(0, 2).map(reason => <span key={reason}>{reason}</span>)}
      </div>
      <div className="path-next">
        <span>خطوتك الجاية: <b>{nextUnitTitle}</b></span>
        <button className="primary-button" onClick={onStart}>ابدأ دلوقتي <ArrowLeft size={17} /></button>
      </div>
    </section>
  );
}
