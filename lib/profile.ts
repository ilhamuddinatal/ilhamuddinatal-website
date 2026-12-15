// Bilingual profile content supplied by the owner (master profile, 2026-12-15).
// Accuracy: learning targets are labeled as learning, projects as planned /
// in development, historical marks as historical. Nothing here claims
// completed products, experience, or certificates.
import type { Locale } from "./i18n";

export type Bi = { en: string; ps: string };
export const bi = (locale: Locale, v: Bi) => v[locale];

export const mission: Bi = { en: "Learn • Build • Innovate • Succeed", ps: "زده کړه • جوړ کړه • نوښت وکړه • بریالی شه" };
export const philosophy: Bi = {
  en: "Obsessed with learning. Disciplined in action. Committed to success.",
  ps: "له زده‌کړې سره لیوالتیا. په عمل کې نظم. بریا ته ژمنتیا.",
};
export const philosophy2: Bi = {
  en: "Learn deeply. Practice daily. Build real projects. Solve real problems. Never stop improving.",
  ps: "ژوره زده کړه وکړه. هره ورځ تمرین وکړه. رښتینې پروژې جوړې کړه. رښتینې ستونزې حل کړه. هېڅکله پرمختګ مه دروه.",
};
export const ambition: Bi = {
  en: "Career ambition: Senior Full-Stack Software Engineer",
  ps: "مسلکي موخه: سینیر فل‌سټک سافټویر انجنیر",
};
export const viewsLabel: Bi = { en: "Website Views", ps: "د ویب‌سایټ لیدونکي" };

export const identity: { label: Bi; value: Bi }[] = [
  { label: { en: "Name", ps: "نوم" }, value: { en: "Ilhamuddin Atal — الهام الدین اتل", ps: "الهام الدین اتل — Ilhamuddin Atal" } },
  { label: { en: "Brand", ps: "برانډ" }, value: { en: "ATAL", ps: "ATAL" } },
  { label: { en: "Field", ps: "برخه" }, value: { en: "Computer Science & Information Technology", ps: "کمپیوټر ساینس او معلوماتي ټکنالوژي" } },
  { label: { en: "University", ps: "پوهنتون" }, value: { en: "Alfalah University — Computer Science, 3rd Semester", ps: "الفلاح پوهنتون — کمپیوټر ساینس، درېیم سمسټر" } },
  { label: { en: "Interests", ps: "لېوالتیاوې" }, value: { en: "Java, full-stack development, cybersecurity, AI, software engineering", ps: "Java، فل‌سټک ډیولپمنټ، سایبر امنیت، مصنوعي ځیرکتیا، سافټویر انجنیري" } },
  { label: { en: "Learning language", ps: "د زده‌کړې ژبه" }, value: { en: "Pashto explanations with English technical terms", ps: "پښتو تشریح له انګلیسي تخنیکي اصطلاحاتو سره" } },
];

export const mindset: Bi[] = [
  { en: "Discipline and consistency, even when motivation is low", ps: "نظم او دوام، حتی کله چې هڅونه ټیټه وي" },
  { en: "Practical knowledge over memorizing definitions", ps: "عملي پوهه د تعریفونو له یادولو غوره ده" },
  { en: "Building real-world applications, not only studying theory", ps: "رښتیني اپلیکېشنونه جوړول، نه یوازې نظریه لوستل" },
  { en: "Becoming independent in solving technical problems", ps: "په تخنیکي ستونزو حلولو کې خپلواک کېدل" },
  { en: "Taking calculated risks toward clear goals", ps: "د روښانه موخو لپاره حساب شوي خطرونه اخیستل" },
  { en: "A healthy obsession with programming", ps: "له پروګرامینګ سره سالمه لیوالتیا" },
];

export const subjects: Bi[] = [
  "Programming Fundamentals", "Object-Oriented Programming", "Data Communication",
  "Operating System Design", "Discrete Mathematics", "Database Management Systems",
  "Computer Networks", "Software Engineering", "Mathematics", "Cybersecurity",
  "Computer Science Fundamentals",
].map((s) => ({ en: s, ps: s }));

export const presentations: Bi[] = [
  { en: "Matrices", ps: "ماټرېکسونه (Matrices)" },
  { en: "Functions", ps: "فانکشنونه (Functions)" },
  { en: "Blocking and Non-Blocking I/O", ps: "Blocking او Non-Blocking I/O" },
];

