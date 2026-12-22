import { languagesDomain } from "./catalog";
import type { LearningDomain } from "./platform";

export type TopicLevel = "start" | "core" | "advanced";
export type TopicResourceKind = "course" | "article" | "video" | "practice" | "book" | "docs";

export type TopicResource = {
  title: string;
  source: string;
  url: string;
  kind: TopicResourceKind;
};

export type LearningTopic = {
  id: string;
  domainId: string;
  title: string;
  titleEn?: string;
  summary: string;
  level: TopicLevel;
  prerequisites: string[];
  resources: TopicResource[];
  courseId?: string;
  unitIds?: string[];
};

export const knowledgeDomains: LearningDomain[] = [
  languagesDomain,
  { id: "programming", title: "Programming", titleAr: "البرمجة", kind: "skill" },
  { id: "math", title: "Mathematics", titleAr: "الرياضيات", kind: "skill" },
  { id: "data", title: "Data", titleAr: "البيانات", kind: "skill" },
  { id: "design", title: "Design", titleAr: "التصميم", kind: "skill" },
  { id: "business", title: "Business", titleAr: "الأعمال", kind: "skill" },
];

export const topicLevelLabels: Record<TopicLevel, string> = {
  start: "بداية",
  core: "أساسي",
  advanced: "متقدم",
};

const resource = (title: string, source: string, url: string, kind: TopicResourceKind = "course"): TopicResource => ({ title, source, url, kind });

