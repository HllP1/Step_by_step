import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowUpRight, Award, BookOpen, CalendarDays, Check, CheckCircle2, Copy,
  ChevronLeft, CircleHelp, Clock3, Flame, GraduationCap, Headphones, Home as HomeIcon,
  Lightbulb, ListChecks, Pause, Play, RotateCcw, SlidersHorizontal, Sparkles, Target, Timer, Trophy,
  Volume2, X,
} from "lucide-react";
import { course, levelInfo, placementQuestions, type CourseUnit, type LevelId } from "../data/course";
import "./home.css";

type Tab = "home" | "learn" | "review" | "progress" | "guide";
type SavedState = {
  xp: number; streak: number; lastActive: string; completed: string[]; reviews: string[];
  currentLevel: LevelId; placementDone: boolean; placementScore: number | null;
  dayMinutes: Record<string, number>; version: number;
};
type ThemeId = "sage" | "ocean" | "lavender" | "sunrise";
type DensityMode = "comfort" | "compact" | "manual";
type AppearanceSettings = { theme: ThemeId; density: DensityMode; textScale: number; contentWidth: number; spacing: number };
const STORE_KEY = "english-step-progress-v1";
const APPEARANCE_KEY = "english-step-appearance-v1";
const DEFAULT_APPEARANCE: AppearanceSettings = { theme: "sage", density: "comfort", textScale: 1, contentWidth: 1160, spacing: 1 };
function loadAppearance(): AppearanceSettings {
  try {
    const value = JSON.parse(localStorage.getItem(APPEARANCE_KEY) ?? "null") as Partial<AppearanceSettings> | null;
    if (!value) return DEFAULT_APPEARANCE;
    const themes: ThemeId[] = ["sage", "ocean", "lavender", "sunrise"];
    const densities: DensityMode[] = ["comfort", "compact", "manual"];
    const bounded = (n: unknown, fallback: number, min: number, max: number) => typeof n === "number" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    return {
      theme: themes.includes(value.theme as ThemeId) ? value.theme as ThemeId : DEFAULT_APPEARANCE.theme,
      density: densities.includes(value.density as DensityMode) ? value.density as DensityMode : DEFAULT_APPEARANCE.density,
      textScale: bounded(value.textScale, 1, 0.9, 1.25),
      contentWidth: bounded(value.contentWidth, 1160, 820, 1360),
      spacing: bounded(value.spacing, 1, 0.75, 1.35),
    };
  } catch { return DEFAULT_APPEARANCE; }
}
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const emptyState: SavedState = {
  xp: 0, streak: 0, lastActive: "", completed: [], reviews: [], currentLevel: "A2",
  placementDone: false, placementScore: null, dayMinutes: {}, version: 1,
};
function loadState(): SavedState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return { ...emptyState, ...parsed, completed: parsed.completed ?? [], reviews: parsed.reviews ?? [], dayMinutes: parsed.dayMinutes ?? {} };
  } catch { return emptyState; }
}
function updateStreak(state: SavedState, day: string): SavedState {
  if (state.lastActive === day) return state;
  const prevDate = new Date(`${day}T12:00:00`);
  prevDate.setDate(prevDate.getDate()-1);
  const yesterday = `${prevDate.getFullYear()}-${String(prevDate.getMonth()+1).padStart(2,"0")}-${String(prevDate.getDate()).padStart(2,"0")}`;
  return { ...state, streak: state.lastActive === yesterday ? state.streak + 1 : 1, lastActive: day };
}
const levels: LevelId[] = ["A1","A2","B1","B2"];
const tabLabels: Record<Tab,string> = {home:"الرئيسية",learn:"اتعلّم",review:"مراجعة",progress:"تقدمي",guide:"الدليل"};
const youtubeSearch = "https://www.youtube.com/@bbclearningenglish";

