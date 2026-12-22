import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, Search, X } from "lucide-react";
import { course, type CourseUnit } from "../data/course";
import {
  domainById,
  knowledgeDomains,
  learningTopics,
  prerequisitesOf,
  searchTopics,
  topicById,
  topicLevelLabels,
  topicTrail,
  unlocksOf,
  type LearningTopic,
  type TopicResourceKind,
} from "../data/knowledge";
import AdSlot from "./AdSlot";
import "./explore.css";

const kindLabels: Record<TopicResourceKind, string> = {
  course: "كورس",
  article: "مقال",
  video: "فيديو",
  practice: "تدريب",
  book: "كتاب",
  docs: "توثيق",
};

export default function TopicExplorer({ onOpenLesson }: { onOpenLesson?: (unit: CourseUnit) => void }) {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = selectedId ? topicById(selectedId) : undefined;
  const results = useMemo(() => searchTopics(query, domain === "all" ? undefined : domain), [query, domain]);
  const grouped = domain === "all" && !query.trim();

  return (
    <section className="subpage explore-page">
      <div className="page-title">
        <span className="eyebrow">خريطة المعرفة</span>
        <h1>اتعلم أي حاجة، خطوة ورا خطوة</h1>
        <p>اختار موضوع، شوف إيه اللي محتاج تعرفه الأول، وابدأ من مصادر مجانية مرتبة بدل ما تدور من الصفر.</p>
      </div>

      <div className="explore-search">
        <Search size={17} />
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="ابحث عن موضوع… مثل React أو التفاضل" aria-label="ابحث عن موضوع" />
        {query && <button className="search-clear" onClick={() => setQuery("")} aria-label="مسح البحث"><X size={15} /></button>}
      </div>

      <div className="domain-chips" aria-label="المجالات">
        <button className={domain === "all" ? "domain-chip active" : "domain-chip"} aria-pressed={domain === "all"} onClick={() => { setDomain("all"); setSelectedId(null); }}>الكل <small>{learningTopics.length}</small></button>
        {knowledgeDomains.map(item => {
          const count = learningTopics.filter(topic => topic.domainId === item.id).length;
          return <button key={item.id} className={domain === item.id ? "domain-chip active" : "domain-chip"} aria-pressed={domain === item.id} onClick={() => { setDomain(item.id); setSelectedId(null); }}>{item.titleAr} <small>{count}</small></button>;
        })}
      </div>

      {selected
        ? <TopicDetail topic={selected} onSelect={setSelectedId} onBack={() => setSelectedId(null)} onOpenLesson={onOpenLesson} />
        : <div className="topic-results">
            {results.length === 0 && <div className="card empty-state"><h2>مفيش موضوع بالاسم ده</h2><p>جرّب كلمة أبسط، أو اختار مجال من فوق.</p></div>}
            {grouped
              ? knowledgeDomains.map(item => {
                  const topics = results.filter(topic => topic.domainId === item.id);
                  if (!topics.length) return null;
                  return <div className="topic-group" key={item.id}>
                    <div className="topic-group-head"><h2>{item.titleAr}</h2><small>{topics.length} موضوع</small></div>
                    <div className="topic-grid">{topics.map(topic => <TopicCard key={topic.id} topic={topic} onSelect={setSelectedId} />)}</div>
                  </div>;
                })
              : <div className="topic-grid">{results.map(topic => <TopicCard key={topic.id} topic={topic} onSelect={setSelectedId} />)}</div>}
          </div>}

      <AdSlot slot="explore" />
    </section>
  );
}

function TopicCard({ topic, onSelect }: { topic: LearningTopic; onSelect: (id: string) => void }) {
  const domain = domainById(topic.domainId);
  const unlocks = unlocksOf(topic.id).length;
  return (
    <button className="topic-card" onClick={() => onSelect(topic.id)}>
      <span className="topic-card-top">
        <span className={`topic-level ${topic.level}`}>{topicLevelLabels[topic.level]}</span>
        <span className="topic-domain">{domain?.titleAr}</span>
      </span>
      <b>{topic.title}</b>
      {topic.titleEn && <small className="ltr topic-en">{topic.titleEn}</small>}
      <p>{topic.summary}</p>
      <span className="topic-card-meta">
        {topic.prerequisites.length ? `${topic.prerequisites.length} متطلب قبله` : "تبدأ من هنا"} · {unlocks} بعده
        <ChevronLeft size={16} />
      </span>
    </button>
  );
}

function TopicDetail({ topic, onSelect, onBack, onOpenLesson }: { topic: LearningTopic; onSelect: (id: string) => void; onBack: () => void; onOpenLesson?: (unit: CourseUnit) => void }) {
  const domain = domainById(topic.domainId);
  const prerequisites = prerequisitesOf(topic.id);
  const unlocks = unlocksOf(topic.id);
  const trail = topicTrail(topic.id);
  const lesson = topic.unitIds?.map(id => course.find(unit => unit.id === id)).find((unit): unit is CourseUnit => Boolean(unit));

  return (
    <article className="card topic-detail">
      <button className="back-button" onClick={onBack}><ArrowRight size={16} /> رجوع للمواضيع</button>
      <span className="eyebrow">{domain?.titleAr} · {topicLevelLabels[topic.level]}</span>
      <h2>{topic.title}</h2>
      {topic.titleEn && <p className="ltr topic-en">{topic.titleEn}</p>}
      <p className="topic-summary">{topic.summary}</p>

      {trail.length > 1 && <div className="topic-trail">
        <b>المسار الكامل</b>
        <ol>{trail.map(item => <li key={item.id}><button className={item.id === topic.id ? "current" : ""} onClick={() => onSelect(item.id)}>{item.title}</button></li>)}</ol>
      </div>}

      <div className="topic-columns">
        <div>
          <b>محتاج تعرفه الأول</b>
          {prerequisites.length
            ? <div className="topic-links">{prerequisites.map(item => <button key={item.id} onClick={() => onSelect(item.id)}>{item.title}<ChevronLeft size={14} /></button>)}</div>
            : <p className="muted">مفيش — تقدر تبدأ من هنا على طول.</p>}
        </div>
        <div>
          <b>بعد ما تخلصه</b>
          {unlocks.length
            ? <div className="topic-links">{unlocks.map(item => <button key={item.id} onClick={() => onSelect(item.id)}>{item.title}<ChevronLeft size={14} /></button>)}</div>
            : <p className="muted">آخر خطوة في المسار ده حاليًا.</p>}
        </div>
      </div>

      <div className="topic-resources">
        <b>مصادر مجانية</b>
        <ul>{topic.resources.map(item => <li key={item.url}>
          <a href={item.url} target="_blank" rel="noreferrer">
            <span className="res-source">{item.source}</span>
            <span className="res-title">{item.title}</span>
            <small>{kindLabels[item.kind]}</small>
            <ArrowUpRight size={14} />
          </a>
        </li>)}</ul>
      </div>

      {lesson && onOpenLesson && <button className="primary-button topic-lesson" onClick={() => onOpenLesson(lesson)}><BookOpen size={17} /> افتح الدرس في المسار <ArrowLeft size={17} /></button>}
    </article>
  );
}
