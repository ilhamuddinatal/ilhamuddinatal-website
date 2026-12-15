export const locales = ["en", "ps"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dir = (l: Locale) => (l === "ps" ? "rtl" : "ltr");

const en = {
  brand: "ILHAMUDDIN ATAL",
  title: "Web Developer",
  slogan: "Building Ideas Into Reality.",
  intro:
    "I am Ilhamuddin Atal, a passionate Web Developer focused on building modern, innovative, and user-friendly digital solutions.",
  nav: {
    home: "Home", about: "About", skills: "Skills", projects: "Projects",
    education: "Education", certificates: "Certificates", services: "Services",
    blog: "Blog", contact: "Contact", cv: "CV", search: "Search", learn: "Learn",
  },
  roles: ["Web Developer", "Java Learner", "C++ Programmer", "Future Full-Stack Engineer"],
  learn: {
    heading: "Learn Programming",
    badge: "ATAL CODE ACADEMY • Free Lessons",
    intro:
      "Step-by-step programming lessons in Pashto and English. Pick a language, read the explanation, study the example, and test yourself with a small exercise — just like a classroom, at your own pace.",
    note: "These are learning resources from ATAL CODE ACADEMY. They are lessons to study, not a list of my personal skills.",
    searchPlaceholder: "Search a language…",
    all: "All",
    categories: { web: "Web", programming: "Programming", data: "Data", mobile: "Mobile", systems: "Systems" },
    lessons: "lessons",
    languages: "Languages",
    totalLessons: "Lessons",
    startLearning: "Start Learning",
    viewAll: "View all languages",
    noResults: "No language matches your search.",
    lessonList: "Lessons",
    example: "Example",
    output: "Output",
    exercise: "Try it yourself",
    showAnswer: "Show answer",
    hideAnswer: "Hide answer",
    copy: "Copy",
    copied: "Copied!",
    previous: "Previous lesson",
    next: "Next lesson",
    backToLanguages: "All languages",
    markDone: "Mark as completed",
    completed: "Completed",
    progress: "Your progress",
  },
  buttons: {
    explore: "Explore My Work", about: "About Me", contact: "Contact Me",
    viewAll: "View all", readMore: "Read more", send: "Send Message",
    backHome: "Back to Home", emailMe: "Email Me", whatsapp: "WhatsApp",
  },
  home: {
    badge: "Web Developer • Alfalah University",
    featuredProjects: "Featured Projects",
    projectsSoon:
      "My projects are currently in preparation. They will be published here only after their details, status, and screenshots are reviewed and approved.",
    skillsPreview: "Skills",
    skillsNote: "Currently confirmed skills. This list grows as I learn and build.",
    educationPreview: "Education",
    learnTitle: "Learn Programming — Free Lessons",
    learnText:
      "From ATAL CODE ACADEMY: step-by-step lessons in Pashto and English, with examples, outputs, and exercises.",
    contactTitle: "Let's build something together",
    contactText:
      "Have an idea, a project, or a question about web development? Send a message and I will get back to you.",
  },
  about: {
    heading: "About Me",
    p1: "I am Ilhamuddin Atal, a passionate Web Developer focused on building modern, innovative, and user-friendly digital solutions.",
    p2: "I study Computer Science at Alfalah University and I am currently in my 3rd semester. My academic journey is building the foundation for my work in software and web development.",
    interestsTitle: "Professional Interests",
    interests: ["Modern web development", "Clean, user-friendly interfaces", "Innovative digital solutions", "Continuous learning in technology"],
    journeyTitle: "Programming Journey",
    journey:
      "My confirmed programming skills today are Java and C++. I am continuing to learn step by step, and this website will grow with my journey — new skills, projects, and writing will be added only when they are real and ready.",
    goalsTitle: "Goals & Vision",
    goals:
      "My goal is to build a strong, professional digital identity and to turn ideas into reality through clean, modern, and useful web experiences.",
    editableNote: "This section is editable from the admin dashboard.",
  },
  skills: {
    heading: "Skills",
    intro: "Only my currently confirmed skills are listed here. No percentages, no exaggeration — just what I am actively learning and using.",
    java: "Object-oriented programming, problem solving, and building structured applications.",
    cpp: "Programming fundamentals, logic building, and efficient problem solving.",
    growing: "More skills will be added here from the admin dashboard as I learn them.",
  },
  projects: {
    heading: "Projects",
    soonTitle: "Projects Coming Soon",
    soon:
      "My projects are in preparation and are not published yet. Each project will appear here only after I approve its description, completion status, screenshots, and public visibility.",
    status: "Status", technologies: "Technologies", features: "Features",
    liveDemo: "Live Demo", github: "GitHub",
  },
  education: {
    heading: "Education",
    university: "Alfalah University",
    faculty: "Computer Science",
    semester: "Current Semester: 3rd Semester",
    note: "Future education updates can be added from the admin dashboard.",
  },
  certificates: {
    heading: "Certificates",
    emptyTitle: "No certificates published yet",
    empty: "Certificates will appear here after they are uploaded through the admin dashboard. Nothing fake is displayed.",
  },
  services: {
    heading: "Services",
    intro: "Services I offer and continue to develop. Each service can be edited or disabled from the admin dashboard.",
    items: [
      { name: "Website Development", desc: "Modern, clean websites built around your goals and your audience." },
      { name: "Responsive Web Design", desc: "Layouts that look and work beautifully on desktop, tablet, and mobile." },
      { name: "Frontend Development", desc: "Interactive, user-friendly interfaces with attention to detail." },
      { name: "Web Application Development", desc: "Web applications focused on usability, structure, and growth." },
    ],
  },
  blog: {
    heading: "Blog",
    intro: "Programming and technology writing, in English and Pashto.",
    emptyTitle: "No articles published yet",
    empty: "The first articles are being prepared. Published posts will appear here; drafts are never shown publicly.",
    searchPlaceholder: "Search articles…",
    categories: "Categories", tags: "Tags", noResults: "No articles match your search.",
  },
  contact: {
    heading: "Contact",
    intro: "Send a message, or reach me directly:",
    email: "Email", whatsapp: "WhatsApp", github: "GitHub",
    name: "Your name", yourEmail: "Your email", subject: "Subject", message: "Message",
    success: "Thank you! Your message has been received.",
    error: "Something went wrong. Please try again, or contact me by email or WhatsApp.",
    notConfigured:
      "The contact form storage is not configured yet. Please reach me directly by email or WhatsApp — your message was not stored.",
    validation: "Please fill in all fields with a valid email address.",
    sending: "Sending…",
  },
  cv: {
    heading: "Resume / CV",
    placeholderTitle: "CV coming soon",
    placeholder:
      "My CV has not been uploaded yet. Once the real PDF is uploaded through the admin dashboard, it will be available to download here. No fake document is offered.",
    education: "Education", skills: "Skills", contact: "Contact",
  },
  privacy: {
    heading: "Privacy Policy",
    body: [
      "This website is the personal portfolio of Ilhamuddin Atal. It collects only the information you voluntarily submit through the contact form (name, email, subject, and message), used solely to respond to your enquiry.",
      "Contact messages are stored securely in a private database and are never sold or shared with third parties for marketing. You may request deletion of your message at any time by emailing ilhamuddinatal@gmail.com.",
      "Basic, privacy-respecting analytics may be used to understand visits. No advertising trackers are used.",
    ],
  },
  terms: {
    heading: "Terms & Conditions",
    body: [
      "By using this website you agree to use its content for lawful, personal, and informational purposes. The content, design, and branding belong to Ilhamuddin Atal unless otherwise stated.",
      "Project and service information is provided as-is and may be updated at any time. Nothing on this site creates a contractual obligation until agreed in writing.",
      "External links (such as GitHub or WhatsApp) are provided for convenience; their own terms and privacy policies apply.",
    ],
  },
  search: {
    heading: "Search",
    placeholder: "Search pages, skills, services…",
    noResults: "No results found.",
    hint: "Try: Java, services, education, contact…",
  },
  notFound: {
    heading: "404 — Page Not Found",
    text: "The page you are looking for does not exist or has not been published yet.",
  },
  footer: {
    rights: "All rights reserved.",
    privacy: "Privacy Policy", terms: "Terms & Conditions",
    built: "Building Ideas Into Reality.",
  },
  a11y: { skip: "Skip to content", menu: "Open menu", close: "Close menu", language: "Switch language" },
};

const ps: typeof en = {
  brand: "ILHAMUDDIN ATAL",
  title: "وېب ډیولپر",
  slogan: "نظرونه په حقیقت بدلول.",
  intro:
    "زه الهام‌الدین اټل یم، یو لیواله وېب ډیولپر چې په عصري، نوښتګرو او کاروونکي-دوستانه ډیجیټل حلونو جوړولو تمرکز کوم.",
  nav: {
    home: "کور", about: "زما په اړه", skills: "مهارتونه", projects: "پروژې",
    education: "زده کړې", certificates: "سندونه", services: "خدمتونه",
    blog: "بلاګ", contact: "اړیکه", cv: "CV", search: "لټون", learn: "زده‌کړه",
  },
  roles: ["وېب ډیولپر", "د Java زده کوونکی", "د C++ پروګرامر", "راتلونکی فل‌سټک انجنیر"],
  learn: {
    heading: "پروګرامینګ زده کړه",
    badge: "ATAL CODE ACADEMY • وړیا درسونه",
    intro:
      "ګام په ګام د پروګرامینګ درسونه په پښتو او انګلیسي کې. یوه ژبه وټاکه، تشریح ولوله، مثال وڅېړه او په کوچني تمرین کې ځان وازمایه — لکه ټولګی، په خپل سرعت سره.",
    note: "دا د ATAL CODE ACADEMY د زده‌کړې سرچینې دي. دا د مطالعې درسونه دي، زما د شخصي مهارتونو لېست نه دی.",
    searchPlaceholder: "ژبه ولټوئ…",
    all: "ټولې",
    categories: { web: "وېب", programming: "پروګرامینګ", data: "ډیټا", mobile: "موبایل", systems: "سیسټمونه" },
    lessons: "درسونه",
    languages: "ژبې",
    totalLessons: "درسونه",
    startLearning: "زده‌کړه پیل کړه",
    viewAll: "ټولې ژبې وګورئ",
    noResults: "هېڅ ژبه ستاسو له لټون سره سمون نه خوري.",
    lessonList: "درسونه",
    example: "مثال",
    output: "پایله (Output)",
    exercise: "پخپله یې هڅه وکړه",
    showAnswer: "ځواب وښیه",
    hideAnswer: "ځواب پټ کړه",
    copy: "کاپي",
    copied: "کاپي شو!",
    previous: "مخکینی درس",
    next: "بل درس",
    backToLanguages: "ټولې ژبې",
    markDone: "بشپړ شوی وګڼه",
    completed: "بشپړ شو",
    progress: "ستا پرمختګ",
  },
  buttons: {
    explore: "زما کار وګورئ", about: "زما په اړه", contact: "اړیکه ونیسئ",
    viewAll: "ټول وګورئ", readMore: "نور ولولئ", send: "پیغام واستوئ",
    backHome: "کور ته ستنېدل", emailMe: "ایمیل وکړئ", whatsapp: "واټس‌اپ",
  },
  home: {
    badge: "وېب ډیولپر • الفلاح پوهنتون",
    featuredProjects: "ځانګړې پروژې",
    projectsSoon:
      "زما پروژې اوس مهال په چمتووالي کې دي. دلته به یوازې هغه وخت خپرې شي چې جزئیات، حالت او انځورونه یې وڅېړل شي او تصویب شي.",
    skillsPreview: "مهارتونه",
    skillsNote: "اوسني تایید شوي مهارتونه. دا لېست زما له زده کړې سره یو ځای وده کوي.",
    educationPreview: "زده کړې",
    learnTitle: "پروګرامینګ زده کړه — وړیا درسونه",
    learnText:
      "د ATAL CODE ACADEMY څخه: ګام په ګام درسونه په پښتو او انګلیسي کې، له مثالونو، پایلو او تمرینونو سره.",
    contactTitle: "راځئ یو ځای څه جوړ کړو",
    contactText:
      "نظر، پروژه یا د وېب ډیولپمنټ په اړه پوښتنه لرئ؟ پیغام واستوئ، زه به ځواب درکړم.",
  },
  about: {
    heading: "زما په اړه",
    p1: "زه الهام‌الدین اټل یم، یو لیواله وېب ډیولپر چې په عصري، نوښتګرو او کاروونکي-دوستانه ډیجیټل حلونو جوړولو تمرکز کوم.",
    p2: "زه په الفلاح پوهنتون کې کمپیوټر ساینس لولم او اوس مهال په درېیم سمسټر کې یم. زما اکاډمیک سفر د سافټویر او وېب ډیولپمنټ په برخه کې زما د کار بنسټ جوړوي.",
    interestsTitle: "مسلکي لېوالتیاوې",
    interests: ["عصري وېب ډیولپمنټ", "پاک او کاروونکي-دوستانه انټرفېسونه", "نوښتګر ډیجیټل حلونه", "په ټکنالوژۍ کې پرله‌پسې زده کړه"],
    journeyTitle: "د پروګرامینګ سفر",
    journey:
      "نن زما تایید شوي پروګرامینګ مهارتونه Java او C++ دي. زه ګام په ګام زده کړه کوم، او دا وېب‌سایټ به زما له سفر سره وده وکړي — نوي مهارتونه، پروژې او لیکنې به یوازې هغه وخت ور زیاتې شي چې رښتینې او چمتو وي.",
    goalsTitle: "موخې او لیدلوری",
    goals:
      "زما موخه دا ده چې یو پیاوړی مسلکي ډیجیټل هویت جوړ کړم او نظرونه د پاکو، عصري او ګټورو وېب تجربو له لارې په حقیقت بدل کړم.",
    editableNote: "دا برخه د اډمین ډشبورډ څخه سمون وړ ده.",
  },
  skills: {
    heading: "مهارتونه",
    intro: "دلته یوازې زما اوسني تایید شوي مهارتونه لېست شوي دي. سلنه نشته، مبالغه نشته — یوازې هغه چې زه یې په فعاله توګه زده کوم او کاروم.",
    java: "آبجکټ-اورینټډ پروګرامینګ، د ستونزو حل او منظم اپلیکېشنونه جوړول.",
    cpp: "د پروګرامینګ بنسټونه، منطق جوړول او اغېزمن د ستونزو حل.",
    growing: "نور مهارتونه به د اډمین ډشبورډ له لارې دلته ور زیات شي، کله چې یې زده کړم.",
  },
  projects: {
    heading: "پروژې",
    soonTitle: "پروژې ژر راځي",
    soon:
      "زما پروژې په چمتووالي کې دي او لا خپرې شوې نه دي. هره پروژه به دلته یوازې هغه وخت ښکاره شي چې زه یې تشریح، د بشپړېدو حالت، انځورونه او عامه ښکاره کېدل تصویب کړم.",
    status: "حالت", technologies: "ټکنالوژۍ", features: "ځانګړتیاوې",
    liveDemo: "ژوندۍ بېلګه", github: "GitHub",
  },
  education: {
    heading: "زده کړې",
    university: "الفلاح پوهنتون",
    faculty: "کمپیوټر ساینس",
    semester: "اوسنی سمسټر: درېیم سمسټر",
    note: "راتلونکي تعلیمي تازه معلومات د اډمین ډشبورډ له لارې ور زیاتېدای شي.",
  },
  certificates: {
    heading: "سندونه",
    emptyTitle: "تر اوسه هېڅ سند نه دی خپور شوی",
    empty: "سندونه به دلته هغه وخت ښکاره شي چې د اډمین ډشبورډ له لارې اپلوډ شي. هېڅ جعلي سند نه ښودل کېږي.",
  },
  services: {
    heading: "خدمتونه",
    intro: "هغه خدمتونه چې زه یې وړاندې کوم او پرې کار کوم. هر خدمت د اډمین ډشبورډ څخه سمون او بندېدای شي.",
    items: [
      { name: "د وېب‌سایټ جوړول", desc: "عصري او پاک وېب‌سایټونه ستاسو د موخو او لیدونکو پر بنسټ." },
      { name: "ځواب ویونکی وېب ډیزاین", desc: "هغه بڼې چې په ډېسکټاپ، ټابلیټ او موبایل کې ښکلې ښکاري او کار کوي." },
      { name: "فرنټ‌اینډ ډیولپمنټ", desc: "تعاملي او کاروونکي-دوستانه انټرفېسونه له جزئیاتو سره پاملرنه." },
      { name: "د وېب اپلیکېشن جوړول", desc: "وېب اپلیکېشنونه چې په کارېدنه، جوړښت او ودې تمرکز لري." },
    ],
  },
  blog: {
    heading: "بلاګ",
    intro: "د پروګرامینګ او ټکنالوژۍ لیکنې، په انګلیسي او پښتو کې.",
    emptyTitle: "تر اوسه هېڅ مقاله نه ده خپره شوې",
    empty: "لومړۍ مقالې په چمتووالي کې دي. خپرې شوې لیکنې به دلته ښکاره شي؛ مسودې هېڅکله په عامه توګه نه ښودل کېږي.",
    searchPlaceholder: "مقالې ولټوئ…",
    categories: "کټګورۍ", tags: "ټاګونه", noResults: "هېڅ مقاله ستاسو له لټون سره سمون نه خوري.",
  },
  contact: {
    heading: "اړیکه",
    intro: "پیغام واستوئ، یا په مستقیمه توګه اړیکه ونیسئ:",
    email: "ایمیل", whatsapp: "واټس‌اپ", github: "GitHub",
    name: "ستاسو نوم", yourEmail: "ستاسو ایمیل", subject: "موضوع", message: "پیغام",
    success: "مننه! ستاسو پیغام ترلاسه شو.",
    error: "یو څه غلط شو. بیا هڅه وکړئ، یا د ایمیل او واټس‌اپ له لارې اړیکه ونیسئ.",
    notConfigured:
      "د اړیکې فورمې ذخیره لا نه ده تنظیم شوې. مهرباني وکړئ د ایمیل یا واټس‌اپ له لارې په مستقیمه توګه اړیکه ونیسئ — ستاسو پیغام ذخیره نه شو.",
    validation: "مهرباني وکړئ ټولې برخې له سم ایمیل سره ډکې کړئ.",
    sending: "استول کېږي…",
  },
  cv: {
    heading: "لنډیز / CV",
    placeholderTitle: "CV ژر راځي",
    placeholder:
      "زما CV لا نه دی اپلوډ شوی. کله چې رښتینی PDF د اډمین ډشبورډ له لارې اپلوډ شي، دلته به د ډاونلوډ لپاره شتون ولري. هېڅ جعلي سند نه وړاندې کېږي.",
    education: "زده کړې", skills: "مهارتونه", contact: "اړیکه",
  },
  privacy: {
    heading: "د محرمیت تګلاره",
    body: [
      "دا وېب‌سایټ د الهام‌الدین اټل شخصي پورټ‌فولیو دی. یوازې هغه معلومات راټولوي چې تاسو یې په خپله خوښه د اړیکې فورمې له لارې استوئ (نوم، ایمیل، موضوع او پیغام)، او یوازې ستاسو پوښتنې ته د ځواب لپاره کارېږي.",
      "د اړیکې پیغامونه په خوندي خصوصي ډیټابېس کې ذخیره کېږي او هېڅکله د بازار موندنې لپاره نه پلورل کېږي او نه شریکېږي. تاسو هر وخت د خپل پیغام د ړنګولو غوښتنه کولای شئ: ilhamuddinatal@gmail.com",
      "ښايي بنسټیز، محرمیت-درناوی کوونکي انالېټیکس د لیدنو د پوهېدو لپاره وکارېږي. د اعلاناتو ټرېکرونه نه کارېږي.",
    ],
  },
  terms: {
    heading: "شرایط او احکام",
    body: [
      "د دې وېب‌سایټ په کارولو سره تاسو منئ چې منځپانګه یې د قانوني، شخصي او معلوماتي موخو لپاره کاروئ. منځپانګه، ډیزاین او برانډ د الهام‌الدین اټل دي، پرته له دې چې بل ډول ویل شوي وي.",
      "د پروژو او خدمتونو معلومات همداسې وړاندې کېږي او هر وخت تازه کېدای شي. په دې سایټ کې هېڅ شی تر هغې تړوني ژمنه نه جوړوي چې په لیکلې بڼه هوکړه ونه شي.",
      "بهرني لینکونه (لکه GitHub یا واټس‌اپ) د اسانتیا لپاره دي؛ د هغوی خپل شرایط او د محرمیت تګلارې پلي کېږي.",
    ],
  },
  search: {
    heading: "لټون",
    placeholder: "پاڼې، مهارتونه، خدمتونه ولټوئ…",
    noResults: "هېڅ پایله ونه موندل شوه.",
    hint: "هڅه وکړئ: Java، خدمتونه، زده کړې، اړیکه…",
  },
  notFound: {
    heading: "۴۰۴ — پاڼه ونه موندل شوه",
    text: "هغه پاڼه چې تاسو یې لټوئ شتون نه لري یا لا خپره شوې نه ده.",
  },
  footer: {
    rights: "ټول حقونه خوندي دي.",
    privacy: "د محرمیت تګلاره", terms: "شرایط او احکام",
    built: "نظرونه په حقیقت بدلول.",
  },
  a11y: { skip: "منځپانګې ته لاړ شئ", menu: "مینو پرانیزئ", close: "مینو بند کړئ", language: "ژبه بدله کړئ" },
};

export const dictionaries = { en, ps };
export type Dictionary = typeof en;
export const getDict = (l: Locale): Dictionary => dictionaries[l];