export const historicalMarks: { subject: Bi; marks: string }[] = [
  { subject: { en: "Data Communication", ps: "Data Communication" }, marks: "11/20" },
  { subject: { en: "Operating System Design", ps: "Operating System Design" }, marks: "15/20" },
  { subject: { en: "Discrete Mathematics", ps: "Discrete Mathematics" }, marks: "19/20" },
  { subject: { en: "Object-Oriented Programming", ps: "Object-Oriented Programming" }, marks: "17/20" },
  { subject: { en: "Moral System of Islam", ps: "د اسلام اخلاقي نظام" }, marks: "17/20" },
  { subject: { en: "Social System of Islam", ps: "د اسلام ټولنیز نظام" }, marks: "20/20" },
];

export const roadmapAreas: { title: Bi; items: string[] }[] = [
  { title: { en: "Programming Languages (learning targets)", ps: "پروګرامینګ ژبې (د زده‌کړې موخې)" }, items: ["Java", "JavaScript", "TypeScript", "Python", "C++", "SQL"] },
  { title: { en: "Frontend Development", ps: "فرنټ‌اینډ ډیولپمنټ" }, items: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design", "UI/UX", "Frontend Architecture"] },
  { title: { en: "Backend Development", ps: "بیک‌اینډ ډیولپمنټ" }, items: ["Java", "Spring Framework", "Spring Boot", "Spring Security", "REST APIs", "Authentication", "Authorization", "Backend Architecture"] },
  { title: { en: "Databases", ps: "ډیټابېسونه" }, items: ["MySQL", "PostgreSQL", "Database Design", "SQL", "Database Security", "Optimization", "Transactions"] },
  { title: { en: "Software Engineering", ps: "سافټویر انجنیري" }, items: ["OOP", "Data Structures", "Algorithms", "Design Patterns", "SOLID", "Clean Code", "Architecture", "Testing", "Git & GitHub", "Deployment", "System Design"] },
];

export const javaRoadmap: { phase: Bi; topics: string[] }[] = [
  { phase: { en: "1. Java Basics", ps: "۱. د Java بنسټونه" }, topics: ["Basic Syntax", "Lifecycle of a Program", "Data Types", "Variables and Scopes", "Type Casting", "Strings and Methods", "Math Operations", "Arrays ← current position", "Conditionals", "Loops", "Basics of OOP"] },
  { phase: { en: "2. Object-Oriented Programming", ps: "۲. آبجکټ-اورینټډ پروګرامینګ" }, topics: ["Classes and Objects", "Attributes and Methods", "Access Specifiers", "Static Keyword", "Final Keyword", "Nested Classes", "Packages", "Object Lifecycle", "Inheritance", "Abstraction", "Method Chaining", "Encapsulation", "Interfaces", "Enums", "Record", "Method Overloading", "Method Overriding", "Initializer Block", "Static vs Dynamic Binding", "Pass by Value / Reference"] },
  { phase: { en: "3. Advanced Java", ps: "۳. پرمختللی Java" }, topics: ["Exception Handling", "Lambda Expressions", "Annotations", "Modules", "Optionals"] },
  { phase: { en: "4. Java Collections", ps: "۴. Java Collections" }, topics: ["Array vs ArrayList", "List", "Set", "Map", "Collections Framework"] },
];

export const ambitions: Bi[] = [
  { en: "Become a professional Software Engineer, reaching Senior Full-Stack level", ps: "مسلکي سافټویر انجنیر کېدل، تر سینیر فل‌سټک کچې پورې" },
  { en: "Become an excellent Java programmer", ps: "ښه Java پروګرامر کېدل" },
  { en: "Develop professional applications and ATAL products", ps: "مسلکي اپلیکېشنونه او ATAL محصولات جوړول" },
  { en: "Build my own software company and technology brand", ps: "خپل سافټویر شرکت او ټکنالوژي برانډ جوړول" },
  { en: "Become proficient in cybersecurity (legal, authorized practice)", ps: "په سایبر امنیت کې مهارت (قانوني او اجازه لرونکی تمرین)" },
  { en: "Improve English communication from A0 toward C2", ps: "انګلیسي اړیکه له A0 څخه تر C2 پورې ښه کول" },
  { en: "Achieve financial independence through technology", ps: "د ټکنالوژۍ له لارې مالي خپلواکي" },
  { en: "Build complete software systems independently", ps: "په خپلواکه توګه بشپړ سافټویر سیسټمونه جوړول" },
];

export const brands: { name: string; desc: Bi; href?: string }[] = [
  {
    name: "ATAL CODE ACADEMY",
    desc: { en: "Educational programming platform with lessons for different programming languages, in Pashto.", ps: "تعلیمي پروګرامینګ پلیټفارم چې د بېلابېلو ژبو درسونه په پښتو کې وړاندې کوي." },
    href: "https://atal-code-academy.netlify.app/",
  },
  {
    name: "ATAL TECH",
    desc: { en: "Daily programming education content series on Facebook — Java first, beginner-friendly, practical.", ps: "په Facebook کې ورځنی پروګرامینګ تعلیمي لړۍ — لومړی Java، د پیل کونکو لپاره، عملي." },
  },
  {
    name: "ATAL",
    desc: { en: "My personal technology brand: Learn • Build • Innovate • Succeed.", ps: "زما شخصي ټکنالوژي برانډ: زده کړه • جوړ کړه • نوښت وکړه • بریالی شه." },
  },
];

export const currentlyLearning: string[] = [
  "JavaScript", "TypeScript", "Python", "SQL", "React", "Spring Boot",
  "HTML5", "CSS3", "MySQL", "PostgreSQL", "Cybersecurity", "AI",
  "Data Structures", "Algorithms", "REST APIs", "Git & GitHub",
];

export interface PlannedProject {
  slug: string;
  title: string;
  status: Bi;
  purpose: Bi;
  tech: string[];
  modules: Bi[];
  design: Bi;
  accent: string;
  icon: "campus" | "properties" | "finance";
}

export const plannedProjects: PlannedProject[] = [
  {
    slug: "atal-smart-campus",
    title: "ATAL SMART CAMPUS",
    status: { en: "In Development / Planned", ps: "په جوړېدو کې / پلان شوی" },
    purpose: { en: "A professional University Management System to help manage university operations digitally.", ps: "مسلکي پوهنتون مدیریت سیسټم چې د پوهنتون چارې په ډیجیټل بڼه اداره کړي." },
    tech: ["Java", "JavaFX", "MySQL", "JDBC"],
    modules: ["Student Management", "Teacher Management", "Course Management", "Department Management", "Attendance", "Examinations", "Results", "Fees", "Reports", "Dashboard", "Authentication", "Admin Controls"].map((m) => ({ en: m, ps: m })),
    design: { en: "Modern desktop application — dark navy, cyan accents, professional dashboard.", ps: "عصري ډېسکټاپ اپلیکېشن — تیاره نیلي، سیان رنګونه، مسلکي ډشبورډ." },
    accent: "#00d9ff",
    icon: "campus",
  },
  {
    slug: "atal-properties",
    title: "ATAL PROPERTIES",
    status: { en: "In Development / Planned", ps: "په جوړېدو کې / پلان شوی" },
    purpose: { en: "A professional real-estate management platform for listings, sales, and rentals.", ps: "مسلکي املاکو مدیریت پلیټفارم د اعلانونو، پلور او کرایې لپاره." },
    tech: ["Java", "Spring Boot", "Spring Security", "Backend APIs", "Databases"],
    modules: ["Property Listings", "Sales", "Rentals", "Categories", "Images & Videos", "User Accounts", "Agent Profiles", "Admin Dashboard", "Search & Filters", "Payments", "Subscriptions", "Reports"].map((m) => ({ en: m, ps: m })),
    design: { en: "Professional interface with a reliable, secure backend.", ps: "مسلکي انټرفېس له باوري او خوندي بیک‌اینډ سره." },
    accent: "#34d399",
    icon: "properties",
  },
  {
    slug: "atal-finance",
    title: "ATAL FINANCE",
    status: { en: "In Development / Planned", ps: "په جوړېدو کې / پلان شوی" },
    purpose: { en: "A personal financial management application — income, expenses, savings, debts, budgets, and reports.", ps: "شخصي مالي مدیریت اپلیکېشن — عاید، لګښتونه، سپما، پورونه، بودیجه او راپورونه." },
    tech: ["Dark & Light Themes", "Charts & Analytics", "PDF / Excel Export", "English + Pashto"],
    modules: ["Income", "Expenses", "Savings", "Debt Management", "Credit", "Bank Accounts", "Multi-Currency", "Budgets", "Reports", "Charts", "Notifications", "Security"].map((m) => ({ en: m, ps: m })),
    design: { en: "Luxury finance branding — navy & black, gold & cyan, customizable dashboard.", ps: "لوکس مالي برانډ — نیلي او تور، طلایي او سیان، د خوښې وړ ډشبورډ." },
    accent: "#fbbf24",
    icon: "finance",
  },
];

export const profileTexts = {
  identityTitle: { en: "Identity", ps: "هویت" } as Bi,
  mindsetTitle: { en: "Mindset", ps: "ذهنیت" } as Bi,
  careerTitle: { en: "Career Goal & Learning Roadmap", ps: "مسلکي موخه او د زده‌کړې نقشه" } as Bi,
  careerNote: {
    en: "These are my learning targets on the road to Senior Full-Stack Software Engineer — not claimed expertise. Confirmed skills today: Java and C++.",
    ps: "دا د سینیر فل‌سټک سافټویر انجنیر په لاره کې زما د زده‌کړې موخې دي — ادعا شوی مهارت نه دی. نن تایید شوي مهارتونه: Java او C++.",
  } as Bi,
  javaTitle: { en: "My Java Roadmap", ps: "زما د Java نقشه" } as Bi,
  javaNote: {
    en: "Current recorded position: Java Basics — Topic 8: Arrays. I move forward step by step, without skipping.",
    ps: "اوسنی ثبت شوی ځای: د Java بنسټونه — ۸مه موضوع: Arrays. زه ګام په ګام مخ ته ځم، بې له پرېښودو.",
  } as Bi,
  cyberTitle: { en: "Cybersecurity Interest", ps: "د سایبر امنیت لېوالتیا" } as Bi,
  cyber: {
    en: "I am learning computer networks, Linux, network and web application security, and defensive security — always practically and legally, in authorized labs and controlled environments.",
    ps: "زه کمپیوټري شبکې، Linux، د شبکې او وېب اپلیکېشن امنیت او دفاعي امنیت زده کوم — تل په عملي او قانوني توګه، په اجازه لرونکو لابراتوارونو کې.",
  } as Bi,
  englishTitle: { en: "English Mastery Goal", ps: "د انګلیسي مهارت موخه" } as Bi,
  english: {
    en: "From absolute beginner to advanced: A0 → A1 → A2 → B1 → B2 → C1 → C2 — grammar, vocabulary, speaking, listening, reading, and writing, with Pashto meanings along the way.",
    ps: "له بشپړ پیل څخه تر پرمختللې کچې: A0 → A1 → A2 → B1 → B2 → C1 → C2 — ګرامر، لغتونه، خبرې، اورېدل، لوستل او لیکل، له پښتو معناوو سره.",
  } as Bi,
  brandsTitle: { en: "My Brands", ps: "زما برانډونه" } as Bi,
  ambitionsTitle: { en: "Ambitions", ps: "هیلې او موخې" } as Bi,
  subjectsTitle: { en: "Academic Subjects", ps: "اکاډمیک مضمونونه" } as Bi,
  presentationsTitle: { en: "University Presentations", ps: "پوهنتوني پریزنټېشنونه" } as Bi,
  marksTitle: { en: "Previous Assessment Marks (Historical)", ps: "مخکیني ارزونې نمرې (تاریخي)" } as Bi,
  marksNote: {
    en: "Historical assessment results I previously shared (each out of 20) — not necessarily my current grades.",
    ps: "مخکیني ارزونې پایلې چې ما شریکې کړې وې (هره له ۲۰ څخه) — اړینه نه ده چې اوسنۍ نمرې مې وي.",
  } as Bi,
  subjectCol: { en: "Subject", ps: "مضمون" } as Bi,
  marksCol: { en: "Marks", ps: "نمرې" } as Bi,
  plannedNote: {
    en: "These projects are my planned / in-development visions. They are not finished products yet — planned modules and technology direction are shown honestly, with no fake demos or screenshots.",
    ps: "دا پروژې زما پلان شوي / په جوړېدو کې لیدلوري دي. لا بشپړ محصولات نه دي — پلان شوي ماډلونه او ټکنالوژي په رښتینې توګه ښودل شوي، بې له جعلي بېلګو او انځورونو.",
  } as Bi,
  plannedModules: { en: "Planned Modules", ps: "پلان شوي ماډلونه" } as Bi,
  plannedTech: { en: "Planned Technology Direction", ps: "پلان شوی ټکنالوژي لوری" } as Bi,
  learningTitle: { en: "Currently Learning / Learning Roadmap", ps: "اوس زده کوم / د زده‌کړې نقشه" } as Bi,
  learningNote: {
    en: "Areas I am actively learning or targeting next. These are learning goals, not claimed expertise.",
    ps: "هغه برخې چې زه یې په فعاله توګه زده کوم یا راتلونکې موخې مې دي. دا د زده‌کړې موخې دي، ادعا شوی مهارت نه دی.",
  } as Bi,
  confirmedTitle: { en: "Confirmed Skills", ps: "تایید شوي مهارتونه" } as Bi,
};