export const learningTopics: LearningTopic[] = [
  // English (links into the existing A1–B2 course)
  {
    id: "lang-sounds", domainId: "languages", title: "الأصوات والنطق", titleEn: "English sounds", level: "start", prerequisites: [],
    summary: "نطق الأصوات اللي مش موجودة في العربي، وإيقاع الجملة بدل كلمة كلمة.",
    resources: [
      resource("Pronunciation", "BBC Learning English", "https://www.bbc.co.uk/learningenglish/english/features/pronunciation"),
      resource("Rachel’s English", "YouTube", "https://www.youtube.com/channel/UCvn_XCl_mgQmt3sD753zdJA", "video"),
    ],
  },
  {
    id: "lang-vocab", domainId: "languages", title: "بناء المفردات", titleEn: "Vocabulary", level: "start", prerequisites: [],
    summary: "تثبيت الكلمات بالتكرار المتباعد بدل حفظ قائمة مرة واحدة.",
    resources: [
      resource("Vocabulary A1–B2", "British Council", "https://learnenglish.britishcouncil.org/free-resources/vocabulary", "practice"),
      resource("Anki", "Anki", "https://apps.ankiweb.net/", "practice"),
    ],
  },
  {
    id: "lang-core-grammar", domainId: "languages", title: "القواعد الأساسية", titleEn: "Core grammar", level: "start", prerequisites: [],
    summary: "الجملة البسيطة، أول زمنين، والسؤال والنفي — من غير مصطلحات معقدة.",
    courseId: "english-cefr-a1-b2", unitIds: ["a1-01", "a1-02", "a1-03", "a1-04"],
    resources: [
      resource("Grammar A1–A2", "British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2", "practice"),
      resource("Activities for learners", "Cambridge English", "https://www.cambridgeenglish.org/learning-english/activities-for-learners/", "practice"),
    ],
  },
  {
    id: "lang-daily-talk", domainId: "languages", title: "المحادثة اليومية", titleEn: "Everyday conversation", level: "core", prerequisites: ["lang-core-grammar"],
    summary: "تعبيرات المواقف: التعريف بنفسك، الطلب، السؤال، والاعتذار.",
    courseId: "english-cefr-a1-b2", unitIds: ["a1-05", "a1-06", "a1-07", "a1-08"],
    resources: [
      resource("Easy English conversations", "BBC Learning English", "https://www.youtube.com/playlist?list=PLcetZ6gSk96-XmVQ1xpU3ziEtQvczLpJt", "video"),
      resource("Speaking by level", "British Council", "https://learnenglish.britishcouncil.org/free-resources/speaking", "practice"),
    ],
  },
  {
    id: "lang-listening", domainId: "languages", title: "الاستماع للناطقين الأصليين", titleEn: "Listening", level: "core", prerequisites: ["lang-sounds"],
    summary: "تفهم الفكرة العامة الأول بعدين التفاصيل، من غير ترجمة لكل كلمة.",
    courseId: "english-cefr-a1-b2", unitIds: ["a2-05", "a2-06"],
    resources: [
      resource("6 Minute English", "BBC Learning English", "https://www.youtube.com/@bbclearningenglish", "video"),
      resource("Listening by level", "British Council", "https://learnenglish.britishcouncil.org/free-resources/listening", "practice"),
    ],
  },
  {
    id: "lang-tenses", domainId: "languages", title: "الأزمنة وربط الجمل", titleEn: "Tenses and linking", level: "core", prerequisites: ["lang-core-grammar"],
    summary: "الماضي والتام والمستقبل، وربط الأفكار بكلمات مثل although وbecause.",
    courseId: "english-cefr-a1-b2", unitIds: ["a2-01", "a2-02", "a2-03", "a2-04"],
    resources: [
      resource("Grammar B1–B2", "British Council", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2", "practice"),
      resource("English Grammar in Use", "Cambridge", "https://www.cambridge.org/cambridgeenglish/catalog/grammar-vocabulary-and-pronunciation/english-grammar-use-5th-edition", "book"),
    ],
  },
  {
    id: "lang-writing", domainId: "languages", title: "الكتابة الواضحة", titleEn: "Clear writing", level: "core", prerequisites: ["lang-tenses"],
    summary: "إيميل قصير، رسالة، وفقرة مترابطة بترتيب منطقي.",
    courseId: "english-cefr-a1-b2", unitIds: ["b1-01", "b1-02", "b1-03"],
    resources: [
      resource("Writing by level", "British Council", "https://learnenglish.britishcouncil.org/free-resources/writing", "practice"),
    ],
  },
  {
    id: "lang-fluency", domainId: "languages", title: "الطلاقة والثقة", titleEn: "Fluency", level: "advanced", prerequisites: ["lang-daily-talk", "lang-listening"],
    summary: "تتكلم من غير توقف، وتصلّح نفسك وأنت بتتكلم بدل ما تسكت.",
    courseId: "english-cefr-a1-b2", unitIds: ["b1-04", "b1-05", "b2-01", "b2-02"],
    resources: [
      resource("Speaking by level", "British Council", "https://learnenglish.britishcouncil.org/free-resources/speaking", "practice"),
      resource("EnglishScore", "British Council", "https://play.google.com/store/apps/details?id=com.englishscore", "practice"),
    ],
  },

  // Programming
  {
    id: "prog-logic", domainId: "programming", title: "أساسيات البرمجة والمنطق", titleEn: "Programming basics", level: "start", prerequisites: [],
    summary: "المتغيرات والشروط والتكرار: تفكير برمجي قبل أي لغة.",
    resources: [
      resource("Responsive Web Design", "freeCodeCamp", "https://www.freecodecamp.org/learn/2022/responsive-web-design/"),
      resource("CS50x", "Harvard", "https://cs50.harvard.edu/x/", "course"),
      resource("Elzero Web School", "YouTube", "https://www.youtube.com/@ElzeroWebSchool", "video"),
    ],
  },
  {
    id: "prog-html", domainId: "programming", title: "HTML وبنية الصفحة", titleEn: "HTML", level: "start", prerequisites: [],
    summary: "تبني صفحة بعناوين وفقرات وروابط وصور ونماذج بشكل صحيح.",
    resources: [
      resource("Structuring content", "MDN", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content", "docs"),
      resource("Learn HTML", "web.dev", "https://web.dev/learn/html", "course"),
    ],
  },
  {
    id: "prog-css", domainId: "programming", title: "CSS والتنسيق", titleEn: "CSS", level: "start", prerequisites: ["prog-html"],
    summary: "الألوان والمسافات والتخطيط، وFlexbox وGrid على الموبايل والديسكتوب.",
    resources: [
      resource("Styling basics", "MDN", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics", "docs"),
      resource("Learn CSS", "web.dev", "https://web.dev/learn/css", "course"),
    ],
  },
  {
    id: "prog-git", domainId: "programming", title: "Git وإدارة النسخ", titleEn: "Git", level: "start", prerequisites: [],
    summary: "تحفظ نسخ من شغلك، ترجع لنسخة قديمة، وتشتغل مع فريق من غير ما تضيع كود.",
    resources: [
      resource("Pro Git book", "Git", "https://git-scm.com/book/en/v2", "book"),
      resource("GitHub Skills", "GitHub", "https://skills.github.com/", "practice"),
    ],
  },
  {
    id: "prog-js", domainId: "programming", title: "جافاسكريبت", titleEn: "JavaScript", level: "core", prerequisites: ["prog-logic", "prog-html"],
    summary: "اللغة اللي بتخلي الصفحة تتفاعل: دوال، مصفوفات، كائنات، وأحداث.",
    resources: [
      resource("The Modern JavaScript Tutorial", "javascript.info", "https://javascript.info/", "course"),
      resource("JavaScript guide", "MDN", "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "docs"),
    ],
  },
  {
    id: "prog-dom", domainId: "programming", title: "التعامل مع الصفحة", titleEn: "DOM", level: "core", prerequisites: ["prog-js"],
    summary: "تقرأ عناصر الصفحة وتغيّرها وتستجيب لضغطات المستخدم.",
    resources: [
      resource("DOM introduction", "MDN", "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction", "docs"),
      resource("DOM scripting", "javascript.info", "https://javascript.info/document", "course"),
    ],
  },
  {
    id: "prog-ts", domainId: "programming", title: "TypeScript", titleEn: "TypeScript", level: "core", prerequisites: ["prog-js"],
    summary: "تكشف الأخطاء قبل التشغيل، وتفهم شكل البيانات في المشروع الكبير.",
    resources: [
      resource("TypeScript handbook", "Microsoft", "https://www.typescriptlang.org/docs/handbook/intro.html", "docs"),
      resource("Total TypeScript beginners", "Total TypeScript", "https://www.totaltypescript.com/tutorials/beginners-typescript", "course"),
    ],
  },
  {
    id: "prog-sql", domainId: "programming", title: "SQL وقواعد البيانات", titleEn: "SQL", level: "core", prerequisites: ["prog-logic"],
    summary: "تخزّن بيانات وترجعها بأسئلة واضحة: SELECT وWHERE وJOIN.",
    resources: [
      resource("SQLBolt", "SQLBolt", "https://sqlbolt.com/", "practice"),
      resource("PostgreSQL tutorial", "PostgreSQL", "https://www.postgresql.org/docs/current/tutorial.html", "docs"),
    ],
  },
  {
    id: "prog-node", domainId: "programming", title: "Node.js والخدمات", titleEn: "Node.js", level: "advanced", prerequisites: ["prog-js"],
    summary: "تشغّل جافاسكريبت على السيرفر وتبني واجهة خلفية بسيطة.",
    resources: [
      resource("Learn Node.js", "Node.js", "https://nodejs.org/en/learn", "docs"),
      resource("Express getting started", "Express", "https://expressjs.com/en/starter/installing.html", "docs"),
    ],
  },
  {
    id: "prog-react", domainId: "programming", title: "React", titleEn: "React", level: "advanced", prerequisites: ["prog-js", "prog-dom"],
    summary: "تبني واجهة من مكونات وحالة، بدل تعديل الصفحة عنصر عنصر.",
    resources: [
      resource("Learn React", "React", "https://react.dev/learn", "course"),
      resource("Learn Next.js", "Next.js", "https://nextjs.org/learn", "course"),
    ],
  },
  {
    id: "prog-api", domainId: "programming", title: "بناء واستهلاك الـ API", titleEn: "APIs", level: "advanced", prerequisites: ["prog-node", "prog-sql"],
    summary: "تصمّم مسارات واضحة، ترجّع JSON، وتتعامل مع الأخطاء والمصادقة.",
    resources: [
      resource("HTTP overview", "MDN", "https://developer.mozilla.org/en-US/docs/Web/HTTP", "docs"),
      resource("API fundamentals", "Postman", "https://learning.postman.com/docs/introduction/overview/", "docs"),
    ],
  },
  {
    id: "prog-deploy", domainId: "programming", title: "النشر والاستضافة", titleEn: "Deploy", level: "advanced", prerequisites: ["prog-git", "prog-node"],
    summary: "تشغّل مشروعك على سيرفر، تربطه بدومين، وتتابع الأخطاء بعد النشر.",
    resources: [
      resource("Docker get started", "Docker", "https://docs.docker.com/get-started/", "docs"),
      resource("Vercel docs", "Vercel", "https://vercel.com/docs", "docs"),
    ],
  },

  // Mathematics
  {
    id: "math-arithmetic", domainId: "math", title: "الحساب والكسور", titleEn: "Arithmetic", level: "start", prerequisites: [],
    summary: "العمليات الأساسية والنسب والكسور، وهي أساس كل اللي بعدها.",
    resources: [
      resource("Arithmetic", "Khan Academy", "https://www.khanacademy.org/math/arithmetic", "course"),
      resource("Pre-algebra", "Khan Academy", "https://www.khanacademy.org/math/pre-algebra", "course"),
    ],
  },
  {
    id: "math-algebra", domainId: "math", title: "الجبر", titleEn: "Algebra", level: "core", prerequisites: ["math-arithmetic"],
    summary: "المتغيرات والمعادلات والدوال البسيطة، وطريقة تفكيك المسألة.",
    resources: [
      resource("Algebra 1", "Khan Academy", "https://www.khanacademy.org/math/algebra", "course"),
      resource("Algebra basics", "Khan Academy", "https://www.khanacademy.org/math/algebra-basics", "course"),
    ],
  },
  {
    id: "math-geometry", domainId: "math", title: "الهندسة", titleEn: "Geometry", level: "core", prerequisites: ["math-arithmetic"],
    summary: "الأشكال والزوايا والمساحات، والاستدلال الهندسي خطوة خطوة.",
    resources: [
      resource("Geometry", "Khan Academy", "https://www.khanacademy.org/math/geometry", "course"),
    ],
  },
  {
    id: "math-functions", domainId: "math", title: "الدوال والتمثيل البياني", titleEn: "Functions", level: "core", prerequisites: ["math-algebra"],
    summary: "تفهم الدالة كعلاقة، وتقرأ شكلها على الرسم البياني.",
    resources: [
      resource("Algebra 2", "Khan Academy", "https://www.khanacademy.org/math/algebra2", "course"),
      resource("Functions", "Khan Academy", "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions", "course"),
    ],
  },
  {
    id: "math-trig", domainId: "math", title: "حساب المثلثات", titleEn: "Trigonometry", level: "core", prerequisites: ["math-geometry", "math-functions"],
    summary: "النسب المثلثية والدائرة، والمسائل اللي فيها زوايا وأطوال.",
    resources: [
      resource("Trigonometry", "Khan Academy", "https://www.khanacademy.org/math/trigonometry", "course"),
    ],
  },
  {
    id: "math-probability", domainId: "math", title: "الاحتمالات", titleEn: "Probability", level: "core", prerequisites: ["math-arithmetic"],
    summary: "احتمال حدوث حاجة، والاحتمال الشرطي، والفكرة اللي وراء العشوائية.",
    resources: [
      resource("Statistics and probability", "Khan Academy", "https://www.khanacademy.org/math/statistics-probability", "course"),
      resource("Seeing Theory", "Brown University", "https://seeing-theory.brown.edu/", "course"),
    ],
  },
  {
    id: "math-stats", domainId: "math", title: "الإحصاء", titleEn: "Statistics", level: "core", prerequisites: ["math-probability"],
    summary: "توصيف البيانات، التوزيعات، والاستدلال من عيّنة على مجتمع.",
    resources: [
      resource("OpenIntro Statistics", "OpenIntro", "https://www.openintro.org/book/os/", "book"),
      resource("Statistics and probability", "Khan Academy", "https://www.khanacademy.org/math/statistics-probability", "course"),
    ],
  },
  {
    id: "math-derivatives", domainId: "math", title: "التفاضل", titleEn: "Derivatives", level: "advanced", prerequisites: ["math-functions", "math-trig"],
    summary: "معدل التغيّر والميل، وأهم قاعدة في التفاضل: السلسلة.",
    resources: [
      resource("Essence of calculus", "3Blue1Brown", "https://www.3blue1brown.com/topics/calculus", "video"),
      resource("Calculus 1", "Khan Academy", "https://www.khanacademy.org/math/calculus-1", "course"),
    ],
  },
  {
    id: "math-integrals", domainId: "math", title: "التكامل", titleEn: "Integrals", level: "advanced", prerequisites: ["math-derivatives"],
    summary: "المساحات والمجموع المستمر، والعلاقة بين التكامل والتفاضل.",
    resources: [
      resource("Single variable calculus", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", "course"),
      resource("Calculus", "3Blue1Brown", "https://www.3blue1brown.com/topics/calculus", "video"),
    ],
  },
  {
    id: "math-linear-algebra", domainId: "math", title: "الجبر الخطي", titleEn: "Linear algebra", level: "advanced", prerequisites: ["math-algebra"],
    summary: "المتجهات والمصفوفات والتحويلات، وهي لغة التعلم الآلي والرسومات.",
    resources: [
      resource("Linear algebra", "3Blue1Brown", "https://www.3blue1brown.com/topics/linear-algebra", "video"),
      resource("18.06 Linear Algebra", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", "course"),
    ],
  },

  // Data
  {
    id: "data-spreadsheets", domainId: "data", title: "الجداول والبيانات", titleEn: "Spreadsheets", level: "start", prerequisites: [],
    summary: "تنظيم بيانات في جدول، وفرز وفلترة ومعادلات أساسية.",
    resources: [
      resource("Excel Easy", "Excel Easy", "https://www.excel-easy.com/", "course"),
      resource("Google Sheets help", "Google", "https://support.google.com/docs/answer/6000292", "docs"),
    ],
  },
  {
    id: "data-sql", domainId: "data", title: "SQL للتحليل", titleEn: "SQL for analysis", level: "core", prerequisites: ["data-spreadsheets"],
    summary: "تسأل قاعدة البيانات أسئلة تحليلية: تجميع، ترتيب، وربط جداول.",
    resources: [
      resource("SQL tutorial", "Mode", "https://mode.com/sql-tutorial/", "course"),
      resource("SQLBolt", "SQLBolt", "https://sqlbolt.com/", "practice"),
    ],
  },
  {
    id: "data-python", domainId: "data", title: "Python للبيانات", titleEn: "Python for data", level: "core", prerequisites: ["data-spreadsheets"],
    summary: "تقرأ ملف بيانات وتلخصه بـ pandas بدل ما تلف على الصفوف يدويًا.",
    resources: [
      resource("Kaggle Python", "Kaggle", "https://www.kaggle.com/learn/python", "course"),
      resource("Python for Data Analysis", "Wes McKinney", "https://wesmckinney.com/book/", "book"),
    ],
  },
  {
    id: "data-cleaning", domainId: "data", title: "تنظيف البيانات", titleEn: "Data cleaning", level: "core", prerequisites: ["data-spreadsheets"],
    summary: "القيم الناقصة والمكررة والأنواع الغلط: أهم خطوة قبل أي تحليل.",
    resources: [
      resource("Data cleaning", "Kaggle", "https://www.kaggle.com/learn/data-cleaning", "course"),
      resource("Missing data", "pandas", "https://pandas.pydata.org/docs/user_guide/missing_data.html", "docs"),
    ],
  },
  {
    id: "data-viz", domainId: "data", title: "التصور البصري", titleEn: "Data visualization", level: "core", prerequisites: ["data-cleaning"],
    summary: "تختار الرسم المناسب للفكرة، وتخلي الرقم يبان بدل ما يتخبى.",
    resources: [
      resource("Data Viz Catalogue", "Data Viz Project", "https://datavizcatalogue.com/", "article"),
      resource("Matplotlib tutorials", "Matplotlib", "https://matplotlib.org/stable/tutorials/index.html", "docs"),
    ],
  },
  {
    id: "data-stats", domainId: "data", title: "الإحصاء التطبيقي", titleEn: "Applied statistics", level: "core", prerequisites: ["math-stats"],
    summary: "تفرق بين فرق حقيقي وضوضاء، وتفهم p-value والفترة الثقة.",
    resources: [
      resource("OpenIntro Statistics", "OpenIntro", "https://www.openintro.org/book/os/", "book"),
      resource("Statistics and probability", "Khan Academy", "https://www.khanacademy.org/math/statistics-probability", "course"),
    ],
  },
  {
    id: "data-ml", domainId: "data", title: "أساسيات التعلم الآلي", titleEn: "Machine learning", level: "advanced", prerequisites: ["data-python", "data-stats", "math-linear-algebra"],
    summary: "تدريب نموذج، تقييمه، ومعرفة امتى تعتمد عليه وامتى تغلط.",
    resources: [
      resource("Machine Learning Crash Course", "Google", "https://developers.google.com/machine-learning/crash-course", "course"),
      resource("Getting started", "scikit-learn", "https://scikit-learn.org/stable/getting_started.html", "docs"),
    ],
  },
  {
    id: "data-ab", domainId: "data", title: "تجارب A/B", titleEn: "A/B testing", level: "advanced", prerequisites: ["data-stats"],
    summary: "تقيس أثر تغيير واحد، وتعرف حجم العيّنة قبل ما تبدأ.",
    resources: [
      resource("A/B testing tools", "Evan Miller", "https://www.evanmiller.org/ab-testing/", "practice"),
      resource("Significance tests", "Khan Academy", "https://www.khanacademy.org/math/statistics-probability/significance-tests-one-sample", "course"),
    ],
  },

  // Design
  {
    id: "design-visual", domainId: "design", title: "أساسيات التصميم البصري", titleEn: "Visual design", level: "start", prerequisites: [],
    summary: "المحاذاة والتباين والتسلسل البصري: ليه تصميم بيبان مريح والتاني لأ.",
    resources: [
      resource("Design principles", "Principles.design", "https://principles.design/", "article"),
      resource("Laws of UX", "Laws of UX", "https://lawsofux.com/", "article"),
    ],
  },
  {
    id: "design-color", domainId: "design", title: "نظرية الألوان", titleEn: "Color theory", level: "start", prerequisites: ["design-visual"],
    summary: "تختار بالِت متناسق، وتضمن تباين مقروء للنص.",
    resources: [
      resource("Color wheel", "Adobe", "https://color.adobe.com/create/color-wheel", "practice"),
      resource("Color Hunt", "Color Hunt", "https://colorhunt.co/", "practice"),
    ],
  },
  {
    id: "design-type", domainId: "design", title: "التايبوغرافي", titleEn: "Typography", level: "start", prerequisites: ["design-visual"],
    summary: "حجم الخط والمسافة بين السطور والطول المناسب للقراءة.",
    resources: [
      resource("Practical Typography", "Matthew Butterick", "https://practicaltypography.com/", "book"),
      resource("Google Fonts Knowledge", "Google", "https://fonts.google.com/knowledge", "article"),
    ],
  },
  {
    id: "design-figma", domainId: "design", title: "Figma", titleEn: "Figma", level: "start", prerequisites: [],
    summary: "أداة التصميم الأساسية: الإطارات، المكونات، والتجربة الأولية.",
    resources: [
      resource("Figma help center", "Figma", "https://help.figma.com/hc/en-us", "docs"),
      resource("Figma", "YouTube", "https://www.youtube.com/@Figma", "video"),
    ],
  },
  {
    id: "design-ui", domainId: "design", title: "تصميم واجهات المستخدم", titleEn: "UI design", level: "core", prerequisites: ["design-color", "design-type", "design-figma"],
    summary: "شاشات واضحة، عناصر مألوفة، ومسار مستخدم من غير نقاط ضياع.",
    resources: [
      resource("UI Patterns", "UI-Patterns", "https://ui-patterns.com/", "article"),
      resource("Articles", "Nielsen Norman Group", "https://www.nngroup.com/articles/", "article"),
    ],
  },
  {
    id: "design-ux", domainId: "design", title: "تجربة المستخدم وبحث المستخدم", titleEn: "UX research", level: "core", prerequisites: ["design-ui"],
    summary: "تسأل المستخدمين أسئلة صح، وتفهم المشكلة قبل الحل.",
    resources: [
      resource("UX research articles", "Nielsen Norman Group", "https://www.nngroup.com/articles/", "article"),
      resource("Literature library", "Interaction Design Foundation", "https://www.interaction-design.org/literature", "article"),
    ],
  },
  {
    id: "design-systems", domainId: "design", title: "أنظمة التصميم", titleEn: "Design systems", level: "advanced", prerequisites: ["design-ui"],
    summary: "مكونات وقواعد قابلة لإعادة الاستخدام، تفضل متسقة مع نمو المنتج.",
    resources: [
      resource("Material Design 3", "Google", "https://m3.material.io/", "docs"),
      resource("Storybook docs", "Storybook", "https://storybook.js.org/docs", "docs"),
    ],
  },
  {
    id: "design-portfolio", domainId: "design", title: "بناء بورتفوليو", titleEn: "Portfolio", level: "core", prerequisites: ["design-ui"],
    summary: "تعرض ٣ مشاريع بعمق: المشكلة، قراراتك، والنتيجة.",
    resources: [
      resource("Bestfolios", "Bestfolios", "https://www.bestfolios.com/", "practice"),
      resource("Dribbble", "Dribbble", "https://dribbble.com/", "practice"),
    ],
  },

  // Business
  {
    id: "biz-basics", domainId: "business", title: "أساسيات الأعمال", titleEn: "Business basics", level: "start", prerequisites: [],
    summary: "إزاي فكرة تتحول لمنتج، ومين العميل، وإيه اللي بيميزك.",
    resources: [
      resource("Startup School", "Y Combinator", "https://www.startupschool.org/", "course"),
      resource("Essays", "Paul Graham", "https://paulgraham.com/articles.html", "article"),
    ],
  },
  {
    id: "biz-model", domainId: "business", title: "نموذج العمل", titleEn: "Business model", level: "core", prerequisites: ["biz-basics"],
    summary: "مين بيدفع، على إيه، وإيه التكاليف اللي لازم تغطيها.",
    resources: [
      resource("Business Model Canvas", "Strategyzer", "https://www.strategyzer.com/library/the-business-model-canvas", "article"),
      resource("Lean Canvas", "LeanStack", "https://leanstack.com/lean-canvas", "practice"),
    ],
  },
  {
    id: "biz-marketing", domainId: "business", title: "التسويق الرقمي", titleEn: "Digital marketing", level: "core", prerequisites: ["biz-basics"],
    summary: "توصل لناس محتاجة منتجك، وتقيس تكلفة الوصول لكل عميل.",
    resources: [
      resource("Skillshop", "Google", "https://skillshop.withgoogle.com/", "course"),
      resource("HubSpot Academy", "HubSpot", "https://academy.hubspot.com/", "course"),
    ],
  },
  {
    id: "biz-accounting", domainId: "business", title: "المحاسبة الأساسية", titleEn: "Accounting", level: "core", prerequisites: ["biz-basics"],
    summary: "الإيراد والتكلفة والربح، وقراءة قائمة مالية من غير رعب.",
    resources: [
      resource("Accounting basics", "AccountingCoach", "https://www.accountingcoach.com/", "course"),
      resource("Accounting", "Investopedia", "https://www.investopedia.com/accounting-4689821", "article"),
    ],
  },
  {
    id: "biz-pm", domainId: "business", title: "إدارة المشاريع", titleEn: "Project management", level: "core", prerequisites: ["biz-basics"],
    summary: "تقسيم الشغل، ترتيب الأولويات، وتسليم في الوقت من غير احتراق.",
    resources: [
      resource("Agile coach", "Atlassian", "https://www.atlassian.com/agile", "article"),
      resource("Shape Up", "Basecamp", "https://basecamp.com/shapeup", "book"),
    ],
  },
  {
    id: "biz-negotiation", domainId: "business", title: "التفاوض", titleEn: "Negotiation", level: "core", prerequisites: ["biz-basics"],
    summary: "تفهم مصلحة الطرف التاني، وتوصل لاتفاق بدل مكسب وخسارة.",
    resources: [
      resource("Program on Negotiation", "Harvard Law School", "https://www.pon.harvard.edu/", "article"),
      resource("Successful Negotiation", "University of Michigan", "https://www.coursera.org/learn/negotiation-skills", "course"),
    ],
  },
  {
    id: "biz-pitch", domainId: "business", title: "العرض التقديمي للمستثمرين", titleEn: "Pitch", level: "advanced", prerequisites: ["biz-model", "biz-marketing"],
    summary: "عرض قصير يقول المشكلة والحل وال traction والطلب بوضوح.",
    resources: [
      resource("How to build a pitch deck", "Y Combinator", "https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck", "article"),
      resource("Writing a business plan", "Sequoia Capital", "https://www.sequoiacap.com/article/writing-a-business-plan/", "article"),
    ],
  },
  {
    id: "biz-analytics", domainId: "business", title: "قياس الأداء", titleEn: "Analytics", level: "core", prerequisites: ["biz-marketing"],
    summary: "تختار ٣ أرقام تهم فعلًا، وتتابعهم بدل تقارير كتير ملهاش لازمة.",
    resources: [
      resource("Analytics Academy", "Google", "https://analytics.google.com/analytics/academy/", "course"),
      resource("Product analytics playbook", "Amplitude", "https://amplitude.com/books/product-analytics-playbook", "book"),
    ],
  },
];

const normalize = (value: string) => value
  .toLowerCase()
  .replace(/[\u064B-\u065F\u0670]/g, "")
  .replace(/[أإآ]/g, "ا")
  .replace(/ى/g, "ي")
  .replace(/ة/g, "ه")
  .replace(/\s+/g, " ")
  .trim();

const topicIndex = new Map(learningTopics.map(topic => [topic.id, topic]));

export function topicById(id: string): LearningTopic | undefined {
  return topicIndex.get(id);
}

export function domainById(id: string): LearningDomain | undefined {
  return knowledgeDomains.find(domain => domain.id === id);
}

export function topicsInDomain(domainId: string): LearningTopic[] {
  return learningTopics.filter(topic => topic.domainId === domainId);
}

export function startingTopics(domainId?: string): LearningTopic[] {
  return learningTopics.filter(topic => topic.prerequisites.length === 0 && (!domainId || topic.domainId === domainId));
}

export function prerequisitesOf(topicId: string): LearningTopic[] {
  const topic = topicById(topicId);
  return (topic?.prerequisites ?? []).map(id => topicById(id)).filter((item): item is LearningTopic => Boolean(item));
}

export function unlocksOf(topicId: string): LearningTopic[] {
  return learningTopics.filter(topic => topic.prerequisites.includes(topicId));
}

export function searchTopics(query: string, domainId?: string): LearningTopic[] {
  const needle = normalize(query);
  const pool = domainId ? topicsInDomain(domainId) : learningTopics;
  if (!needle) return pool;
  return pool.filter(topic => [topic.title, topic.titleEn ?? "", topic.summary]
    .some(field => normalize(field).includes(needle)));
}

export function topicTrail(topicId: string): LearningTopic[] {
  const topic = topicById(topicId);
  if (!topic) return [];
  const seen = new Map<string, LearningTopic>();
  const queue = [...topic.prerequisites];
  while (queue.length) {
    const id = queue.shift()!;
    if (id === topicId || seen.has(id)) continue;
    const item = topicById(id);
    if (!item) continue;
    seen.set(id, item);
    queue.push(...item.prerequisites);
  }
  const rank: Record<TopicLevel, number> = { start: 0, core: 1, advanced: 2 };
  const trail = [...seen.values()].sort((a, b) => rank[a.level] - rank[b.level] || a.title.localeCompare(b.title, "ar"));
  return [...trail, topic];
}