export default function Home() {
  const [saved, setSaved] = useState<SavedState>(loadState);
  const [appearance, setAppearance] = useState<AppearanceSettings>(loadAppearance);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("home");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [lessonMode, setLessonMode] = useState<"lesson"|"review">("lesson");
  const [answer, setAnswer] = useState<number | null>(null);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [placementIndex, setPlacementIndex] = useState(0);
  const [placementAnswers, setPlacementAnswers] = useState<number[]>([]);
  const [placementResult, setPlacementResult] = useState<string | null>(null);
  const [timerMode, setTimerMode] = useState<"focus"|"break">("focus");
  const [seconds, setSeconds] = useState(25*60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerNotice, setTimerNotice] = useState("");

  useEffect(() => { try { localStorage.setItem(STORE_KEY, JSON.stringify(saved)); } catch { /* storage may be disabled */ } }, [saved]);
  useEffect(() => { try { localStorage.setItem(APPEARANCE_KEY, JSON.stringify(appearance)); } catch { /* storage may be disabled */ } }, [appearance]);
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSeconds(value => {
        if (value <= 1) {
          window.clearInterval(interval);
          setTimerRunning(false);
          if (timerMode === "focus") {
            const day = todayKey();
            setSaved(prev => {
              const next = updateStreak(prev, day);
              return {...next, dayMinutes:{...next.dayMinutes,[day]:(next.dayMinutes[day] ?? 0)+25}};
            });
            setTimerMode("break"); setTimerNotice("خلصت ٢٥ دقيقة تركيز. خُد راحة ٥ دقايق.");
            return 5*60;
          }
          setTimerMode("focus"); setTimerNotice("انتهت الراحة. ابدأ جولة تركيز جديدة وقت ما تحب.");
          return 25*60;
        }
        return value-1;
      });
    },1000);
    return () => window.clearInterval(interval);
  },[timerRunning,timerMode]);

  const activeUnit = useMemo(() => course.find(item => item.id === activeId) ?? null,[activeId]);
  const todayMinutes = saved.dayMinutes[todayKey()] ?? 0;
  const totalLessons = course.length;
  const completion = Math.round(saved.completed.length / totalLessons * 100);
  const nextUnit = course.find(item => item.level === saved.currentLevel && !saved.completed.includes(item.id)) ?? course.find(item => !saved.completed.includes(item.id)) ?? course[0];

  function openLesson(unit: CourseUnit, mode: "lesson"|"review" = "lesson") {
    setActiveId(unit.id); setLessonMode(mode); setAnswer(null); setTab(mode === "review" ? "review" : "learn");
  }
  function chooseAnswer(index: number) {
    if (!activeUnit || answer !== null) return;
    setAnswer(index);
    const correct = index === activeUnit.answer;
    setSaved(prev => {
      const reviews = correct && lessonMode === "review"
        ? prev.reviews.filter(id => id !== activeUnit.id)
        : !correct && !prev.reviews.includes(activeUnit.id) ? [...prev.reviews, activeUnit.id] : prev.reviews;
      return {...prev, xp:prev.xp+(correct ? 2 : 0), reviews};
    });
  }
  function finishLesson() {
    if (!activeUnit) return;
    const day = todayKey();
    setSaved(prev => {
      const next = updateStreak(prev, day);
      const alreadyDone = prev.completed.includes(activeUnit.id);
      return {
        ...next,
        xp: next.xp + (alreadyDone ? 0 : 10),
        completed: alreadyDone ? next.completed : [...next.completed, activeUnit.id],
        dayMinutes:{...next.dayMinutes,[day]:(next.dayMinutes[day] ?? 0)+(alreadyDone ? 0 : 5)},
      };
    });
    setActiveId(null); setAnswer(null); setTab("home");
  }
  function finishPlacement() {
    const score = placementAnswers.reduce((sum,value,index) => sum + (value === placementQuestions[index].answer ? 1 : 0),0);
    const recommended: LevelId = score <= 1 ? "A1" : score === 2 ? "A2" : score <= 4 ? "B1" : "B2";
    setSaved(prev => ({...prev,currentLevel:recommended,placementDone:true,placementScore:score}));
    setPlacementResult(recommended); setPlacementOpen(false); setPlacementIndex(0); setPlacementAnswers([]);
  }
  function resetProgress() {
    if (window.confirm("هتمسح النقاط والتقدم وسجل المراجعة من هذا الجهاز. متأكد؟")) {
      setSaved(emptyState); setActiveId(null); setAnswer(null); setPlacementResult(null); setTimerRunning(false); setTimerMode("focus"); setSeconds(25*60);
    }
  }
  const nav = [
    {id:"home" as const,icon:HomeIcon}, {id:"learn" as const,icon:BookOpen},
    {id:"progress" as const,icon:Trophy},
  ];
  const timeLabel = `${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;

  return (
    <div className="app-shell" dir="rtl" data-theme={appearance.theme} data-density={appearance.density} style={{"--layout-width": appearance.density === "manual" ? `${appearance.contentWidth}px` : "1160px", "--manual-space": appearance.density === "manual" ? appearance.spacing : appearance.density === "compact" ? 0.82 : 1, "--manual-text": appearance.textScale} as React.CSSProperties}>
      <header className="topbar">
        <button className="brand" onClick={() => {setTab("home");setActiveId(null);}} aria-label="العودة للرئيسية">
          <span className="brand-mark"><span>e</span><i /></span>
          <span className="brand-name">English <b>Step</b><small>خطوة كل يوم</small></span>
        </button>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {nav.map(item => <button key={item.id} className={tab===item.id && !activeUnit ? "nav-link active" : "nav-link"} onClick={() => {setActiveId(null);setTab(item.id);}}><item.icon size={17}/>{tabLabels[item.id]}</button>)}
        </nav>
        <button className="settings-toggle" onClick={() => setAppearanceOpen(true)} aria-label="إعدادات شكل التطبيق"><SlidersHorizontal size={17}/><span>شكل التطبيق</span></button>
        <div className="top-stats"><span className="xp-pill"><Sparkles size={15}/>{saved.xp} XP</span><span className="streak-pill"><Flame size={16}/>{saved.streak} يوم</span></div>
      </header>
      {appearanceOpen && <AppearancePanel appearance={appearance} onChange={changes => setAppearance(prev => ({...prev, ...changes}))} onClose={() => setAppearanceOpen(false)}/>}

      <main className="page-wrap">
        {placementOpen ? (
          <section className="placement-card card">
            <button className="icon-button close-placement" onClick={()=>setPlacementOpen(false)} aria-label="إغلاق"><X size={19}/></button>
            <span className="eyebrow">اختبار تحديد المستوى</span>
            <h1>خمس أسئلة صغيرة</h1>
            <p className="muted">جاوب بالإنجليزي. الاختبار اقتراح للبداية، مش امتحان نجاح أو رسوب.</p>
            <div className="progress-track"><span style={{width:`${(placementIndex+1)/placementQuestions.length*100}%`}}/></div>
            <div className="placement-step">السؤال {placementIndex+1} من {placementQuestions.length}</div>
            <h2 className="question-text ltr">{placementQuestions[placementIndex].q}</h2>
            <div className="answer-options">{placementQuestions[placementIndex].options.map((option,index)=><button key={option} className="answer-option ltr" onClick={()=>setPlacementAnswers(prev=>{const next=[...prev];next[placementIndex]=index;return next;})}><span className="option-dot">{String.fromCharCode(65+index)}</span>{option}{placementAnswers[placementIndex]===index&&<Check size={18}/>}</button>)}</div>
            <button className="primary-button" disabled={placementAnswers[placementIndex]===undefined} onClick={()=>placementIndex+1===placementQuestions.length?finishPlacement():setPlacementIndex(placementIndex+1)}>{placementIndex+1===placementQuestions.length?"اعرض اقتراح المستوى":"التالي"}<ChevronLeft size={18}/></button>
          </section>
        ) : activeUnit ? (
          <LessonView unit={activeUnit} mode={lessonMode} answer={answer} onAnswer={chooseAnswer} onFinish={finishLesson} onBack={()=>{setActiveId(null);setTab(lessonMode==="review"?"review":"learn");}} completed={saved.completed.includes(activeUnit.id)} />
        ) : (
          <>
            {tab === "home" && <>
              <section className="hero-panel">
                <div className="hero-copy">
                  <span className="eyebrow">مسارك من A1 إلى B2</span>
                  <h1>الإنجليزي بيتحسن<br/><em>خطوة صغيرة كل يوم.</em></h1>
                  <p>دروس قصيرة، تدريب واضح، ومراجعة ترجعلك الكلمات في وقتها.</p>
                  <div className="hero-actions"><button className="primary-button" onClick={()=>openLesson(nextUnit)}>كمّل درس النهارده <ArrowLeft size={18}/></button><button className="outline-button" onClick={()=>{setPlacementOpen(true);setPlacementResult(null);}}>اختبار تحديد المستوى <CircleHelp size={17}/></button></div>
                  {placementResult && <div className="recommendation"><CheckCircle2 size={16}/> اقتراح البداية: <b>{placementResult}</b> — تقدر تختار أي مستوى من الخريطة.</div>}
                </div>
                <div className="hero-art-wrap"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><img className="hero-art" src="/manus-storage/public/async-images/WoomCC1speeGR1npKmCPCe/image-1.webp" alt="دفتر وسماعات وبطاقات لتعلم الإنجليزية"/><div className="hero-sticker"><Sparkles size={15}/> learn a little</div></div>
              </section>
              <section className="stats-grid">
                <StatCard icon={<Flame/>} label="سلسلة الأيام" value={`${saved.streak} يوم`} note={saved.streak ? "استمر على راحتك" : "ابدأ أول يوم"} tone="coral"/>
                <StatCard icon={<Sparkles/>} label="النقاط" value={`${saved.xp} XP`} note="من الدروس والإجابات" tone="gold"/>
                <StatCard icon={<Clock3/>} label="وقت اليوم" value={`${todayMinutes} / 35 دقيقة`} note="الهدف اليومي" tone="blue"/>
                <StatCard icon={<Target/>} label="إكمال المسار" value={`${completion}%`} note={`${saved.completed.length} من ${totalLessons} درس`} tone="green"/>
              </section>
              <section className="dashboard-grid">
                <div className="card journey-card">
                  <div className="section-heading"><div><span className="eyebrow">خريطة التعلم</span><h2>اختار خطوتك الجاية</h2></div><button className="text-button" onClick={()=>setTab("learn")}>كل الدروس <ArrowLeft size={16}/></button></div>
                  <div className="level-path">{levels.map((level,index)=>{
                    const units=course.filter(item=>item.level===level); const done=units.filter(item=>saved.completed.includes(item.id)).length;
                    return <button className={`level-row ${levelInfo[level].color}`} key={level} onClick={()=>{setTab("learn");setActiveId(null);}}><span className="level-node">{done===units.length&&done>0?<Check size={18}/>:level}</span><span className="level-copy"><b>{level} · {levelInfo[level].title}</b><small>{levelInfo[level].description}</small><span className="mini-progress"><i style={{width:`${done/units.length*100}%`}}/></span></span><span className="level-count">{done}/{units.length}<ChevronLeft size={17}/></span></button>;
                  })}</div>
                </div>
                <FocusTimer mode={timerMode} label={timeLabel} running={timerRunning} notice={timerNotice} onStart={()=>{setTimerNotice("");setTimerRunning(true);}} onPause={()=>setTimerRunning(false)} onReset={()=>{setTimerRunning(false);setTimerMode("focus");setSeconds(25*60);setTimerNotice("");}}/>
              </section>
              <section className="card daily-card"><div className="daily-icon"><CalendarDays size={22}/></div><div className="daily-copy"><span className="eyebrow">هدف النهارده</span><h3>٣٥ دقيقة كفاية كبداية</h3><p>٥ مفردات · ١٠ استماع أو قراءة · ١٠ كتابة أو كلام · والباقي درس.</p></div><div className="daily-bar"><div><span>التقدم</span><b>{Math.min(todayMinutes,35)} / 35 دقيقة</b></div><div className="progress-track"><span style={{width:`${Math.min(todayMinutes/35*100,100)}%`}}/></div></div></section>
            </>}

            {tab === "learn" && <CourseMap completed={saved.completed} currentLevel={saved.currentLevel} onChoose={unit=>openLesson(unit)} onReview={()=>setTab("review")} onGuide={()=>setTab("guide")} />}
            {tab === "review" && <ReviewPanel ids={saved.reviews} onChoose={unit=>openLesson(unit,"review")} />}
            {tab === "progress" && <ProgressPanel saved={saved} onReset={resetProgress} />}
            {tab === "guide" && <GuidePanel />}
          </>
        )}
      </main>
      <footer className="footer-note">دليلك على مقاسك · <span>التقدم محفوظ على هذا الجهاز فقط</span></footer>
      <nav className="mobile-nav" aria-label="التنقل">
        {nav.map(item=><button key={item.id} className={tab===item.id&&!activeUnit?"mobile-link active":"mobile-link"} onClick={()=>{setActiveId(null);setTab(item.id);}}><item.icon size={19}/><span>{tabLabels[item.id]}</span></button>)}
      </nav>
    </div>
  );
}

function AppearancePanel({appearance,onChange,onClose}:{appearance:AppearanceSettings;onChange:(changes:Partial<AppearanceSettings>)=>void;onClose:()=>void}) {
  const themes: {id:ThemeId;name:string;color:string}[] = [
    {id:"sage",name:"نعناعي",color:"#2d7959"}, {id:"ocean",name:"بحري",color:"#367b96"},
    {id:"lavender",name:"لافندر",color:"#7765a8"}, {id:"sunrise",name:"دافئ",color:"#b56e48"},
  ];
  const modes: {id:DensityMode;name:string;detail:string}[] = [
    {id:"compact",name:"Compact",detail:"مساحات أقل ومحتوى أكثر"},
    {id:"comfort",name:"Comfort",detail:"المريح للقراءة — الوضع الافتراضي"},
    {id:"manual",name:"Manual",detail:"اضبط العرض والمسافات وحجم النص"},
  ];
  return <div className="appearance-backdrop" onClick={onClose}><section className="appearance-panel" role="dialog" aria-modal="true" aria-labelledby="appearance-title" onClick={event=>event.stopPropagation()}>
    <div className="appearance-heading"><div><span className="eyebrow">تخصيص الواجهة</span><h2 id="appearance-title">اختاري الشكل اللي يريحك</h2></div><button className="icon-button" onClick={onClose} aria-label="إغلاق الإعدادات"><X size={18}/></button></div>
    <div className="appearance-group"><b>ألوان الواجهة</b><div className="theme-choices">{themes.map(theme=><button key={theme.id} className={`theme-choice ${appearance.theme===theme.id?"selected":""}`} onClick={()=>onChange({theme:theme.id})} aria-pressed={appearance.theme===theme.id}><i style={{"--theme-swatch":theme.color} as React.CSSProperties}/>{theme.name}</button>)}</div></div>
    <div className="appearance-group"><b>مساحة العرض</b><div className="density-choices">{modes.map(mode=><button key={mode.id} className={`density-choice ${appearance.density===mode.id?"selected":""}`} onClick={()=>onChange({density:mode.id})} aria-pressed={appearance.density===mode.id}><strong>{mode.name}</strong><small>{mode.detail}</small></button>)}</div></div>
    {appearance.density==="manual"&&<div className="manual-controls">
      <label>حجم النص <span>{Math.round(appearance.textScale*100)}%</span><input type="range" min="0.9" max="1.25" step="0.05" value={appearance.textScale} onChange={event=>onChange({textScale:Number(event.target.value)})}/></label>
      <label>عرض المحتوى <span>{appearance.contentWidth}px</span><input type="range" min="820" max="1360" step="40" value={appearance.contentWidth} onChange={event=>onChange({contentWidth:Number(event.target.value)})}/></label>
      <label>المسافات <span>{Math.round(appearance.spacing*100)}%</span><input type="range" min="0.75" max="1.35" step="0.1" value={appearance.spacing} onChange={event=>onChange({spacing:Number(event.target.value)})}/></label>
    </div>}
    <p className="appearance-note">اختيارات الشكل محفوظة على هذا الجهاز، ومش هتمسح تقدمك الدراسي.</p>
    <button className="primary-button appearance-done" onClick={onClose}>تمام</button>
  </section></div>;
}

function StatCard({icon,label,value,note,tone}:{icon:React.ReactNode;label:string;value:string;note:string;tone:string}) {
  return <article className={`stat-card ${tone}`}><div className="stat-icon">{icon}</div><span className="stat-label">{label}</span><strong>{value}</strong><small>{note}</small></article>;
}

function FocusTimer({mode,label,running,notice,onStart,onPause,onReset}:{mode:"focus"|"break";label:string;running:boolean;notice:string;onStart:()=>void;onPause:()=>void;onReset:()=>void}) {
  return <section className="card timer-card"><div className="timer-head"><span className="timer-icon"><Timer size={20}/></span><span className="eyebrow">جلسة تركيز</span><button className="icon-button" onClick={onReset} aria-label="إعادة المؤقت"><RotateCcw size={16}/></button></div><h2>{mode==="focus"?"٢٥ دقيقة تركيز":"٥ دقايق راحة"}</h2><div className="timer-face">{label}</div><p>{notice || (mode==="focus"?"ركز في مهمة واحدة. بعد الجلسة هقولك ترتاح.":"قوم اتحرك واشرب مية، وبعدها ارجع براحتك.")}</p><div className="timer-controls">{running?<button className="primary-button" onClick={onPause}><Pause size={17}/> إيقاف مؤقت</button>:<button className="primary-button" onClick={onStart}><Play size={17}/> {mode==="focus"?"ابدأ التركيز":"ابدأ الراحة"}</button>}<span>25 / 5</span></div></section>;
}

function CourseMap({completed,currentLevel,onChoose,onReview,onGuide}:{completed:string[];currentLevel:LevelId;onChoose:(unit:CourseUnit)=>void;onReview:()=>void;onGuide:()=>void}) {
  return <section className="subpage"><div className="page-title"><span className="eyebrow">مسار كامل A1 → B2</span><h1>اختار درسًا واحدًا</h1><p>ابدأ من اقتراح المستوى، أو افتح المراجعة والمصادر عند الحاجة.</p></div><div className="course-shortcuts"><button onClick={onReview}><RotateCcw size={16}/> مراجعة الأخطاء</button><button onClick={onGuide}><BookOpen size={16}/> كتب وفيديوهات موثوقة</button></div>{levels.map(level=>{
    const items=course.filter(unit=>unit.level===level); const done=items.filter(unit=>completed.includes(unit.id)).length;
    return <div className={`card level-section ${levelInfo[level].color}`} key={level}><div className="level-section-head"><div className="level-badge">{level}</div><div><h2>{level} · {levelInfo[level].title}</h2><p>{levelInfo[level].description}</p></div><span className="level-count">{done}/{items.length}</span></div><div className="unit-grid">{items.map((unit,index)=>{const isDone=completed.includes(unit.id);return <button key={unit.id} className={`unit-card ${isDone?"done":""}`} onClick={()=>onChoose(unit)}><span className="unit-number">{isDone?<Check size={15}/>:String(index+1).padStart(2,"0")}</span><span className="unit-title">{unit.title}</span><small className="ltr">{unit.titleEn}</small><span className="unit-meta">{unit.grammar}</span><ChevronLeft className="unit-chevron" size={17}/></button>;})}</div></div>;
  })}<div className="inline-tip"><Lightbulb size={18}/><span>اقتراح البداية الحالي: <b>{currentLevel}</b>. مش لازم تخلص كل مستوى مرة واحدة؛ ارجع للدروس اللي محتاج تثبتها.</span></div></section>;
}

function LessonView({unit,mode,answer,onAnswer,onFinish,onBack,completed}:{unit:CourseUnit;mode:"lesson"|"review";answer:number|null;onAnswer:(index:number)=>void;onFinish:()=>void;onBack:()=>void;completed:boolean}) {
  const isCorrect=answer===unit.answer;
  return <section className="lesson-page"><button className="back-button" onClick={onBack}><ArrowLeft size={17}/> رجوع للمسار</button><div className="lesson-heading"><span className={`level-chip ${levelInfo[unit.level].color}`}>{unit.level} · {levelInfo[unit.level].title}</span>{mode==="review"&&<span className="review-chip"><RotateCcw size={13}/> مراجعة</span>}<h1>{unit.title}</h1><p className="ltr lesson-subtitle">{unit.titleEn}</p><div className="goal-box"><Target size={18}/><span><b>هدف الدرس:</b> {unit.goal}</span></div></div>
    <div className="lesson-columns"><div className="lesson-main">
      <section className="card lesson-block"><span className="block-title"><BookOpen size={18}/> القاعدة ببساطة</span><h2 className="ltr">{unit.grammar}</h2><p>{unit.explanation}</p><div className="example-list">{unit.examples.map((line,index)=><div className="example-line ltr" key={line}><span>{index+1}</span>{line}</div>)}</div></section>
      <section className="card lesson-block"><span className="block-title"><Sparkles size={18}/> مفردات الدرس</span><div className="vocab-grid">{unit.words.map(([word,meaning])=><div className="vocab-item" key={word}><b className="ltr">{word}</b><span>{meaning}</span></div>)}</div></section>
      <section className="card lesson-block quiz-block"><span className="block-title"><CircleHelp size={18}/> سؤال سريع · جاوب بالإنجليزي</span><h2 className="ltr question-text">{unit.question}</h2><div className="answer-options">{unit.choices.map((choice,index)=><button key={choice} disabled={answer!==null} className={`answer-option ltr ${answer===index?(index===unit.answer?"correct":"incorrect"):""}`} onClick={()=>onAnswer(index)}><span className="option-dot">{String.fromCharCode(65+index)}</span>{choice}{answer===index&&(isCorrect?<Check size={18}/>:<X size={18}/>)}</button>)}</div>{answer!==null&&<div className={isCorrect?"feedback good":"feedback needs-work"}><b>{isCorrect?"إجابة صحيحة!":"قريب. الإجابة الصحيحة:"}</b><span className="ltr">{unit.choices[unit.answer]}</span><p>{unit.reason}</p></div>}</section>
      <section className="card lesson-block task-block"><span className="block-title"><ListChecks size={18}/> استخدم الإنجليزي</span><div className="task-pair"><div><b>كتابة</b><p className="ltr">{unit.writing}</p></div><div><b>كلام</b><p className="ltr">{unit.speaking}</p></div></div><div className="self-check"><CheckCircle2 size={16}/> سجّل صوتك بنفسك، ثم اسمعه وتأكد إنك استخدمت كلمات الدرس.</div></section>
    </div><aside className="lesson-side"><div className="card lesson-side-card"><div className="resource-icon"><Headphones size={21}/></div><h3>اسمع وقلّد</h3><p>شاهد الفيديو، اسمع الجملة، وقف المقطع، وكررها بصوتك.</p><a className="outline-button link-button" href={unit.video} target="_blank" rel="noreferrer"><Play size={16}/> افتح فيديو الدرس <ArrowUpRight size={15}/></a><small>فيديو من BBC Learning English</small></div><div className="card lesson-side-card lesson-reminder"><b>طريقة سريعة</b><p>اقرأ المثال مرتين. غطّي الترجمة وحاول تفتكر المعنى. بعدين اكتب جملة تخصك.</p></div><div className="card lesson-side-card"><span className="eyebrow">ملخص</span><p>درس النهارده: <b>{unit.title}</b>. خدها نقطة واحدة في كل مرة.</p></div><TutorHandoff unit={unit}/></aside></div>
    <div className="lesson-bottom"><span>{completed?"أنهيت الدرس قبل كده":"إنهاء الدرس يضيف ١٠ نقاط"}</span><button className="primary-button" disabled={answer===null} onClick={onFinish}>{completed?"رجوع للرئيسية":"أنهيت الدرس"}<CheckCircle2 size={18}/></button></div>
  </section>;
}

function ReviewPanel({ids,onChoose}:{ids:string[];onChoose:(unit:CourseUnit)=>void}) {
  const items=ids.map(id=>course.find(unit=>unit.id===id)).filter((unit):unit is CourseUnit=>Boolean(unit));
  return <section className="subpage"><div className="page-title"><span className="eyebrow">مراجعة ذكية</span><h1>نرجع للي محتاج تثبيت</h1><p>إجاباتك الغلط بتتسجل هنا عشان تراجعها بعدين.</p></div>{items.length===0?<div className="card empty-state"><span className="empty-icon"><CheckCircle2 size={25}/></span><h2>مفيش حاجة مستنية مراجعة</h2><p>لو سؤال محتاج تدريب أكتر، هتلاقيه هنا.</p><button className="outline-button" onClick={()=>onChoose(course[0])}>ابدأ درسًا للتدريب <ArrowLeft size={16}/></button></div>:<div className="review-list">{items.map(unit=><button key={unit.id} className="card review-row" onClick={()=>onChoose(unit)}><span className="review-icon"><RotateCcw size={18}/></span><span><b>{unit.title}</b><small><span className="ltr">{unit.level} · {unit.grammar}</span></small></span><ChevronLeft size={19}/></button>)}</div>}<div className="inline-tip"><Sparkles size={18}/><span>بعد ما تجاوب صح في المراجعة، الدرس هيختفي من القائمة.</span></div></section>;
}

function ProgressPanel({saved,onReset}:{saved:SavedState;onReset:()=>void}) {
  return <section className="subpage"><div className="page-title"><span className="eyebrow">التقدم</span><h1>شوف اللي أنجزته</h1><p>البيانات دي محفوظة في المتصفح ده فقط.</p></div><div className="progress-overview"><div className="card progress-big"><div className="progress-ring" style={{"--progress":`${Math.round(saved.completed.length/course.length*100)}%`} as React.CSSProperties}><div><b>{Math.round(saved.completed.length/course.length*100)}%</b><small>من الدروس</small></div></div><div><span className="eyebrow">مسار الإنجليزي</span><h2>{saved.completed.length} درس مكتمل</h2><p>كل درس خلصته بيضيف ١٠ نقاط.</p></div></div><div className="card progress-metrics"><div><Flame/><b>{saved.streak}</b><span>يوم متتالي</span></div><div><Sparkles/><b>{saved.xp}</b><span>نقطة XP</span></div><div><RotateCcw/><b>{saved.reviews.length}</b><span>للمراجعة</span></div></div></div><div className="card level-progress-list"><div className="section-heading"><div><span className="eyebrow">تفصيل المستويات</span><h2>كل مرحلة لوحدها</h2></div></div>{levels.map(level=>{const units=course.filter(item=>item.level===level);const done=units.filter(item=>saved.completed.includes(item.id)).length;return <div className="progress-level" key={level}><div><b className="ltr">{level}</b><span>{levelInfo[level].title}</span></div><div className="progress-track"><span style={{width:`${done/units.length*100}%`}}/></div><small>{done}/{units.length}</small></div>;})}</div><button className="reset-button" onClick={onReset}><RotateCcw size={16}/> مسح التقدم من هذا الجهاز</button></section>;
}

function GuidePanel() {
  const refs=[
    {title:"اختبار مستوى British Council على الويب",detail:"اختبار قصير يعطي مؤشرًا تقريبيًا في القواعد والمفردات وصياغة الجمل. يحتاج تسجيل دخول، وليس شهادة رسمية.",url:"https://learnenglish.britishcouncil.org/english-levels/online-english-level-test",tag:"اختبار · تقديري"},
    {title:"British Council EnglishScore",detail:"تطبيق Android باختبار مجاني يقيس القواعد والمفردات والقراءة والاستماع؛ يحتاج كاميرا وميكروفون ويستغرق أقل من 40 دقيقة. يغطي تقريبًا A2–C1.",url:"https://play.google.com/store/apps/details?id=com.englishscore",tag:"تطبيق · A2–C1"},
    {title:"قواعد A1–A2",detail:"شرح وتمارين مجانية مرتبة للمستوى.",url:"https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2",tag:"British Council"},
    {title:"قواعد B1–B2",detail:"قواعد المستوى المتوسط وفوق المتوسط.",url:"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2",tag:"British Council"},
    {title:"استماع حسب المستوى",detail:"اختار A1 أو A2 أو B1 أو B2 مع نصوص وتمارين.",url:"https://learnenglish.britishcouncil.org/free-resources/listening",tag:"British Council"},
    {title:"قراءة حسب المستوى",detail:"نصوص وتمارين من A1 إلى B2 للتدريب على الفهم واستخراج المعلومات.",url:"https://learnenglish.britishcouncil.org/free-resources/reading",tag:"British Council · Reading"},
    {title:"كتابة حسب المستوى",detail:"نماذج رسائل ونصوص، مع نصائح وتمارين من A1 إلى B2.",url:"https://learnenglish.britishcouncil.org/free-resources/writing",tag:"British Council · Writing"},
    {title:"تحدث حسب المستوى",detail:"مواقف وجمل مفيدة وتمارين تواصل مرتبة من A1 إلى B2.",url:"https://learnenglish.britishcouncil.org/free-resources/speaking",tag:"British Council · Speaking"},
    {title:"مفردات حسب المستوى",detail:"أنشطة مفردات A1–A2 وB1–B2، مع نطق وتهجئة وألعاب كلمات.",url:"https://learnenglish.britishcouncil.org/free-resources/vocabulary",tag:"British Council · Vocabulary"},
    {title:"BBC Easy English Conversations",detail:"محادثات قصيرة للمواقف اليومية، مناسبة للبداية.",url:"https://www.youtube.com/playlist?list=PLcetZ6gSk96-XmVQ1xpU3ziEtQvczLpJt",tag:"YouTube · A1–A2"},
    {title:"BBC 6 Minute English",detail:"استماع ومفردات لمتعلم متوسط؛ ابدأ بموضوع يهمك.",url:"https://www.youtube.com/@bbclearningenglish",tag:"YouTube · B1–B2"},
    {title:"ZAmericanEnglish: ترتيب الكورسات",detail:"قناة إبراهيم عادل فيها مسار من البداية، وفيديو يشرح ترتيب كورسات القناة. اعتبره مسارًا إضافيًا ولا تفترض أن كل درس مطابق حرفيًا لمستوى CEFR.",url:"https://www.youtube.com/watch?v=9cDYq1cun8o",tag:"YouTube · مكمل A1–B2"},
    {title:"تطبيق ZAmericanEnglish",detail:"تطبيق اختياري للأندرويد بدروس فيديو وتمارين لمتعلمي الإنجليزية العرب.",url:"https://play.google.com/store/apps/details?id=com.zamericanenglish",tag:"تطبيق Android"},
    {title:"Rachel’s English",detail:"مصدر إضافي للنطق الأمريكي. اختار صوتًا واحدًا وتمرّن عليه.",url:"https://www.youtube.com/channel/UCvn_XCl_mgQmt3sD753zdJA",tag:"YouTube · نطق"},
    {title:"مجموعة أنشطة Cambridge",detail:"تمارين مجانية للقراءة والاستماع والقواعد والمفردات.",url:"https://www.cambridgeenglish.org/learning-english/activities-for-learners/",tag:"مهارات"},
  ];
  return <section className="subpage"><div className="page-title"><span className="eyebrow">مراجع موثوقة</span><h1>خلي المصادر بسيطة</h1><p>كتاب قواعد واحد، مصدر مفردات، ومصدر استماع كفاية كبداية.</p></div><div className="book-grid"><article className="card book-card"><span className="book-level">A1–B1</span><h2>Essential Grammar in Use</h2><p>Raymond Murphy · Cambridge. شرح وتمرين ذاتي للمبتدئ وحتى B1.</p><a href="https://shop.cambridge.org/english/product/2700140114" target="_blank" rel="noreferrer">تفاصيل الكتاب <ArrowUpRight size={15}/></a></article><article className="card book-card"><span className="book-level">B1–B2</span><h2>English Grammar in Use</h2><p>Raymond Murphy · Cambridge. مرجع قواعد مناسب للمتوسط وفوق المتوسط.</p><a href="https://www.cambridge.org/cambridgeenglish/catalog/grammar-vocabulary-and-pronunciation/english-grammar-use-5th-edition" target="_blank" rel="noreferrer">تفاصيل الكتاب <ArrowUpRight size={15}/></a></article><article className="card book-card"><span className="book-level">A2–B2</span><h2>English Vocabulary in Use</h2><p>اختار الطبعة حسب المستوى: Elementary، ثم Pre-intermediate & Intermediate، ثم Upper-intermediate.</p><a href="https://www.cambridge.org/cambridgeenglish/catalog/grammar-vocabulary-and-pronunciation/english-vocabulary-use-elementary-3rd-edition" target="_blank" rel="noreferrer">Elementary · Cambridge <ArrowUpRight size={15}/></a></article></div><div className="resource-grid">{refs.map(ref=><a href={ref.url} target="_blank" rel="noreferrer" className="card resource-row" key={ref.title}><span className="resource-tag">{ref.tag}</span><b>{ref.title}</b><small>{ref.detail}</small><ArrowUpRight size={17}/></a>)}</div><div className="card routine-card"><h2><Headphones size={20}/> طريقة استخدام الفيديو</h2><ol><li>اسمع مرة من غير ترجمة عشان تفهم الفكرة.</li><li>اسمع مرة تانية واكتب ٣ كلمات أو تعبيرات.</li><li>افتح النص أو الترجمة، وقارن اللي سمعته.</li><li>قلّد جملتين بصوتك، وبعدها اكتب جملة من عندك.</li></ol></div></section>;
}

function TutorHandoff({unit}:{unit:CourseUnit}) {
  const [copied,setCopied]=useState(false);
  const prompt=`I am learning English at ${unit.level}. Explain this lesson in simple Egyptian Arabic, use short blocks, and keep English examples in English. Lesson: ${unit.titleEn}. Topic: ${unit.grammar}. Goal: ${unit.goal}. Explain: ${unit.explanation}. Example sentences: ${unit.examples.join(" | ")}. Quiz: ${unit.question} Options: ${unit.choices.join(" / ")}. Please teach only this topic and give me one short practice question.`;
  async function copyPrompt(){try{await navigator.clipboard.writeText(prompt);setCopied(true);window.setTimeout(()=>setCopied(false),2500);}catch{setCopied(false);}}
  return <section className="card lesson-side-card ai-assistant-card"><span className="eyebrow">مساعدة اختيارية</span><h3>اسأل مساعدك الذكي</h3><p>انسخ سؤالًا جاهزًا وافتح الخدمة اللي تفضلها. التطبيق لا يحتاج مفتاح API.</p><button className="outline-button link-button" onClick={copyPrompt}><Copy size={15}/>{copied?"اتنسخ! الصقه في المساعد":"انسخ شرح الدرس"}</button><div className="ai-provider-links"><a href="https://claude.ai/new" target="_blank" rel="noreferrer">Claude <ArrowUpRight size={13}/></a><a href="https://chatgpt.com" target="_blank" rel="noreferrer">ChatGPT <ArrowUpRight size={13}/></a><a href="https://gemini.google.com/app" target="_blank" rel="noreferrer">Gemini <ArrowUpRight size={13}/></a></div><small>تحتاج حسابًا لدى الخدمة التي تختارها، وستلصق النص بنفسك.</small></section>;
}
