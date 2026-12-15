import type { Language } from "./types";

export const languagesC: Language[] = [
  {
    slug: "nodejs",
    name: "Node.js",
    tagline: {
      en: "Run JavaScript on servers and build fast web apps.",
      ps: "JavaScript په سرور وچلوئ او چټک ویب اپونه جوړ کړئ.",
    },
    color: "#3c873a",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to Node.js", ps: "د Node.js پیژندنه" },
        body: {
          en: "Node.js lets you run JavaScript outside the browser, directly on a computer or server. It uses the V8 engine from Chrome, so the same language you use for web pages can also read files, talk to databases, and answer network requests.\n\nNode is built around events and non-blocking work: while one request waits for a file or database, Node can serve other requests instead of standing still. That makes it a popular choice for APIs and real-time apps. To run a file, save it as app.js and type node app.js in your terminal.",
          ps: "Node.js تاسو ته اجازه درکوي چې JavaScript له براوزر څخه بهر، مستقیم په کمپیوټر یا سرور وچلوئ. دا د Chrome له V8 انجن څخه کار اخلي، نو هماغه ژبه چې د ویب پاڼو لپاره یې کاروئ، فایلونه هم لوستلی شي، له ډیټابیس سره خبرې کولی شي او شبکې غوښتنو ته ځواب ورکولی شي.\n\nNode د پېښو (events) او نه درېدونکي کار پر بنسټ جوړ دی: کله چې یوه غوښتنه د فایل یا ډیټابیس انتظار کوي، Node نورو غوښتنو ته خدمت کولی شي. له همدې امله دا د API او ریښتیني وخت اپونو لپاره مشهور دی. د فایل چلولو لپاره یې app.js وساتئ او په ټرمینل کې node app.js ولیکئ.",
        },
        code: `const city = "Kabul";
const year = 2026;
console.log("Hello from Node.js!");
console.log("City:", city);
console.log("Year:", year);`,
        output: `Hello from Node.js!
City: Kabul
Year: 2026`,
        exercise: {
          en: "Change the city to your own city and add a line that prints your name.",
          ps: "ښار خپل ښار ته بدل کړئ او یوه کرښه ورزیاته کړئ چې ستاسو نوم چاپ کړي.",
        },
        answer: {
          en: "Set const city to your city, then add console.log with your name and run node app.js again.",
          ps: "const city خپل ښار ته وټاکئ، بیا د خپل نوم سره console.log ورزیات کړئ او node app.js بیا وچلوئ.",
        },
      },
      {
        slug: "modules",
        title: { en: "Modules", ps: "ماډیولونه" },
        body: {
          en: "A module is a reusable piece of code kept in its own file. Node ships with many built-in modules, and you load one with require(). For example, the os module tells you about the operating system, and path helps you work with file paths safely on every platform.\n\n- require(\"os\") loads a built-in module\n- require(\"./helper\") loads your own file\n- module.exports shares values from your file\n\nSplitting code into modules keeps each file small and easy to test. A good habit is one clear job per file.",
          ps: "ماډیول د کوډ یوه بیا کارېدونکې ټوټه ده چې په خپل فایل کې ساتل کېږي. Node ډېر جوړ شوي ماډیولونه لري او تاسو یې په require() سره راوړئ. د بېلګې په توګه، os ماډیول د عملیاتي سیسټم په اړه معلومات درکوي او path په هر پلیټفارم کې د فایل لارو سره په خوندي ډول کار کولو کې مرسته کوي.\n\n- require(\"os\") جوړ شوی ماډیول راوړي\n- require(\"./helper\") ستاسو خپل فایل راوړي\n- module.exports ستاسو له فایل څخه ارزښتونه شریکوي\n\nکوډ په ماډیولونو وېشل هر فایل کوچنی او ازمېښت یې اسانه کوي. ښه عادت دا دی چې هر فایل یو روښانه کار ولري.",
        },
        code: `const path = require("path");

const file = path.join("lessons", "day1", "notes.txt");
console.log(file);
console.log("Folder:", path.dirname(file));
console.log("Name:", path.basename(file));`,
        output: `lessons/day1/notes.txt
Folder: lessons/day1
Name: notes.txt`,
        exercise: {
          en: "Use path.extname() to print the extension of notes.txt.",
          ps: "د notes.txt د توسیع چاپولو لپاره path.extname() وکاروئ.",
        },
        answer: {
          en: "console.log(path.extname(file)); prints .txt",
          ps: "console.log(path.extname(file)); .txt چاپوي",
        },
      },
      {
        slug: "file-system",
        title: { en: "File System", ps: "فایل سیسټم" },
        body: {
          en: "The built-in fs module reads and writes files. fs.writeFileSync() saves text to a file, and fs.readFileSync() reads it back. The word Sync means Node waits until the job is finished before moving to the next line, which is simple and fine for small scripts.\n\nAlways pass the encoding \"utf8\" when you want readable text instead of raw bytes. For bigger apps, prefer the async versions so the server stays responsive, but start with the sync versions while learning because the order of steps is easy to follow.",
          ps: "جوړ شوی fs ماډیول فایلونه لولي او لیکي. fs.writeFileSync() متن په فایل کې ساتي او fs.readFileSync() یې بېرته لولي. Sync یعنې Node تر هغه وخته انتظار کوي چې کار ختم شي، بیا بلې کرښې ته ځي؛ دا د کوچنیو سکریپټونو لپاره ساده او سم دی.\n\nکله چې لوستل کېدونکی متن غواړئ، تل \"utf8\" انکوډینګ ورکړئ. د لویو اپونو لپاره async بڼې غوره دي څو سرور ځواب ورکوونکی پاتې شي، خو د زده کړې پر مهال له sync بڼو پیل وکړئ ځکه د ګامونو ترتیب یې اسانه تعقیبېږي.",
        },
        code: `const fs = require("fs");

fs.writeFileSync("message.txt", "Learning Node step by step.");
const text = fs.readFileSync("message.txt", "utf8");
console.log(text);
console.log("Characters:", text.length);`,
        output: `Learning Node step by step.
Characters: 27`,
        exercise: {
          en: "Write two lines into a file called diary.txt, then read and print it.",
          ps: "په diary.txt نومي فایل کې دوه کرښې ولیکئ، بیا یې ولولئ او چاپ یې کړئ.",
        },
        answer: {
          en: "Use writeFileSync with a string containing \\n between the lines, then readFileSync with \"utf8\".",
          ps: "writeFileSync د هغه متن سره وکاروئ چې د کرښو ترمنځ \\n ولري، بیا readFileSync له \"utf8\" سره وکاروئ.",
        },
      },
      {
        slug: "http-server",
        title: { en: "HTTP Server", ps: "HTTP سرور" },
        body: {
          en: "With the http module you can build a web server in a few lines, without any extra library. http.createServer() receives a function that runs for every visitor: req holds the request, and res is how you send the reply back.\n\nSet a status code and content type with res.writeHead(), finish with res.end(), and start listening on a port such as 3000. Open http://localhost:3000 in a browser to see your page. Press Ctrl+C in the terminal to stop the server.",
          ps: "د http ماډیول په مرسته تاسو په څو کرښو کې، له اضافي کتابتون پرته، ویب سرور جوړولی شئ. http.createServer() یو فنکشن اخلي چې د هر لیدونکي لپاره چلېږي: req غوښتنه لري او res هغه لاره ده چې ځواب بېرته لېږئ.\n\nد res.writeHead() په مرسته status code او د محتوا ډول وټاکئ، په res.end() یې ختم کړئ او په 3000 پورټ اورېدل پیل کړئ. په براوزر کې http://localhost:3000 پرانیزئ څو خپله پاڼه وګورئ. د سرور درولو لپاره په ټرمینل کې Ctrl+C کېکاږئ.",
        },
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Welcome to my first server!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`,
        output: `Server running at http://localhost:3000`,
        exercise: {
          en: "Change the reply so it also shows the requested URL from req.url.",
          ps: "ځواب داسې بدل کړئ چې له req.url څخه غوښتل شوی URL هم وښيي.",
        },
        answer: {
          en: "Use res.end(\"You asked for: \" + req.url); inside the handler.",
          ps: "په handler کې res.end(\"You asked for: \" + req.url); وکاروئ.",
        },
      },
      {
        slug: "npm",
        title: { en: "NPM Packages", ps: "د NPM پیکجونه" },
        body: {
          en: "npm is the package manager that comes with Node. It lets you download ready-made libraries instead of writing everything yourself. Running npm init -y creates a package.json file that lists your project name, scripts, and the packages you depend on.\n\n- npm install <name> adds a package\n- Installed code lives in the node_modules folder\n- Never edit node_modules by hand\n\nBefore installing, check that a package is popular and recently updated. Fewer, trusted dependencies keep your project safer and faster to install.",
          ps: "npm هغه پیکج مدیر دی چې له Node سره راځي. دا تاسو ته اجازه درکوي چې چمتو کتابتونونه ډاونلوډ کړئ، پر ځای د دې چې هر څه پخپله ولیکئ. npm init -y چلول package.json فایل جوړوي چې ستاسو د پروژې نوم، سکریپټونه او هغه پیکجونه لري چې پرې تکیه کوئ.\n\n- npm install <name> یو پیکج ورزیاتوي\n- نصب شوی کوډ په node_modules فولډر کې وي\n- node_modules هېڅکله په لاس مه بدلوئ\n\nله نصبولو مخکې وګورئ چې پیکج مشهور او په دې وروستیو کې تازه شوی وي. لږ او باوري پیکجونه پروژه خوندي او نصب یې چټک ساتي.",
        },
        code: `// After: npm init -y
// package.json can hold scripts like this:
const pkg = {
  name: "my-app",
  scripts: { start: "node app.js" }
};

console.log("Project:", pkg.name);
console.log("Start command:", pkg.scripts.start);`,
        output: `Project: my-app
Start command: node app.js`,
        exercise: {
          en: "Which command installs a package and saves it to package.json?",
          ps: "کوم کمانډ پیکج نصبوي او په package.json کې یې ساتي؟",
        },
        answer: {
          en: "npm install followed by the package name, for example npm install express.",
          ps: "npm install او ورپسې د پیکج نوم، د بېلګې په توګه npm install express.",
        },
      },
      {
        slug: "async",
        title: { en: "Async and Promises", ps: "Async او Promise" },
        body: {
          en: "Some jobs take time: reading a file, calling an API, or waiting on a timer. Node starts the job and keeps working; when the result is ready, your callback or promise runs. This is why setTimeout does not freeze the lines after it.\n\nModern code prefers async and await, which reads like normal step-by-step code while still being non-blocking. Mark the function async, then await the promise. Wrap risky code in try/catch so errors are handled instead of crashing the app.",
          ps: "ځینې کارونه وخت نیسي: فایل لوستل، API ته زنګ، یا ټایمر ته انتظار. Node کار پیلوي او خپل کار ته دوام ورکوي؛ کله چې پایله چمتو شي، ستاسو callback یا promise چلېږي. له همدې امله setTimeout ورپسې کرښې نه دروي.\n\nعصري کوډ async او await غوره ګڼي، چې د عادي ګام په ګام کوډ په څېر لوستل کېږي خو بیا هم نه درېږي. فنکشن async وټاکئ او بیا promise ته await وکړئ. خطرناک کوډ په try/catch کې واچوئ څو تېروتنې سمبالې شي او اپ ونه غورځېږي.",
        },
        code: `function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Start");
  await wait(100);
  console.log("After waiting");
}

main();
console.log("This prints second");`,
        output: `Start
This prints second
After waiting`,
        exercise: {
          en: "Why does \"This prints second\" appear before \"After waiting\"?",
          ps: "ولې \"This prints second\" له \"After waiting\" مخکې ښکاري؟",
        },
        answer: {
          en: "await pauses only main(); Node continues with the next line while the timer runs.",
          ps: "await یوازې main() دروي؛ Node د ټایمر پر مهال بلې کرښې ته دوام ورکوي.",
        },
      },
      {
        slug: "setup-and-first-script",
        title: { en: "Setup and Your First Script", ps: "نصب او ستاسو لومړی سکریپټ" },
        body: {
          en: "Install Node.js from nodejs.org and check it in a terminal with node -v and npm -v. The version numbers confirm both the runtime and its package manager are ready. An LTS release is the safest choice for learning and production.\n\nSave code in a file ending in .js, then run it with node followed by the file name. Node reads the file top to bottom, so the order of console.log calls is the order you see in the terminal.",
          ps: "Node.js له nodejs.org څخه نصب کړئ او په ټرمینل کې یې په node -v او npm -v وګورئ. د نسخې شمېرې تاییدوي چې runtime او د پیکج مدیر دواړه چمتو دي. LTS نسخه د زده کړې او تولید لپاره تر ټولو خوندي انتخاب دی.\n\nکوډ په هغه فایل کې وساتئ چې په .js ختمېږي، بیا یې په node او ورپسې د فایل په نوم وچلوئ. Node فایل له پورته څخه ښکته لولي، نو د console.log ترتیب هماغه دی چې په ټرمینل کې یې وینئ.",
        },
        code: "// app.js — run: node app.js\nconst learner = \"Sara\";\nconst lessonsDone = 3;\nconsole.log(learner + \" finished \" + lessonsDone + \" lessons.\");\nconsole.log(\"Node version:\", process.version);",
        output: "Sara finished 3 lessons.\nNode version: v20.x.x",
        exercise: {
          en: "Create hello.js that prints your name and favourite subject, then run it.",
          ps: "hello.js جوړ کړئ چې ستاسو نوم او د خوښې مضمون چاپ کړي، بیا یې وچلوئ.",
        },
        answer: {
          en: "Save two console.log lines in hello.js and run node hello.js.",
          ps: "په hello.js کې دوه console.log کرښې وساتئ او node hello.js وچلوئ.",
        },
      },
      {
        slug: "commonjs-and-es-modules",
        title: { en: "CommonJS and ES Modules", ps: "CommonJS او ES ماډیولونه" },
        body: {
          en: "Node supports two module systems. CommonJS uses require() and module.exports and works in .js files by default. ES modules use import and export, matching browser JavaScript; enable them with .mjs files or \"type\": \"module\" in package.json.\n\n- Pick one system per project and stay consistent\n- require() loads synchronously\n- import statements sit at the top of the file\nMixing them carelessly causes confusing errors, so decide before you write many files.",
          ps: "Node دوه ماډیول سیسټمونه ملاتړ کوي. CommonJS له require() او module.exports کار اخلي او په ډیفالټ ډول په .js فایلونو کې کار کوي. ES ماډیولونه import او export کاروي، لکه د براوزر JavaScript؛ په .mjs فایلونو یا په package.json کې په \"type\": \"module\" یې فعال کړئ.\n\n- په هره پروژه کې یو سیسټم وټاکئ او ثابت پاتې شئ\n- require() په هممهاله ډول باروي\n- import جملې د فایل په سر کې وي\nدوی بې پروا ګډول ګډوډې تېروتنې رامنځته کوي، نو مخکې له ډېرو فایلونو پرېکړه وکړئ.",
        },
        code: "// math.js\nfunction double(n) { return n * 2; }\nmodule.exports = { double };\n\n// app.js\nconst { double } = require(\"./math\");\nconsole.log(double(21));",
        output: "42",
        exercise: {
          en: "Export an add(a, b) function from math.js and use it in app.js.",
          ps: "له math.js څخه add(a, b) فنکشن صادر کړئ او په app.js کې یې وکاروئ.",
        },
        answer: {
          en: "Define add, add it to module.exports, then destructure it from require(\"./math\").",
          ps: "add تعریف کړئ، په module.exports کې یې ورزیات کړئ، بیا یې له require(\"./math\") څخه واخلئ.",
        },
      },
      {
        slug: "url-module",
        title: { en: "The URL Module", ps: "د URL ماډیول" },
        body: {
          en: "The built-in URL class breaks a web address into pieces: protocol, host, pathname, and search parameters. Instead of splitting strings by hand, let URL parse it and read the parts as properties.\n\nsearchParams.get() returns one query value by name, which is exactly what a server needs when a visitor opens a link like /search?q=node. Values come back as strings, so convert numbers with Number() before doing maths.",
          ps: "جوړ شوی URL کلاس ویب پته په ټوټو وېشي: protocol، host، pathname او search پارامیټرونه. د دې پر ځای چې متن په لاس ووېشئ، URL ته اجازه ورکړئ چې تجزیه یې کړي او برخې د ځانګړتیاوو په توګه ولولئ.\n\nsearchParams.get() د نوم له مخې یو query ارزښت بېرته ورکوي، چې سرور ته همدا پکار دی کله چې لیدونکی د /search?q=node په څېر لینک پرانيزي. ارزښتونه د متن په توګه راځي، نو له حساب مخکې یې په Number() بدل کړئ.",
        },
        code: "const link = new URL(\"https://example.com/courses?topic=node&page=2\");\nconsole.log(link.hostname);\nconsole.log(link.pathname);\nconsole.log(link.searchParams.get(\"topic\"));\nconsole.log(Number(link.searchParams.get(\"page\")) + 1);",
        output: "example.com\n/courses\nnode\n3",
        exercise: {
          en: "Parse a URL with ?city=Kabul and print the city value.",
          ps: "هغه URL تجزیه کړئ چې ?city=Kabul ولري او د ښار ارزښت چاپ کړئ.",
        },
        answer: {
          en: "Create the URL, then console.log(link.searchParams.get(\"city\")).",
          ps: "URL جوړ کړئ، بیا console.log(link.searchParams.get(\"city\")) ولیکئ.",
        },
      },
      {
        slug: "events-and-eventemitter",
        title: { en: "Events and EventEmitter", ps: "پېښې او EventEmitter" },
        body: {
          en: "Much of Node is event-driven: something happens, and functions you registered earlier react. The events module gives you EventEmitter, where on() subscribes a listener and emit() fires the event with optional data.\n\nServers, streams, and file watchers all use this pattern. Listeners run in the order they were added, and emitting an event with no listeners simply does nothing — except the special \"error\" event, which throws if nobody handles it.",
          ps: "د Node ډېره برخه د پېښو پر بنسټ ده: یو څه پېښېږي او هغه فنکشنونه چې مخکې مو ثبت کړي، غبرګون ښيي. events ماډیول EventEmitter درکوي، چېرې چې on() اورېدونکی ثبتوي او emit() پېښه له اختیاري معلوماتو سره چلوي.\n\nسرورونه، streamونه او فایل څارونکي ټول همدا بڼه کاروي. اورېدونکي په هماغه ترتیب چلېږي چې ورزیات شوي، او هغه پېښه چې اورېدونکی ونه لري هېڅ نه کوي — پرته له ځانګړې \"error\" پېښې چې که څوک یې سمبال نه کړي، تېروتنه غورځوي.",
        },
        code: "const EventEmitter = require(\"events\");\nconst bell = new EventEmitter();\n\nbell.on(\"ring\", (room) => {\n  console.log(\"Class started in\", room);\n});\nbell.emit(\"ring\", \"Room 4\");",
        output: "Class started in Room 4",
        exercise: {
          en: "Add a second listener for \"ring\" that prints a welcome message.",
          ps: "د \"ring\" لپاره دویم اورېدونکی ورزیات کړئ چې د ښه راغلاست پیغام چاپ کړي.",
        },
        answer: {
          en: "Call bell.on(\"ring\", ...) again with another callback; both listeners will run.",
          ps: "bell.on(\"ring\", ...) بیا له بل callback سره وغواړئ؛ دواړه اورېدونکي به وچلېږي.",
        },
      },
      {
        slug: "package-json",
        title: { en: "package.json in Detail", ps: "package.json په تفصیل" },
        body: {
          en: "package.json is the identity card of a Node project. It records the name, version, entry file, scripts, and dependencies. When you share a project, others run npm install and npm reads this file to fetch everything needed.\n\n- scripts: shortcuts like \"start\" and \"test\"\n- dependencies: packages your app needs to run\n- devDependencies: tools only needed while developing\nKeep the version honest: raise it when you release changes so users know what they have.",
          ps: "package.json د Node پروژې د پېژندنې کارت دی. دا نوم، نسخه، د ننوتلو فایل، سکریپټونه او تړاوونه ثبتوي. کله چې پروژه شریکوئ، نور npm install چلوي او npm دا فایل لولي څو هر څه چې پکار دي راوړي.\n\n- scripts: لنډې لارې لکه \"start\" او \"test\"\n- dependencies: هغه پیکجونه چې اپ مو چلولو ته اړتیا لري\n- devDependencies: هغه وسایل چې یوازې د پراختیا پر مهال پکار دي\nنسخه رښتینې وساتئ: کله چې بدلونونه خپروئ لوړه یې کړئ څو کاروونکي پوه شي چې څه لري.",
        },
        code: "const pkg = {\n  name: \"atal-api\",\n  version: \"1.0.0\",\n  scripts: { start: \"node app.js\", test: \"node --test\" },\n  dependencies: { express: \"^4.19.2\" }\n};\nconsole.log(pkg.name, pkg.version);\nconsole.log(\"Run with: npm\", \"start\");",
        output: "atal-api 1.0.0\nRun with: npm start",
        exercise: {
          en: "Which field lists packages needed only during development?",
          ps: "کوم ډګر هغه پیکجونه ښيي چې یوازې د پراختیا پر مهال پکار دي؟",
        },
        answer: {
          en: "devDependencies — install them with npm install --save-dev.",
          ps: "devDependencies — په npm install --save-dev یې نصب کړئ.",
        },
      },
      {
        slug: "express-concept",
        title: { en: "Express Concept", ps: "د Express مفهوم" },
        body: {
          en: "Express is the most popular web framework for Node. Plain http works, but routing, JSON parsing, and middleware would all be hand-written. Express wraps those jobs in a small, readable API: app.get() for routes, app.use() for middleware, res.json() for replies.\n\nInstall it with npm install express. Express does not force a database or folder structure on you, which makes it friendly for learning and flexible for real APIs.",
          ps: "Express د Node لپاره تر ټولو مشهور ویب چوکاټ دی. ساده http کار کوي، خو routing، د JSON تجزیه او middleware به ټول په لاس لیکل کېدل. Express دا کارونه په کوچني او لوستل کېدونکي API کې رانغاړي: د لارو لپاره app.get()، د middleware لپاره app.use() او د ځوابونو لپاره res.json().\n\nپه npm install express یې نصب کړئ. Express پر تاسو ډیټابیس یا د فولډر جوړښت نه تحمیلوي، چې د زده کړې لپاره اسانه او د ریښتینو API لپاره انعطاف منونکی دی.",
        },
        code: "const express = require(\"express\");\nconst app = express();\n\napp.get(\"/\", (req, res) => {\n  res.send(\"Welcome to ATAL API\");\n});\n\napp.listen(3000, () => console.log(\"Listening on 3000\"));",
        output: "Listening on 3000",
        exercise: {
          en: "Add a route /about that sends a short sentence about you.",
          ps: "/about لاره ورزیاته کړئ چې ستاسو په اړه لنډه جمله ولېږي.",
        },
        answer: {
          en: "Use app.get(\"/about\", (req, res) => res.send(\"...\")); before app.listen.",
          ps: "له app.listen مخکې app.get(\"/about\", (req, res) => res.send(\"...\")) وکاروئ.",
        },
      },
      {
        slug: "express-routing",
        title: { en: "Express Routing", ps: "په Express کې Routing" },
        body: {
          en: "Routing means matching a URL and HTTP method to a handler. Express gives you app.get, app.post, app.put, and app.delete. A colon in the path, like /students/:id, captures a value into req.params.\n\nQuery strings land in req.query, and JSON bodies (with express.json() middleware) land in req.body. Keep routes in separate files with express.Router() once the app grows beyond a few endpoints.",
          ps: "Routing یعنې URL او HTTP میتود له handler سره سمول. Express تاسو ته app.get، app.post، app.put او app.delete درکوي. په لاره کې کولن، لکه /students/:id، ارزښت په req.params کې نیسي.\n\nQuery متنونه په req.query کې راځي او JSON بدنونه (د express.json() middleware سره) په req.body کې. کله چې اپ له څو پای ټکو لوی شي، لارې په جلا فایلونو کې د express.Router() سره وساتئ.",
        },
        code: "app.get(\"/students/:id\", (req, res) => {\n  res.json({ studentId: req.params.id, tab: req.query.tab || \"info\" });\n});\n\n// Visiting /students/7?tab=marks replies:\n// {\"studentId\":\"7\",\"tab\":\"marks\"}",
        output: "{\"studentId\":\"7\",\"tab\":\"marks\"}",
        exercise: {
          en: "Make a route /courses/:name that replies with the course name as JSON.",
          ps: "/courses/:name لاره جوړه کړئ چې د کورس نوم د JSON په توګه ځواب کړي.",
        },
        answer: {
          en: "app.get(\"/courses/:name\", (req, res) => res.json({ course: req.params.name }));",
          ps: "app.get(\"/courses/:name\", (req, res) => res.json({ course: req.params.name }));",
        },
      },
      {
        slug: "middleware",
        title: { en: "Middleware", ps: "Middleware" },
        body: {
          en: "Middleware functions sit between the request arriving and your route handler. Each receives req, res, and next; calling next() passes control onward. Logging, authentication checks, and JSON parsing are classic middleware jobs.\n\nOrder matters: middleware runs top to bottom, so put express.json() before routes that read req.body. If a middleware sends a response itself, it should not call next(), or two replies will clash.",
          ps: "Middleware فنکشنونه د غوښتنې له رارسېدو او ستاسو د لارې handler ترمنځ وي. هر یو req، res او next اخلي؛ next() غوښتل کنټرول مخ ته لېږي. ثبتول، د تصدیق کتنې او د JSON تجزیه د middleware کلاسیک کارونه دي.\n\nترتیب مهم دی: middleware له پورته څخه ښکته چلېږي، نو express.json() له هغو لارو مخکې کېږدئ چې req.body لولي. که middleware پخپله ځواب ولېږي، باید next() ونه غواړي، کنه دوه ځوابونه به ټکر وکړي.",
        },
        code: "function logger(req, res, next) {\n  console.log(req.method, req.url);\n  next();\n}\napp.use(logger);\napp.use(express.json());\n\napp.post(\"/notes\", (req, res) => {\n  res.status(201).json({ saved: req.body.text });\n});",
        output: "POST /notes",
        exercise: {
          en: "Write middleware that blocks requests without an x-key header with status 401.",
          ps: "هغه middleware ولیکئ چې له x-key header پرته غوښتنې په 401 حالت بندې کړي.",
        },
        answer: {
          en: "Check req.headers[\"x-key\"]; if missing, return res.status(401).send(\"No key\"), else next().",
          ps: "req.headers[\"x-key\"] وګورئ؛ که نه وي، res.status(401).send(\"No key\") بېرته ورکړئ، کنه next().",
        },
      },
      {
        slug: "promises",
        title: { en: "Promises in Depth", ps: "Promise په ژوره توګه" },
        body: {
          en: "A Promise represents a value that is not ready yet: it is pending, then fulfilled with a result or rejected with an error. You react with .then() for success and .catch() for failure, or use async/await syntax on top of the same machinery.\n\nPromise.all() runs several promises together and waits for all of them — perfect for fetching independent data at once. If any one rejects, Promise.all rejects immediately, so handle that case.",
          ps: "Promise هغه ارزښت ښيي چې لا چمتو نه دی: pending وي، بیا له پایلې سره fulfilled یا له تېروتنې سره rejected کېږي. تاسو په .then() د بریا او په .catch() د ناکامۍ غبرګون ښيئ، یا پر همدې ماشین async/await کاروئ.\n\nPromise.all() څو promiseونه یوځای چلوي او د ټولو انتظار کوي — د خپلواکو معلوماتو یوځای راوړلو لپاره مناسب دی. که یو هم reject شي، Promise.all سمدستي reject کېږي، نو دا حالت سمبال کړئ.",
        },
        code: "function score(name, value) {\n  return Promise.resolve({ name, value });\n}\nPromise.all([score(\"Java\", 90), score(\"Node\", 85)])\n  .then((rows) => rows.forEach((r) => console.log(r.name, r.value)))\n  .catch((err) => console.log(\"Failed:\", err.message));",
        output: "Java 90\nNode 85",
        exercise: {
          en: "Use Promise.all with three resolved values and print their sum.",
          ps: "Promise.all له درېیو حل شویو ارزښتونو سره وکاروئ او مجموعه یې چاپ کړئ.",
        },
        answer: {
          en: "Promise.all([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)]).then(v => console.log(v[0]+v[1]+v[2]));",
          ps: "Promise.all([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)]).then(v => console.log(v[0]+v[1]+v[2]));",
        },
      },
      {
        slug: "callbacks",
        title: { en: "Callbacks and Error-First Style", ps: "Callback او د تېروتنې لومړی بڼه" },
        body: {
          en: "Before promises, Node APIs used callbacks: functions passed in to run later. The convention is error-first — the callback receives (error, result), and you must check the error before trusting the result.\n\nCallbacks still appear in older code and some libraries. The danger is nesting many of them, which creates hard-to-read \"callback hell\". Promises and async/await exist largely to flatten that pyramid.",
          ps: "له promiseونو مخکې، د Node APIګانو callback کارول: هغه فنکشنونه چې وروسته چلولو لپاره ورکول کېدل. دود error-first دی — callback (error, result) اخلي او تاسو باید له پایلې باور مخکې تېروتنه وګورئ.\n\nCallback لا هم په زاړه کوډ او ځینو کتابتونونو کې ښکاري. خطر یې د ډېرو ځای پر ځای کول دي، چې لوستل یې سخت \"callback hell\" جوړوي. Promise او async/await تر ډېره د دې هرم هوارولو لپاره شته.",
        },
        code: "const fs = require(\"fs\");\nfs.readFile(\"notes.txt\", \"utf8\", (err, data) => {\n  if (err) {\n    console.log(\"Could not read file\");\n    return;\n  }\n  console.log(\"File says:\", data);\n});\nconsole.log(\"Reading started...\");",
        output: "Reading started...\nFile says: Hello from notes",
        exercise: {
          en: "Why does \"Reading started...\" print before the file content?",
          ps: "ولې \"Reading started...\" د فایل له محتوا مخکې چاپېږي؟",
        },
        answer: {
          en: "readFile is asynchronous: Node starts it, runs the next line, and calls the callback when done.",
          ps: "readFile غیر هممهاله دی: Node یې پیلوي، بله کرښه چلوي او کله چې ختم شي callback غواړي.",
        },
      },
      {
        slug: "streams",
        title: { en: "Streams", ps: "Streamونه" },
        body: {
          en: "Streams move data in small chunks instead of loading everything into memory at once. Reading a 2 GB video with readFileSync would exhaust RAM; a read stream delivers piece by piece, and pipe() forwards each piece to a write stream.\n\n- fs.createReadStream reads in chunks\n- fs.createWriteStream writes in chunks\n- pipe() connects them and handles backpressure\nHTTP requests and responses are streams too, which is why big uploads do not freeze a Node server.",
          ps: "Streamونه معلومات په کوچنیو ټوټو لېږي، پر ځای د دې چې هر څه یوځای په حافظه کې بار کړي. د 2 GB ویډیو په readFileSync لوستل به RAM ختم کړي؛ read stream ټوټه په ټوټه رسوي او pipe() هره ټوټه write stream ته لېږي.\n\n- fs.createReadStream په ټوټو لولي\n- fs.createWriteStream په ټوټو لیکي\n- pipe() یې نښلوي او backpressure سمبالوي\nHTTP غوښتنې او ځوابونه هم streamونه دي، له همدې امله لوی اپلوډونه د Node سرور نه دروي.",
        },
        code: "const fs = require(\"fs\");\nconst read = fs.createReadStream(\"big.txt\");\nconst write = fs.createWriteStream(\"copy.txt\");\nread.pipe(write);\nwrite.on(\"finish\", () => console.log(\"Copy complete\"));",
        output: "Copy complete",
        exercise: {
          en: "Which method connects a readable stream to a writable stream?",
          ps: "کوم میتود لوستل کېدونکی stream له لیکل کېدونکي stream سره نښلوي؟",
        },
        answer: {
          en: "pipe() — for example read.pipe(write).",
          ps: "pipe() — د بېلګې په توګه read.pipe(write).",
        },
      },
      {
        slug: "buffers",
        title: { en: "Buffers", ps: "Bufferونه" },
        body: {
          en: "A Buffer holds raw bytes. Files, network packets, and images are bytes before they are text, so Node gives you Buffer to store and convert them. Buffer.from(\"hello\") creates bytes from a string, and toString() converts back.\n\nEach byte is a number from 0 to 255. The length of a buffer is its byte count, which for non-English text can be larger than the character count because UTF-8 uses several bytes per character.",
          ps: "Buffer خام بایټونه ساتي. فایلونه، شبکې پاکټونه او انځورونه له متن مخکې بایټونه دي، نو Node تاسو ته Buffer درکوي چې وساتئ او بدل یې کړئ. Buffer.from(\"hello\") له متن څخه بایټونه جوړوي او toString() یې بېرته بدلوي.\n\nهر بایټ له 0 څخه تر 255 پورې شمېره ده. د buffer اوږدوالی یې د بایټونو شمېر دی، چې د غیر انګلیسي متن لپاره له کرکټرونو ډېر کېدلی شي ځکه UTF-8 د هر کرکټر لپاره څو بایټونه کاروي.",
        },
        code: "const buf = Buffer.from(\"Node\");\nconsole.log(buf);\nconsole.log(\"Bytes:\", buf.length);\nconsole.log(\"Text:\", buf.toString());\nconsole.log(\"First byte:\", buf[0]);",
        output: "<Buffer 4e 6f 64 65>\nBytes: 4\nText: Node\nFirst byte: 78",
        exercise: {
          en: "Create a buffer from your name and print its byte length.",
          ps: "له خپل نوم څخه buffer جوړ کړئ او د بایټونو اوږدوالی یې چاپ کړئ.",
        },
        answer: {
          en: "const b = Buffer.from(\"YourName\"); console.log(b.length);",
          ps: "const b = Buffer.from(\"YourName\"); console.log(b.length);",
        },
      },
      {
        slug: "path-module",
        title: { en: "The Path Module", ps: "د Path ماډیول" },
        body: {
          en: "The path module builds and inspects file paths correctly on every operating system. Windows uses backslashes while Linux and macOS use forward slashes; path.join() picks the right separator for you.\n\n- path.join() combines folders and files\n- path.resolve() makes an absolute path\n- path.extname() returns the extension\n- __dirname is the folder of the current file\nNever glue paths with \"+\" and slashes by hand — it breaks on other machines.",
          ps: "path ماډیول په هر عملیاتي سیسټم کې د فایل لارې سمې جوړوي او ګوري. Windows شاته سلېش کاروي او Linux او macOS مخ ته سلېش؛ path.join() ستاسو لپاره سم جلا کوونکی ټاکي.\n\n- path.join() فولډرونه او فایلونه یوځای کوي\n- path.resolve() مطلقه لاره جوړوي\n- path.extname() توسیع بېرته ورکوي\n- __dirname د اوسني فایل فولډر دی\nلارې هېڅکله په \"+\" او سلېشونو په لاس مه نښلوئ — په نورو ماشینونو کې ماتېږي.",
        },
        code: "const path = require(\"path\");\nconst file = path.join(__dirname, \"data\", \"students.json\");\nconsole.log(path.basename(file));\nconsole.log(path.extname(file));\nconsole.log(path.parse(file).name);",
        output: "students.json\n.json\nstudents",
        exercise: {
          en: "Use path.join to build uploads/photo.png and print only the file name.",
          ps: "path.join وکاروئ چې uploads/photo.png جوړ کړي او یوازې د فایل نوم چاپ کړئ.",
        },
        answer: {
          en: "path.basename(path.join(\"uploads\", \"photo.png\")) prints photo.png.",
          ps: "path.basename(path.join(\"uploads\", \"photo.png\")) photo.png چاپوي.",
        },
      },
      {
        slug: "os-module",
        title: { en: "The OS Module", ps: "د OS ماډیول" },
        body: {
          en: "The os module reports facts about the machine: platform, CPU count, free memory, and the user's home folder. It is handy for diagnostics pages and for scripts that must behave differently on Windows and Linux.\n\nos.totalmem() and os.freemem() return bytes, so divide by 1024 three times to show gigabytes. Remember these numbers describe the whole machine, not just your app.",
          ps: "os ماډیول د ماشین په اړه حقایق راپور کوي: پلیټفارم، د CPU شمېر، آزاده حافظه او د کارونکي کور فولډر. دا د تشخیص پاڼو او هغو سکریپټونو لپاره ګټور دی چې په Windows او Linux کې باید توپیر ولري.\n\nos.totalmem() او os.freemem() بایټونه بېرته ورکوي، نو د ګیګابایټ ښودلو لپاره یې درې ځله په 1024 ووېشئ. په یاد ولرئ چې دا شمېرې ټول ماشین بیانوي، نه یوازې ستاسو اپ.",
        },
        code: "const os = require(\"os\");\nconsole.log(\"Platform:\", os.platform());\nconsole.log(\"CPUs:\", os.cpus().length);\nconst gb = (os.totalmem() / 1024 ** 3).toFixed(1);\nconsole.log(\"Total RAM (GB):\", gb);",
        output: "Platform: linux\nCPUs: 8\nTotal RAM (GB): 16.0",
        exercise: {
          en: "Print the home directory using the os module.",
          ps: "د os ماډیول په مرسته کور ډایرکټري چاپ کړئ.",
        },
        answer: {
          en: "console.log(os.homedir());",
          ps: "console.log(os.homedir());",
        },
      },
      {
        slug: "crypto-module",
        title: { en: "The Crypto Module", ps: "د Crypto ماډیول" },
        body: {
          en: "The crypto module provides hashing, random values, and encryption. A hash turns input into a fixed fingerprint: the same input always gives the same hash, but you cannot reverse it. That is how passwords are stored — never as plain text.\n\ncrypto.randomBytes() makes secure random data for tokens, and randomUUID() creates unique IDs. Do not invent your own cryptography; use these tested building blocks.",
          ps: "crypto ماډیول hashing، تصادفي ارزښتونه او کوډ کول چمتو کوي. Hash ننوت په ثابتې نښې بدلوي: هماغه ننوت تل هماغه hash ورکوي، خو بېرته یې نه شئ اړولی. پاسورډونه همداسې ساتل کېږي — هېڅکله ساده متن نه.\n\ncrypto.randomBytes() د tokenونو لپاره خوندي تصادفي معلومات جوړوي او randomUUID() ځانګړي ID جوړوي. خپل کوډ کول مه اختراع کوئ؛ دا ازمېل شوي بنسټونه وکاروئ.",
        },
        code: "const crypto = require(\"crypto\");\nconst hash = crypto.createHash(\"sha256\").update(\"secret123\").digest(\"hex\");\nconsole.log(hash.slice(0, 16) + \"...\");\nconsole.log(crypto.randomUUID().length);",
        output: "fcf730b6d95236ec...\n36",
        exercise: {
          en: "Why should passwords be stored as hashes instead of plain text?",
          ps: "ولې پاسورډونه د ساده متن پر ځای د hash په توګه وساتل شي؟",
        },
        answer: {
          en: "If the database leaks, attackers see fingerprints, not the real passwords, and hashes cannot be reversed.",
          ps: "که ډیټابیس افشا شي، بریدګر نښې ویني، نه ریښتیني پاسورډونه، او hash بېرته نه اړول کېږي.",
        },
      },
      {
        slug: "environment-variables",
        title: { en: "Environment Variables", ps: "د چاپېریال متغیرونه" },
        body: {
          en: "Environment variables keep settings and secrets outside your code. Ports, database URLs, and API keys differ between your laptop and the server, and secrets must never be committed to Git.\n\nRead them with process.env.NAME. A common pattern is process.env.PORT || 3000, so the host can choose the port while local runs use a default. Locally, a .env file plus a loader keeps values tidy — and .env belongs in .gitignore.",
          ps: "د چاپېریال متغیرونه تنظیمات او رازونه ستاسو له کوډ څخه بهر ساتي. پورټونه، د ډیټابیس URL او API کیلي ستاسو د لپټاپ او سرور ترمنځ توپیر لري، او رازونه هېڅکله باید Git ته لاړ نه شي.\n\nپه process.env.NAME یې ولولئ. عام بڼه process.env.PORT || 3000 ده، څو کوربه پورټ وټاکي او ځایي چلول ډیفالټ وکاروي. په ځایي ډول، .env فایل او loader ارزښتونه منظم ساتي — او .env په .gitignore کې ځای لري.",
        },
        code: "const port = process.env.PORT || 3000;\nconst mode = process.env.NODE_ENV || \"development\";\nconsole.log(\"Port:\", port);\nconsole.log(\"Mode:\", mode);",
        output: "Port: 3000\nMode: development",
        exercise: {
          en: "Read an API_KEY from the environment and print only whether it exists.",
          ps: "API_KEY له چاپېریال څخه ولولئ او یوازې چاپ کړئ چې شته که نه.",
        },
        answer: {
          en: "console.log(Boolean(process.env.API_KEY)); — never print the secret itself.",
          ps: "console.log(Boolean(process.env.API_KEY)); — راز پخپله هېڅکله مه چاپوئ.",
        },
      },
      {
        slug: "rest-api",
        title: { en: "Building a REST API", ps: "REST API جوړول" },
        body: {
          en: "A REST API exposes resources through URLs and HTTP methods: GET reads, POST creates, PUT updates, DELETE removes. Replies are usually JSON with a meaningful status code — 200 OK, 201 Created, 404 Not Found.\n\nDesign nouns, not verbs: /students and /students/7, not /getStudents. Consistent shapes help frontend code: always return the same fields, and send errors as JSON too, like { error: \"Student not found\" }.",
          ps: "REST API سرچینې د URL او HTTP میتودونو له لارې ښيي: GET لولي، POST جوړوي، PUT تازه کوي، DELETE لرې کوي. ځوابونه معمولاً JSON وي له معنادار حالت کوډ سره — 200 OK، 201 Created، 404 Not Found.\n\nاسمونه ډیزاین کړئ، نه فعلونه: /students او /students/7، نه /getStudents. ثابتې بڼې د frontend کوډ سره مرسته کوي: تل هماغه ډګرونه بېرته ورکړئ او تېروتنې هم د JSON په توګه ولېږئ، لکه { error: \"Student not found\" }.",
        },
        code: "let students = [{ id: 1, name: \"Ahmad\" }];\napp.get(\"/students\", (req, res) => res.json(students));\napp.post(\"/students\", (req, res) => {\n  const s = { id: students.length + 1, name: req.body.name };\n  students.push(s);\n  res.status(201).json(s);\n});",
        output: "[{\"id\":1,\"name\":\"Ahmad\"}]",
        exercise: {
          en: "Which method and status code fit creating a new student?",
          ps: "کوم میتود او حالت کوډ د نوي زده کوونکي جوړولو لپاره مناسب دی؟",
        },
        answer: {
          en: "POST with 201 Created.",
          ps: "POST له 201 Created سره.",
        },
      },
      {
        slug: "json-data",
        title: { en: "Working with JSON", ps: "له JSON سره کار" },
        body: {
          en: "JSON is the common language between servers and browsers. JSON.stringify() turns a JavaScript object into a JSON string for sending or saving; JSON.parse() turns a received string back into an object.\n\nOnly plain data survives the trip: strings, numbers, booleans, arrays, nested objects, and null. Functions and undefined values are dropped, so keep API payloads as pure data. Wrap JSON.parse in try/catch when the text comes from users.",
          ps: "JSON د سرورونو او براوزرونو ترمنځ ګډه ژبه ده. JSON.stringify() د JavaScript object د لېږلو یا ساتلو لپاره په JSON متن بدلوي؛ JSON.parse() ترلاسه شوی متن بېرته په object بدلوي.\n\nیوازې ساده معلومات سفر ژوندي ساتي: متنونه، شمېرې، boolean، array، ځای پر ځای object او null. فنکشنونه او undefined ارزښتونه غورځېږي، نو د API بارونه خالص معلومات وساتئ. کله چې متن له کاروونکو راځي، JSON.parse په try/catch کې واچوئ.",
        },
        code: "const student = { name: \"Laila\", marks: [90, 85], passed: true };\nconst text = JSON.stringify(student);\nconsole.log(text);\nconst back = JSON.parse(text);\nconsole.log(back.name, back.marks[0]);",
        output: "{\"name\":\"Laila\",\"marks\":[90,85],\"passed\":true}\nLaila 90",
        exercise: {
          en: "Convert { city: \"Herat\" } to JSON text and print its length.",
          ps: "{ city: \"Herat\" } په JSON متن بدل کړئ او اوږدوالی یې چاپ کړئ.",
        },
        answer: {
          en: "JSON.stringify({ city: \"Herat\" }).length is 16.",
          ps: "JSON.stringify({ city: \"Herat\" }).length 16 دی.",
        },
      },
      {
        slug: "authentication-concept",
        title: { en: "Authentication Concept", ps: "د تصدیق مفهوم" },
        body: {
          en: "Authentication answers \"who are you?\" and authorization answers \"what may you do?\". A typical flow: the user logs in, the server checks the hashed password, then issues a token the client sends with later requests.\n\nTokens such as JWT carry signed claims, so the server can verify them without storing sessions. Keep tokens short-lived, send them over HTTPS only, and never trust data from the client without checking it on the server.",
          ps: "تصدیق ځواب ورکوي \"ته څوک یې؟\" او اجازه ځواب ورکوي \"ته څه کولی شې؟\". عادي بهیر: کارونکی ننوځي، سرور hash شوی پاسورډ ګوري، بیا token ورکوي چې client یې له وروستیو غوښتنو سره لېږي.\n\nTokenونه لکه JWT لاسلیک شوې ادعاوې لري، نو سرور یې له session ساتلو پرته تاییدولی شي. Tokenونه لنډ ژوندي وساتئ، یوازې په HTTPS یې ولېږئ او د client معلومات له سرور کتنې پرته هېڅکله مه باور کوئ.",
        },
        code: "// Simplified idea only — use a real auth library in production\nfunction checkLogin(user, passwordHash, savedHash) {\n  if (passwordHash !== savedHash) return { ok: false };\n  return { ok: true, token: \"signed-token-for-\" + user };\n}\nconsole.log(checkLogin(\"sara\", \"abc\", \"abc\").ok);",
        output: "true",
        exercise: {
          en: "What is the difference between authentication and authorization?",
          ps: "د تصدیق او اجازې ترمنځ توپیر څه دی؟",
        },
        answer: {
          en: "Authentication proves identity; authorization decides what that identity is allowed to do.",
          ps: "تصدیق پېژندنه ثابتوي؛ اجازه پرېکړه کوي چې هغه پېژندنه څه کولو ته اجازه لري.",
        },
      },
      {
        slug: "error-handling",
        title: { en: "Error Handling", ps: "د تېروتنو سمبالول" },
        body: {
          en: "Errors are normal: files go missing, users send bad data, networks fail. try/catch handles synchronous throws and awaited promise rejections. In Express, an error-handling middleware with four parameters (err, req, res, next) catches what routes pass to next(err).\n\nAlways reply with a clear status and message, log the detail on the server, and never show stack traces to visitors — they leak how your app is built.",
          ps: "تېروتنې عادي دي: فایلونه ورکېږي، کاروونکي ناسم معلومات لېږي، شبکې ناکامېږي. try/catch هممهاله غورځول او د await شویو promise ردونه سمبالوي. په Express کې، هغه middleware چې څلور پارامیټرونه لري (err, req, res, next) هغه څه نیسي چې لارې next(err) ته ورکوي.\n\nتل روښانه حالت او پیغام ځواب کړئ، تفصیل په سرور ثبت کړئ او لیدونکو ته هېڅکله stack trace مه ښيئ — دا افشا کوي چې اپ مو څنګه جوړ شوی.",
        },
        code: "function divide(a, b) {\n  if (b === 0) throw new Error(\"Cannot divide by zero\");\n  return a / b;\n}\ntry {\n  console.log(divide(10, 0));\n} catch (err) {\n  console.log(\"Problem:\", err.message);\n}",
        output: "Problem: Cannot divide by zero",
        exercise: {
          en: "Wrap JSON.parse('not json') in try/catch and print a friendly message.",
          ps: "JSON.parse('not json') په try/catch کې واچوئ او دوستانه پیغام چاپ کړئ.",
        },
        answer: {
          en: "try { JSON.parse('not json'); } catch { console.log('Invalid JSON'); }",
          ps: "try { JSON.parse('not json'); } catch { console.log('Invalid JSON'); }",
        },
      },
      {
        slug: "timers",
        title: { en: "Timers", ps: "ټایمرونه" },
        body: {
          en: "setTimeout runs code once after a delay, and setInterval repeats it. Both return an ID you can pass to clearTimeout or clearInterval to cancel. Delays are minimums, not guarantees — busy code can push a timer later.\n\nTimers keep a Node process alive. A forgotten setInterval is a common reason a script \"never finishes\", so clear intervals when their job is done.",
          ps: "setTimeout کوډ یو ځل له ځنډ وروسته چلوي او setInterval یې تکراروي. دواړه ID بېرته ورکوي چې clearTimeout یا clearInterval ته یې د لغوه کولو لپاره ورکولی شئ. ځنډونه لږ تر لږه دي، تضمین نه — بوخت کوډ ټایمر وروسته کولی شي.\n\nټایمرونه د Node پروسه ژوندۍ ساتي. هېر شوی setInterval عام دلیل دی چې سکریپټ \"هېڅکله نه ختمېږي\"، نو کله چې کار یې ختم شي intervalونه پاک کړئ.",
        },
        code: "let count = 0;\nconst timer = setInterval(() => {\n  count++;\n  console.log(\"Tick\", count);\n  if (count === 3) clearInterval(timer);\n}, 100);",
        output: "Tick 1\nTick 2\nTick 3",
        exercise: {
          en: "Use setTimeout to print \"Done\" after half a second.",
          ps: "setTimeout وکاروئ چې له نیمې ثانیې وروسته \"Done\" چاپ کړي.",
        },
        answer: {
          en: "setTimeout(() => console.log(\"Done\"), 500);",
          ps: "setTimeout(() => console.log(\"Done\"), 500);",
        },
      },
      {
        slug: "process-object",
        title: { en: "The Process Object", ps: "Process Object" },
        body: {
          en: "The global process object describes the running program. process.argv holds command-line arguments, process.cwd() the working folder, and process.exit(code) ends the program — 0 for success, anything else for failure.\n\nCommand-line tools read argv to know what the user asked for. The first two entries are node and your script path, so real arguments start at index 2.",
          ps: "نړیوال process object چلېدونکی پروګرام بیانوي. process.argv د کمانډ کرښې دلیلونه لري، process.cwd() کاري فولډر او process.exit(code) پروګرام ختموي — 0 د بریا لپاره، بل هر څه د ناکامۍ لپاره.\n\nد کمانډ کرښې وسایل argv لولي څو پوه شي کارونکي څه غوښتي. لومړي دوه ننوتونه node او ستاسو د سکریپټ لاره دي، نو ریښتیني دلیلونه له 2 شاخص څخه پیلېږي.",
        },
        code: "// Run: node greet.js Sara\nconst name = process.argv[2] || \"friend\";\nconsole.log(\"Hello,\", name);\nconsole.log(\"Folder:\", process.cwd().split(\"/\").pop());",
        output: "Hello, Sara\nFolder: my-app",
        exercise: {
          en: "Print how many extra arguments the user passed.",
          ps: "چاپ کړئ چې کارونکي څو اضافي دلیلونه ورکړي.",
        },
        answer: {
          en: "console.log(process.argv.length - 2);",
          ps: "console.log(process.argv.length - 2);",
        },
      },
      {
        slug: "testing",
        title: { en: "Testing with Node", ps: "په Node کې ازمېښت" },
        body: {
          en: "Tests are small programs that check your code automatically. Node includes a built-in test runner: save files ending in .test.js and run node --test. Inside, test() defines a case and assert checks values.\n\n- Test the happy path and the error path\n- One clear behaviour per test\n- Name tests so failures explain themselves\nGood tests let you refactor bravely: change the inside, and the tests confirm the outside still works.",
          ps: "ازمېښتونه کوچني پروګرامونه دي چې ستاسو کوډ پخپله ګوري. Node جوړ شوی test runner لري: هغه فایلونه وساتئ چې په .test.js ختمېږي او node --test وچلوئ. دننه، test() قضیه تعریفوي او assert ارزښتونه ګوري.\n\n- خوشحاله لاره او د تېروتنې لاره دواړه وازمویئ\n- په هر ازمېښت کې یو روښانه چلند\n- ازمېښتونه داسې ونوموئ چې ناکامۍ پخپله تشریح شي\nښه ازمېښتونه تاسو ته زړور بدلون اجازه درکوي: دننه بدل کړئ او ازمېښتونه تاییدوي چې بهر لا کار کوي.",
        },
        code: "const test = require(\"node:test\");\nconst assert = require(\"node:assert\");\n\nfunction add(a, b) { return a + b; }\n\ntest(\"add sums two numbers\", () => {\n  assert.strictEqual(add(2, 3), 5);\n});",
        output: "pass 1\nfail 0",
        exercise: {
          en: "Write a test that multiply(3, 4) equals 12.",
          ps: "ازمېښت ولیکئ چې multiply(3, 4) له 12 سره برابر دی.",
        },
        answer: {
          en: "test(\"multiply\", () => assert.strictEqual(multiply(3, 4), 12));",
          ps: "test(\"multiply\", () => assert.strictEqual(multiply(3, 4), 12));",
        },
      },
      {
        slug: "deployment",
        title: { en: "Deployment Basics", ps: "د خپرولو بنسټونه" },
        body: {
          en: "Deploying means running your app on a server others can reach. Hosts such as Render, Railway, or a VPS need three things: your code, a start command (npm start), and the port from process.env.PORT.\n\n- Keep secrets in the host's environment settings\n- Commit package.json and package-lock.json\n- Test the production start command locally first\nAfter deploying, open the public URL and check the logs if anything fails — logs tell the real story.",
          ps: "خپرول یعنې ستاسو اپ په هغه سرور چلول چې نور ورته رسېدلی شي. کوربه لکه Render، Railway یا VPS درې شیانو ته اړتیا لري: ستاسو کوډ، د پیل کمانډ (npm start) او له process.env.PORT څخه پورټ.\n\n- رازونه د کوربه په چاپېریال تنظیماتو کې وساتئ\n- package.json او package-lock.json commit کړئ\n- د تولید پیل کمانډ لومړی په ځایي ډول وازمویئ\nله خپرولو وروسته، عامه URL پرانیزئ او که څه ناکام شي logونه وګورئ — logونه ریښتینې کیسه وایي.",
        },
        code: "const port = process.env.PORT || 3000;\napp.listen(port, () => {\n  console.log(\"Live on port\", port);\n});",
        output: "Live on port 3000",
        exercise: {
          en: "Why must a deployed app read its port from process.env.PORT?",
          ps: "ولې خپور شوی اپ باید خپل پورټ له process.env.PORT څخه ولولي؟",
        },
        answer: {
          en: "The hosting platform assigns the port; a hard-coded port may already be taken or blocked.",
          ps: "کوربه پلیټفارم پورټ ټاکي؛ سخت لیکل شوی پورټ کېدای شي نیول شوی یا بند وي.",
        },
      },
      {
        slug: "project-todo-api",
        title: { en: "Project: To-Do API", ps: "پروژه: To-Do API" },
        body: {
          en: "Combine everything into a small to-do API: an in-memory array, GET to list tasks, POST to add one, DELETE to remove one, JSON replies, and proper status codes. Add logger middleware and read the port from the environment.\n\nWhen it works, restart the server and notice the tasks vanish — that is why real apps use a database. Your next step after this project is connecting one, such as SQLite or MongoDB.",
          ps: "هر څه په کوچني to-do API کې یوځای کړئ: په حافظه کې array، د دندو ښودلو لپاره GET، د ورزیاتولو لپاره POST، د لرې کولو لپاره DELETE، JSON ځوابونه او سم حالت کوډونه. logger middleware ورزیات کړئ او پورټ له چاپېریال څخه ولولئ.\n\nکله چې کار وکړي، سرور بیا پیل کړئ او وګورئ چې دندې ورکېږي — له همدې امله ریښتیني اپونه ډیټابیس کاروي. له دې پروژې وروسته ستاسو بل ګام د یوه نښلول دي، لکه SQLite یا MongoDB.",
        },
        code: "let tasks = [{ id: 1, title: \"Learn Node\", done: false }];\napp.get(\"/tasks\", (req, res) => res.json(tasks));\napp.delete(\"/tasks/:id\", (req, res) => {\n  tasks = tasks.filter((t) => t.id !== Number(req.params.id));\n  res.status(204).end();\n});",
        output: "[{\"id\":1,\"title\":\"Learn Node\",\"done\":false}]",
        exercise: {
          en: "Add a PUT route that marks a task as done.",
          ps: "PUT لاره ورزیاته کړئ چې دنده ختمه وټاکي.",
        },
        answer: {
          en: "Find the task by id, set done = true, and reply with res.json(task); send 404 if not found.",
          ps: "دنده په id ومومئ، done = true وټاکئ او په res.json(task) ځواب ورکړئ؛ که ونه موندل شي 404 ولېږئ.",
        },
      },
    ],
  },
  {
    slug: "kotlin",
    name: "Kotlin",
    tagline: {
      en: "Modern language for Android and beyond.",
      ps: "د Android او نورو لپاره عصري ژبه.",
    },
    color: "#7f52ff",
    category: "mobile",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to Kotlin", ps: "د Kotlin پیژندنه" },
        body: {
          en: "Kotlin is a modern language created by JetBrains and officially supported by Google for Android development. It runs on the Java Virtual Machine, works smoothly with existing Java code, and usually needs far less code to say the same thing.\n\nEvery Kotlin program starts in a main() function. You print with println(), and semicolons at the end of lines are optional. Kotlin is also known for null safety: the compiler helps you avoid the famous null pointer crashes before your app ever runs.",
          ps: "Kotlin یوه عصري ژبه ده چې JetBrains جوړه کړې او Google یې د Android پراختیا لپاره په رسمي ډول ملاتړ کوي. دا په Java Virtual Machine چلېږي، له موجود Java کوډ سره ښه کار کوي او معمولاً د هماغه خبرې لپاره ډېر لږ کوډ ته اړتیا لري.\n\nهر Kotlin پروګرام په main() فنکشن کې پیلېږي. چاپ په println() کوئ او د کرښو په پای کې سیمیکولن اختیاري دی. Kotlin د null خوندیتوب لپاره هم مشهور دی: کمپایلر مرسته کوي چې د null pointer مشهورې ستونزې مخکې له دې چې اپ وچلېږي، مخنیوی وشي.",
        },
        code: `fun main() {
    println("Hello, Kotlin!")
    println("I am learning Android development.")
}`,
        output: `Hello, Kotlin!
I am learning Android development.`,
        exercise: {
          en: "Add a third println that shows the name of your school or academy.",
          ps: "درېیم println ورزیات کړئ چې ستاسو د ښوونځي یا اکاډمۍ نوم وښيي.",
        },
        answer: {
          en: "Add println(\"ATAL CODE ACADEMY\") inside main(), before the closing brace.",
          ps: "په main() کې دننه، له تړلې قوس مخکې، println(\"ATAL CODE ACADEMY\") ورزیات کړئ.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables", ps: "متغیرونه" },
        body: {
          en: "Use val for a value that never changes and var for a value you plan to update. Preferring val makes code easier to reason about, because you know the value stays the same everywhere it is used.\n\n- val name = \"Sara\" — read-only\n- var score = 10 — can change later\n- Kotlin guesses the type from the value\n\nYou can write the type yourself, such as val age: Int = 20, when you want to be extra clear. String templates with $ let you place values directly inside text.",
          ps: "د هغه ارزښت لپاره val وکاروئ چې هېڅکله نه بدلېږي او د هغه لپاره var چې بدلول یې غواړئ. val غوره کول کوډ اسانه کوي، ځکه پوهېږئ چې ارزښت هر چېرې یو شان پاتې کېږي.\n\n- val name = \"Sara\" — یوازې لوستل کېږي\n- var score = 10 — وروسته بدلېدلی شي\n- Kotlin ډول له ارزښت څخه اټکل کوي\n\nکله چې ډېر روښانه والی غواړئ، ډول پخپله لیکلی شئ، لکه val age: Int = 20. د $ سره string templates تاسو ته اجازه درکوي چې ارزښتونه مستقیم په متن کې کېږدئ.",
        },
        code: `fun main() {
    val name = "Omar"
    var score = 80
    score = score + 15
    println("$name scored $score points")
}`,
        output: `Omar scored 95 points`,
        exercise: {
          en: "Create a val for your city and a var for the temperature, then print both.",
          ps: "د خپل ښار لپاره val او د تودوخې لپاره var جوړ کړئ، بیا دواړه چاپ کړئ.",
        },
        answer: {
          en: "val city = \"Herat\" and var temp = 30, then println(\"$city is $temp degrees\").",
          ps: "val city = \"Herat\" او var temp = 30، بیا println(\"$city is $temp degrees\").",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: "Kotlin's common types are Int for whole numbers, Double for decimals, Boolean for true or false, Char for a single character, and String for text. Because Kotlin infers types, you rarely write them, but they still exist and the compiler checks them.\n\nNumbers do not silently mix: adding an Int to a Double gives a Double, and converting text to a number needs a call like \"42\".toInt(). Knowing the type of each value helps you pick the right operations and avoid surprises.",
          ps: "د Kotlin عام ډولونه دا دي: Int د بشپړو شمېرو لپاره، Double د لسیزو لپاره، Boolean د رښتیا یا دروغ لپاره، Char د یوه توري لپاره او String د متن لپاره. څرنګه چې Kotlin ډولونه اټکل کوي، تاسو یې لږ لیکئ، خو بیا هم شته او کمپایلر یې ګوري.\n\nشمېرې په پټه نه ګډېږي: له Double سره Int جمع کول Double ورکوي او متن په شمېره اړول د \"42\".toInt() په څېر زنګ ته اړتیا لري. د هر ارزښت ډول پېژندل مرسته کوي چې سم عملیات وټاکئ او له حیرانتیا څخه بچ شئ.",
        },
        code: `fun main() {
    val lessons: Int = 12
    val rating: Double = 4.8
    val isFree: Boolean = true
    val level: Char = 'A'
    println("Lessons: $lessons")
    println("Rating: $rating, Free: $isFree, Level: $level")
}`,
        output: `Lessons: 12
Rating: 4.8, Free: true, Level: A`,
        exercise: {
          en: "Which type would you use for a price like 19.99, and why not Int?",
          ps: "د 19.99 په څېر بیې لپاره به کوم ډول وکاروئ او ولې Int نه؟",
        },
        answer: {
          en: "Double, because the price has a decimal part that Int cannot store.",
          ps: "Double، ځکه بیه لسیزه برخه لري چې Int یې نشي ساتلی.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه" },
        body: {
          en: "An if expression chooses between paths based on a Boolean test. In Kotlin, if can also return a value, so you can assign its result directly to a variable instead of repeating assignments in each branch.\n\nWhen there are many options, when is cleaner than a long chain of else if. It can match single values, several values at once, or ranges like in 90..100. Always think about the else case so every possibility is covered.",
          ps: "if څرګندونه د Boolean ازمېښت پر بنسټ لاره ټاکي. په Kotlin کې if ارزښت هم بېرته ورکولی شي، نو پایله یې مستقیم متغیر ته ټاکلی شئ، پر ځای د دې چې په هره څانګه کې ټاکنه تکرار کړئ.\n\nکله چې ډېر انتخابونه وي، when د else if له اوږدې لړۍ څخه پاک دی. دا یو ارزښت، څو ارزښتونه یو ځای، یا د in 90..100 په څېر لړۍ سره سمون خوري. تل د else په اړه فکر وکړئ څو هر امکان پوښل شوی وي.",
        },
        code: `fun main() {
    val marks = 87
    val grade = when (marks) {
        in 90..100 -> "A"
        in 80..89 -> "B"
        in 70..79 -> "C"
        else -> "Keep practicing"
    }
    println("Marks: $marks, Grade: $grade")
}`,
        output: `Marks: 87, Grade: B`,
        exercise: {
          en: "Change marks to 95. What grade prints now?",
          ps: "marks 95 ته بدل کړئ. اوس کومه درجه چاپېږي؟",
        },
        answer: {
          en: "Grade A, because 95 falls in the range 90..100.",
          ps: "A درجه، ځکه 95 د 90..100 په لړۍ کې راځي.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (تکرار)" },
        body: {
          en: "Loops repeat work without copying code. A for loop walks through a range or a collection, while a while loop keeps going as long as its condition stays true. Ranges like 1..5 include both ends, and step lets you count by twos or more.\n\nUse for when you know the items in advance, such as a list of names. Use while when the ending depends on something changing, like a countdown. Make sure a while condition can become false, or the loop never stops.",
          ps: "لوپونه کار تکراروي پرته له دې چې کوډ کاپي کړئ. for لوپ په لړۍ یا ټولګه کې ګرځي، او while لوپ تر هغه وخته دوام کوي چې شرط یې رښتیا وي. د 1..5 په څېر لړۍ دواړه پایونه لري او step تاسو ته اجازه درکوي چې په دوو یا ډېرو وشمېرئ.\n\nکله چې توکي مخکې پېژنئ، لکه د نومونو لېست، for وکاروئ. کله چې پای په بدلېدونکي څه پورې اړه لري، لکه شاته شمېرنه، while وکاروئ. ډاډ ترلاسه کړئ چې د while شرط دروغ کېدلی شي، که نه لوپ هېڅکله نه درېږي.",
        },
        code: `fun main() {
    val topics = listOf("Variables", "Loops", "Functions")
    for ((index, topic) in topics.withIndex()) {
        println("Lesson \${index + 1}: $topic")
    }
}`,
        output: `Lesson 1: Variables
Lesson 2: Loops
Lesson 3: Functions`,
        exercise: {
          en: "Print the even numbers from 2 to 10 using a range with step.",
          ps: "د step سره لړۍ په کارولو له 2 څخه تر 10 پورې جفت شمېرې چاپ کړئ.",
        },
        answer: {
          en: "for (n in 2..10 step 2) println(n)",
          ps: "for (n in 2..10 step 2) println(n)",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions", ps: "فنکشنونه" },
        body: {
          en: "A function groups steps under a name so you can reuse them with different inputs. You declare parameters with their types, and after a colon you declare the type that comes back with return.\n\nShort functions can use an expression body with =, which keeps simple calculations on one line. Default parameter values make calls shorter: the caller only passes what is different. Give functions verb names like calculateTotal so their job is obvious.",
          ps: "فنکشن ګامونه تر یوه نوم لاندې راټولوي څو په بېلابېلو معلوماتو یې بیا وکاروئ. پارامیټرونه له ډولونو سره اعلانوئ او له کولن وروسته هغه ډول اعلانوئ چې په return سره بېرته راځي.\n\nلنډ فنکشنونه د = سره expression body کارولی شي، چې ساده حسابونه په یوه کرښه کې ساتي. ډیفالټ پارامیټر ارزښتونه زنګونه لنډوي: زنګ وهونکی یوازې هغه څه ورکوي چې توپیر لري. فنکشنونو ته د calculateTotal په څېر فعلي نومونه ورکړئ څو کار یې روښانه وي.",
        },
        code: `fun area(width: Int, height: Int): Int {
    return width * height
}

fun greet(name: String = "Student") = "Welcome, $name!"

fun main() {
    println("Area: " + area(6, 4))
    println(greet())
    println(greet("Laila"))
}`,
        output: `Area: 24
Welcome, Student!
Welcome, Laila!`,
        exercise: {
          en: "Write a function double(n: Int) that returns n multiplied by 2.",
          ps: "double(n: Int) فنکشن ولیکئ چې n په 2 کې ضرب کړي او بېرته یې ورکړي.",
        },
        answer: {
          en: "fun double(n: Int): Int { return n * 2 }",
          ps: "fun double(n: Int): Int { return n * 2 }",
        },
      },
      {
        slug: "syntax",
        title: { en: "Kotlin Syntax", ps: "د Kotlin نحو" },
        body: {
          en: "Kotlin code lives in .kt files and starts in main(). Statements do not need semicolons, blocks use braces, and comments use // or /* */. Functions begin with fun, and types come after names, like val age: Int = 20.\n\nKotlin infers many types for you, so val city = \"Kabul\" already knows city is a String. Write clear names and let inference do the typing work.",
          ps: "د Kotlin کوډ په .kt فایلونو کې وي او په main() کې پیلېږي. جملې سیمیکولن ته اړتیا نه لري، بلاکونه قوسونه کاروي او تبصرې // یا /* */ کاروي. فنکشنونه په fun پیلېږي او ډولونه له نومونو وروسته راځي، لکه val age: Int = 20.\n\nKotlin ډېر ډولونه ستاسو لپاره اټکل کوي، نو val city = \"Kabul\" لا پوهېږي چې city String دی. روښانه نومونه ولیکئ او اټکل ته د ډول کار پرېږدئ.",
        },
        code: "fun main() {\n    val city = \"Kabul\" // type inferred as String\n    val year: Int = 2026\n    println(\"$city, $year\")\n}",
        output: "Kabul, 2026",
        exercise: {
          en: "Declare val language = \"Kotlin\" and print it with a sentence.",
          ps: "val language = \"Kotlin\" اعلان کړئ او له جملې سره یې چاپ کړئ.",
        },
        answer: {
          en: "println(\"I learn $language\") after the declaration.",
          ps: "له اعلان وروسته println(\"I learn $language\") ولیکئ.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: "Operators do maths and comparisons: + - * / % for arithmetic, == and != for equality, and < > <= >= for order. Integer division drops the remainder, so 7 / 2 is 3, while 7.0 / 2 is 3.5.\n\nLogical operators combine conditions: && means and, || means or, and ! flips true to false. Use parentheses to make the intended order obvious to the next reader.",
          ps: "عمل کوونکي حساب او پرتله کوي: + - * / % د حساب لپاره، == او != د برابرۍ لپاره او < > <= >= د ترتیب لپاره. د بشپړو شمېرو وېش پاتې برخه غورځوي، نو 7 / 2 3 دی، خو 7.0 / 2 3.5 دی.\n\nمنطقي عمل کوونکي شرطونه یوځای کوي: && یعنې او، || یعنې یا او ! true په false اړوي. قوسونه وکاروئ څو مطلوب ترتیب بل لوستونکي ته روښانه وي.",
        },
        code: "fun main() {\n    println(7 / 2)\n    println(7.0 / 2)\n    println(17 % 5)\n    val age = 20\n    println(age >= 18 && age < 65)\n}",
        output: "3\n3.5\n2\ntrue",
        exercise: {
          en: "What is 29 % 4, and what does !false give?",
          ps: "29 % 4 څه دی او !false څه ورکوي؟",
        },
        answer: {
          en: "29 % 4 is 1, and !false is true.",
          ps: "29 % 4 1 دی او !false true دی.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "متنونه" },
        body: {
          en: "Strings hold text in double quotes. A template like \"Hello, $name\" inserts values, and ${...} inserts a whole expression. Useful members include length, uppercase(), lowercase(), trim(), and contains().\n\nStrings are immutable: uppercase() returns a new string and leaves the original unchanged. For text spanning lines, triple quotes keep the layout exactly as written.",
          ps: "متنونه په دوه ګونو نقلونو کې متن ساتي. Template لکه \"Hello, $name\" ارزښتونه دننه کوي او ${...} ټوله څرګندونه دننه کوي. ګټور غړي length، uppercase()، lowercase()، trim() او contains() دي.\n\nمتنونه نه بدلېږي: uppercase() نوی متن بېرته ورکوي او اصلي نه بدلوي. د څو کرښو متن لپاره، درې ګوني نقلونه بڼه هماغسې ساتي لکه لیکل شوې.",
        },
        code: "fun main() {\n    val name = \"  sara  \"\n    val clean = name.trim()\n    println(clean.uppercase())\n    println(\"Letters: ${clean.length}\")\n    println(clean.contains(\"ar\"))\n}",
        output: "SARA\nLetters: 4\ntrue",
        exercise: {
          en: "Print the first character of \"Kotlin\" and its lowercase form.",
          ps: "د \"Kotlin\" لومړی کرکټر او کوچنۍ بڼه یې چاپ کړئ.",
        },
        answer: {
          en: "\"Kotlin\"[0] is 'K', and \"Kotlin\".lowercase() is \"kotlin\".",
          ps: "\"Kotlin\"[0] 'K' دی او \"Kotlin\".lowercase() \"kotlin\" دی.",
        },
      },
      {
        slug: "when-expression",
        title: { en: "The when Expression", ps: "when څرګندونه" },
        body: {
          en: "when is Kotlin's powerful replacement for long if-else chains and switch statements. It matches a value against branches, supports ranges with in, several values separated by commas, and an else branch for everything else.\n\nBecause when is an expression, it can return a value directly into a variable. The compiler checks that all cases are covered when you match on an enum or sealed class.",
          ps: "when د اوږدو if-else ځنځیرونو او switch جملو لپاره د Kotlin ځواکمن بدیل دی. دا ارزښت له څانګو سره سمون کوي، په in سره رینجونه، په کاما جلا شوي څو ارزښتونه او د نورو ټولو لپاره else څانګه ملاتړ کوي.\n\nځکه when څرګندونه ده، ارزښت مستقیم متغیر ته بېرته ورکولی شي. کمپایلر ګوري چې ټولې قضیې پوښل شوې کله چې په enum یا sealed class سمون کوئ.",
        },
        code: "fun grade(score: Int): String = when (score) {\n    in 90..100 -> \"Excellent\"\n    in 70..89 -> \"Good\"\n    in 50..69 -> \"Pass\"\n    else -> \"Try again\"\n}\nfun main() { println(grade(84)) }",
        output: "Good",
        exercise: {
          en: "Write a when that maps day numbers 6 and 7 to \"Weekend\".",
          ps: "when ولیکئ چې د ورځو شمېرې 6 او 7 په \"Weekend\" بدلې کړي.",
        },
        answer: {
          en: "when (day) { 6, 7 -> \"Weekend\" else -> \"Weekday\" }",
          ps: "when (day) { 6, 7 -> \"Weekend\" else -> \"Weekday\" }",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: "An array holds a fixed number of items of one type. arrayOf() creates one, indices start at 0, and size tells you how many items exist. Access with square brackets, like marks[0].\n\nArrays have a fixed size, so when items must grow or shrink, prefer a MutableList. For primitive numbers, IntArray and friends avoid boxing overhead.",
          ps: "Array د یوه ډول ثابت شمېر توکي ساتي. arrayOf() یې جوړوي، شاخصونه له 0 پیلېږي او size درته وایي چې څو توکي شته. په څلورګونو قوسونو ورته ورشئ، لکه marks[0].\n\nArrayګانې ثابت اندازه لري، نو کله چې توکي باید زیات یا کم شي، MutableList غوره کړئ. د ساده شمېرو لپاره، IntArray او ملګري یې د boxing لګښت مخنیوی کوي.",
        },
        code: "fun main() {\n    val marks = arrayOf(90, 85, 78)\n    println(marks[0])\n    println(\"Count: ${marks.size}\")\n    println(\"Average: ${marks.average()}\")\n}",
        output: "90\nCount: 3\nAverage: 84.33333333333333",
        exercise: {
          en: "Change the second mark to 95 and print the array joined by commas.",
          ps: "دویمه نمره په 95 بدله کړئ او array په کاما یوځای چاپ کړئ.",
        },
        answer: {
          en: "marks[1] = 95 then println(marks.joinToString(\", \"))",
          ps: "marks[1] = 95 بیا println(marks.joinToString(\", \"))",
        },
      },
      {
        slug: "lambdas",
        title: { en: "Lambdas", ps: "Lambdaګانې" },
        body: {
          en: "A lambda is a small anonymous function written between braces, like { x: Int -> x * 2 }. Lambdas shine with collection functions: filter keeps matching items, map transforms each item, and forEach runs an action on every item.\n\nWhen a lambda has one parameter you may call it it, but naming the parameter is clearer in longer code. If the lambda is the last argument, Kotlin lets you move it outside the parentheses.",
          ps: "Lambda کوچنی بې نومه فنکشن دی چې د قوسونو ترمنځ لیکل کېږي، لکه { x: Int -> x * 2 }. Lambdaګانې د ټولګې فنکشنونو سره ځلېږي: filter سمون لرونکي توکي ساتي، map هر توکی بدلوي او forEach په هر توکي عمل چلوي.\n\nکله چې lambda یو پارامیټر ولري، it یې بللی شئ، خو په اوږد کوډ کې د پارامیټر نومول روښانه دي. که lambda وروستی دلیل وي، Kotlin اجازه درکوي چې له قوسونو بهر یې کېږدئ.",
        },
        code: "fun main() {\n    val numbers = listOf(1, 2, 3, 4, 5, 6)\n    val evens = numbers.filter { it % 2 == 0 }\n    val doubled = evens.map { it * 2 }\n    println(evens)\n    println(doubled)\n}",
        output: "[2, 4, 6]\n[4, 8, 12]",
        exercise: {
          en: "Use map to turn listOf(\"a\", \"bb\") into their lengths.",
          ps: "map وکاروئ چې listOf(\"a\", \"bb\") په اوږدوالیو بدل کړي.",
        },
        answer: {
          en: "listOf(\"a\", \"bb\").map { it.length } gives [1, 2].",
          ps: "listOf(\"a\", \"bb\").map { it.length } [1, 2] ورکوي.",
        },
      },
      {
        slug: "classes",
        title: { en: "Classes and Objects", ps: "کلاسونه او Objectونه" },
        body: {
          en: "A class is a blueprint; an object is one built instance. Properties declared in the primary constructor with val or var become part of each object, and functions inside the class describe behaviour.\n\nCreating an object needs no new keyword in Kotlin — just call the class like a function. Each object keeps its own property values.",
          ps: "کلاس نقشه ده؛ object یوه جوړه شوې بېلګه ده. هغه ځانګړتیاوې چې په لومړني constructor کې په val یا var اعلانېږي، د هر object برخه کېږي او د کلاس دننه فنکشنونه چلند بیانوي.\n\nد object جوړول په Kotlin کې new کلیمې ته اړتیا نه لري — یوازې کلاس د فنکشن په څېر وغواړئ. هر object خپل د ځانګړتیاوو ارزښتونه ساتي.",
        },
        code: "class Student(val name: String, var score: Int) {\n    fun report() = \"$name scored $score\"\n}\nfun main() {\n    val s = Student(\"Ahmad\", 92)\n    s.score = 95\n    println(s.report())\n}",
        output: "Ahmad scored 95",
        exercise: {
          en: "Add a passed() function returning true when score is at least 50.",
          ps: "passed() فنکشن ورزیات کړئ چې true بېرته ورکړي کله چې نمره لږ تر لږه 50 وي.",
        },
        answer: {
          en: "fun passed() = score >= 50 inside the class.",
          ps: "د کلاس دننه fun passed() = score >= 50.",
        },
      },
      {
        slug: "constructors",
        title: { en: "Constructors and Init", ps: "Constructor او Init" },
        body: {
          en: "The primary constructor sits in the class header. An init block runs when an object is created, perfect for validation with require(). Default parameter values let callers omit arguments they do not care about.\n\nSecondary constructors use the constructor keyword and must delegate to the primary one. In practice, default values usually replace secondary constructors and keep the class simpler.",
          ps: "لومړنی constructor د کلاس په سر کې وي. init بلاک هغه وخت چلېږي چې object جوړ شي، د require() سره د تایید لپاره مناسب دی. د پارامیټر ډیفالټ ارزښتونه زنګ وهونکو ته اجازه ورکوي چې هغه دلیلونه پرېږدي چې پروا یې نه لري.\n\nدویم constructorونه constructor کلیمه کاروي او باید لومړني ته وسپارل شي. په عمل کې، ډیفالټ ارزښتونه معمولاً د دویم constructor ځای نیسي او کلاس ساده ساتي.",
        },
        code: "class Course(val title: String, val weeks: Int = 4) {\n    init {\n        require(weeks > 0) { \"Weeks must be positive\" }\n    }\n}\nfun main() {\n    println(Course(\"Kotlin Basics\").weeks)\n    println(Course(\"Android\", 8).weeks)\n}",
        output: "4\n8",
        exercise: {
          en: "What happens if you create Course(\"X\", 0)?",
          ps: "څه پېښېږي که Course(\"X\", 0) جوړ کړئ؟",
        },
        answer: {
          en: "require fails and throws IllegalArgumentException with the message.",
          ps: "require ناکامېږي او له پیغام سره IllegalArgumentException غورځوي.",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث" },
        body: {
          en: "Inheritance lets a class reuse and extend another. Kotlin classes are final by default, so mark a class open before extending it, and mark members open before overriding them. The colon declares the parent, and super calls the parent version.\n\nPrefer inheritance for true \"is a\" relationships. When you only need shared behaviour, composition or interfaces usually age better.",
          ps: "میراث کلاس ته اجازه ورکوي چې بل وکاروي او وغځوي. د Kotlin کلاسونه په ډیفالټ final دي، نو له غځولو مخکې کلاس open وټاکئ او له override مخکې غړي open وټاکئ. کولن مور اعلانوي او super د مور بڼه غواړي.\n\nمیراث د ریښتینې \"is a\" اړیکې لپاره غوره کړئ. کله چې یوازې ګډ چلند ته اړتیا لرئ، ترکیب یا interface معمولاً ښه عمر کوي.",
        },
        code: "open class Person(val name: String) {\n    open fun introduce() = \"I am $name\"\n}\nclass Teacher(name: String, val subject: String) : Person(name) {\n    override fun introduce() = \"I am $name, I teach $subject\"\n}\nfun main() { println(Teacher(\"Laila\", \"Math\").introduce()) }",
        output: "I am Laila, I teach Math",
        exercise: {
          en: "Create a Student class extending Person with a grade property.",
          ps: "Student کلاس جوړ کړئ چې Person وغځوي او grade ځانګړتیا ولري.",
        },
        answer: {
          en: "class Student(name: String, val grade: Int) : Person(name)",
          ps: "class Student(name: String, val grade: Int) : Person(name)",
        },
      },
      {
        slug: "interfaces",
        title: { en: "Interfaces", ps: "Interfaceونه" },
        body: {
          en: "An interface is a contract: it lists functions a class promises to provide, without saying how. A class can implement many interfaces but extend only one class, which makes interfaces ideal for abilities like Drawable or Clickable.\n\nInterfaces can include default implementations, so implementers only override what differs. Code against the interface type, and swapping implementations becomes easy.",
          ps: "Interface تړون دی: هغه فنکشنونه ښيي چې کلاس یې چمتو کولو ژمنه کوي، پرته له دې چې ووایي څنګه. کلاس ډېر interfaceونه عملي کولی شي خو یوازې یو کلاس غځولی شي، چې interface د وړتیاوو لکه Drawable یا Clickable لپاره مناسب کوي.\n\nInterfaceونه ډیفالټ عملي کول لرلی شي، نو عملي کوونکي یوازې هغه څه override کوي چې توپیر لري. د interface ډول پر وړاندې کوډ ولیکئ او د عملي کولو بدلول اسانه کېږي.",
        },
        code: "interface Shape {\n    fun area(): Double\n}\nclass Square(val side: Double) : Shape {\n    override fun area() = side * side\n}\nfun main() { println(Square(5.0).area()) }",
        output: "25.0",
        exercise: {
          en: "Implement Shape with a Rectangle of width and height.",
          ps: "Shape د Rectangle سره عملي کړئ چې width او height ولري.",
        },
        answer: {
          en: "class Rectangle(val w: Double, val h: Double) : Shape { override fun area() = w * h }",
          ps: "class Rectangle(val w: Double, val h: Double) : Shape { override fun area() = w * h }",
        },
      },
      {
        slug: "data-classes",
        title: { en: "Data Classes", ps: "Data کلاسونه" },
        body: {
          en: "A data class is built for holding values. Kotlin generates equals(), hashCode(), toString(), and copy() from the primary constructor properties, so two data objects with equal values compare as equal.\n\ncopy() creates a modified twin while the original stays untouched — a clean pattern for updating state. Keep data classes focused on data; heavy behaviour belongs elsewhere.",
          ps: "Data کلاس د ارزښتونو ساتلو لپاره جوړ شوی. Kotlin له لومړني constructor ځانګړتیاوو څخه equals()، hashCode()، toString() او copy() جوړوي، نو دوه data objectونه چې برابر ارزښتونه ولري، برابر پرتله کېږي.\n\ncopy() بدل شوی غبرګونی جوړوي او اصلي نه بدلېږي — د حالت تازه کولو لپاره پاکه بڼه. Data کلاسونه په معلوماتو متمرکز وساتئ؛ دروند چلند بل ځای پورې اړه لري.",
        },
        code: "data class Book(val title: String, val pages: Int)\nfun main() {\n    val a = Book(\"Kotlin Guide\", 300)\n    val b = a.copy(pages = 320)\n    println(a)\n    println(b)\n    println(a == Book(\"Kotlin Guide\", 300))\n}",
        output: "Book(title=Kotlin Guide, pages=300)\nBook(title=Kotlin Guide, pages=320)\ntrue",
        exercise: {
          en: "Make a data class Point(x, y) and copy it with a new x.",
          ps: "data class Point(x, y) جوړ کړئ او په نوي x یې کاپي کړئ.",
        },
        answer: {
          en: "val p2 = Point(1, 2).copy(x = 5) gives Point(x=5, y=2).",
          ps: "val p2 = Point(1, 2).copy(x = 5) Point(x=5, y=2) ورکوي.",
        },
      },
      {
        slug: "null-safety",
        title: { en: "Null Safety", ps: "د Null خوندیتوب" },
        body: {
          en: "Kotlin separates nullable types (String?) from non-null types (String). A String can never hold null, so the compiler stops many crashes before the app runs. Use ?. for safe calls, ?: (Elvis) for a fallback value, and !! only when you are truly certain.\n\nSmart casts help too: after checking if (x != null), Kotlin treats x as non-null inside the block.",
          ps: "Kotlin nullable ډولونه (String?) له non-null ډولونو (String) جلا کوي. String هېڅکله null نه شي ساتلی، نو کمپایلر ډېرې غورځېدنې مخکې له دې چې اپ وچلېږي دروي. د خوندي زنګونو لپاره ?.، د بدیل ارزښت لپاره ?: (Elvis) او !! یوازې هغه وخت وکاروئ چې ریښتیا ډاډه یاست.\n\nSmart cast هم مرسته کوي: له if (x != null) کتنې وروسته، Kotlin په بلاک کې x non-null ګڼي.",
        },
        code: "fun main() {\n    val nickname: String? = null\n    println(nickname?.length)\n    println(nickname ?: \"No nickname\")\n    val city: String? = \"Herat\"\n    if (city != null) println(city.uppercase())\n}",
        output: "null\nNo nickname\nHERAT",
        exercise: {
          en: "What does the Elvis operator ?: do?",
          ps: "Elvis عمل کوونکی ?: څه کوي؟",
        },
        answer: {
          en: "It returns the left value if it is not null, otherwise the right fallback value.",
          ps: "که چپ ارزښت null نه وي هماغه بېرته ورکوي، کنه ښی بدیل ارزښت.",
        },
      },
      {
        slug: "collections",
        title: { en: "Collections: List, Set, Map", ps: "ټولګې: List، Set، Map" },
        body: {
          en: "A List keeps ordered items with duplicates allowed. A Set keeps unique items only. A Map stores key-value pairs for fast lookup by key. Read-only versions (listOf, setOf, mapOf) cannot change; mutable versions can.\n\nChoose by question: order matters → List; uniqueness matters → Set; lookup by name → Map. Collection functions like filter, map, and sumOf work on all of them.",
          ps: "List ترتیب شوي توکي ساتي او تکرار اجازه لري. Set یوازې ځانګړي توکي ساتي. Map د کیلي په واسطه چټکې لټونې لپاره کیلي-ارزښت جوړې ساتي. یوازې لوستل کېدونکې بڼې (listOf، setOf، mapOf) نه بدلېږي؛ بدلېدونکې بڼې بدلېدلی شي.\n\nد پوښتنې له مخې وټاکئ: ترتیب مهم دی → List؛ ځانګړتیا مهمه ده → Set؛ په نوم لټونه → Map. د ټولګې فنکشنونه لکه filter، map او sumOf په ټولو کار کوي.",
        },
        code: "fun main() {\n    val scores = mapOf(\"Java\" to 90, \"Kotlin\" to 95)\n    val tags = setOf(\"android\", \"kotlin\", \"android\")\n    println(scores[\"Kotlin\"])\n    println(tags.size)\n    println(scores.values.sum())\n}",
        output: "95\n2\n185",
        exercise: {
          en: "Create a mutable list of tasks, add one, and print its size.",
          ps: "د دندو بدلېدونکی list جوړ کړئ، یو ورزیات کړئ او اندازه یې چاپ کړئ.",
        },
        answer: {
          en: "val tasks = mutableListOf(\"Read\"); tasks.add(\"Code\"); println(tasks.size) prints 2.",
          ps: "val tasks = mutableListOf(\"Read\"); tasks.add(\"Code\"); println(tasks.size) 2 چاپوي.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې" },
        body: {
          en: "Exceptions signal that something went wrong: invalid input, a missing file, a failed parse. Wrap risky code in try, handle specific failures in catch, and use finally for cleanup that must always run.\n\nIn Kotlin, try is an expression, so it can produce a value. Catch the most specific exception first, and never swallow errors silently — at least log what happened.",
          ps: "استثناوې ښيي چې یو څه غلط شوي: ناسم ننوت، ورک فایل، ناکامه تجزیه. خطرناک کوډ په try کې واچوئ، ځانګړې ناکامۍ په catch سمبال کړئ او finally د هغه پاکولو لپاره وکاروئ چې تل باید وچلېږي.\n\nپه Kotlin کې try څرګندونه ده، نو ارزښت تولیدولی شي. تر ټولو ځانګړې استثنا لومړی ونیسئ او تېروتنې هېڅکله په چوپتیا مه تېروئ — لږ تر لږه ثبت کړئ چې څه پېښ شوي.",
        },
        code: "fun main() {\n    val text = \"abc\"\n    val number = try {\n        text.toInt()\n    } catch (e: NumberFormatException) {\n        -1\n    }\n    println(number)\n}",
        output: "-1",
        exercise: {
          en: "Use toIntOrNull() instead and print a fallback with ?:.",
          ps: "پر ځای یې toIntOrNull() وکاروئ او په ?: سره بدیل چاپ کړئ.",
        },
        answer: {
          en: "println(\"abc\".toIntOrNull() ?: 0) prints 0.",
          ps: "println(\"abc\".toIntOrNull() ?: 0) 0 چاپوي.",
        },
      },
      {
        slug: "coroutines-concept",
        title: { en: "Coroutines Concept", ps: "د Coroutine مفهوم" },
        body: {
          en: "Coroutines let you write asynchronous code that reads top to bottom. A suspend function can pause without blocking the thread, which matters on Android where blocking the main thread freezes the screen.\n\nlaunch starts work in the background; async returns a Deferred you await for a result. They live in the kotlinx.coroutines library, added as a dependency. Start coroutines in a proper scope so they cancel when their screen or job ends.",
          ps: "Coroutine تاسو ته اجازه درکوي چې غیر هممهاله کوډ ولیکئ چې له پورته څخه ښکته لوستل کېږي. suspend فنکشن له thread درولو پرته درېدلی شي، چې په Android کې مهم دی چېرې چې اصلي thread درول سکرین کنګل کوي.\n\nlaunch کار په شا کې پیلوي؛ async Deferred بېرته ورکوي چې د پایلې لپاره یې await کوئ. دوی په kotlinx.coroutines کتابتون کې دي، چې د تړاو په توګه ورزیاتېږي. Coroutine په سم scope کې پیل کړئ څو کله چې سکرین یا کار یې ختم شي، لغوه شي.",
        },
        code: "import kotlinx.coroutines.*\n\nsuspend fun fetchName(): String {\n    delay(100) // pause without blocking\n    return \"Sara\"\n}\nfun main() = runBlocking {\n    println(fetchName())\n}",
        output: "Sara",
        exercise: {
          en: "Why is delay() better than Thread.sleep() in a coroutine?",
          ps: "ولې په coroutine کې delay() له Thread.sleep() څخه غوره دی؟",
        },
        answer: {
          en: "delay suspends only the coroutine and frees the thread; sleep blocks the whole thread.",
          ps: "delay یوازې coroutine دروي او thread آزادوي؛ sleep ټول thread دروي.",
        },
      },
      {
        slug: "ranges",
        title: { en: "Ranges and Progressions", ps: "رینجونه او پرمختګونه" },
        body: {
          en: "The .. operator creates an inclusive range, like 1..5. Use until for an exclusive end, downTo to count backwards, and step to skip values. Ranges work in for loops and with in checks.\n\nA range of characters, 'a'..'z', is just as valid. Combining ranges with when makes grade and age checks read like plain language.",
          ps: ".. عمل کوونکی شامل رینج جوړوي، لکه 1..5. د ځانګړي پای لپاره until، د شاته شمېرلو لپاره downTo او د ارزښتونو پرېښودلو لپاره step وکاروئ. رینجونه په for لوپونو او in کتنو کې کار کوي.\n\nد کرکټرونو رینج، 'a'..'z'، هم سم دی. رینجونه له when سره یوځای کول د نمرو او عمر کتنې د ساده ژبې په څېر لولي.",
        },
        code: "fun main() {\n    for (i in 1..5 step 2) print(\"$i \")\n    println()\n    for (i in 3 downTo 1) print(\"$i \")\n    println()\n    println(7 in 1..10)\n}",
        output: "1 3 5 \n3 2 1 \ntrue",
        exercise: {
          en: "Print even numbers from 2 to 10 using a range with step.",
          ps: "له 2 څخه تر 10 پورې جفت شمېرې د step لرونکي رینج په مرسته چاپ کړئ.",
        },
        answer: {
          en: "for (i in 2..10 step 2) println(i)",
          ps: "for (i in 2..10 step 2) println(i)",
        },
      },
      {
        slug: "string-templates",
        title: { en: "String Templates", ps: "د متن Templateونه" },
        body: {
          en: "Templates embed values directly in strings: $name for a variable and ${expression} for calculations. They replace messy concatenation and make messages easy to read and translate.\n\nEscape a literal dollar sign with a backslash. Templates also work inside triple-quoted raw strings, handy for building formatted reports or JSON by hand in exercises.",
          ps: "Templateونه ارزښتونه مستقیم په متن کې دننه کوي: د متغیر لپاره $name او د حسابونو لپاره ${expression}. دوی ګډوډ یوځای کول بدلوي او پیغامونه لوستل او ژباړل اسانه کوي.\n\nاصلي ډالر نښه په شاته سلېش وتښتوئ. Templateونه په درې ګونو نقلونو خامو متنو کې هم کار کوي، چې د بڼه شویو راپورونو یا په لاس JSON جوړولو لپاره ګټور دي.",
        },
        code: "fun main() {\n    val item = \"Notebook\"\n    val price = 120\n    val qty = 3\n    println(\"$item x$qty = ${price * qty} AFN\")\n}",
        output: "Notebook x3 = 360 AFN",
        exercise: {
          en: "Print \"Next year: 2027\" using a template with 2026 + 1.",
          ps: "\"Next year: 2027\" د template په مرسته له 2026 + 1 سره چاپ کړئ.",
        },
        answer: {
          en: "println(\"Next year: ${2026 + 1}\")",
          ps: "println(\"Next year: ${2026 + 1}\")",
        },
      },
      {
        slug: "type-conversion",
        title: { en: "Type Conversion", ps: "د ډول بدلول" },
        body: {
          en: "Kotlin does not silently convert numbers: an Int will not become a Long or Double by itself. Call toDouble(), toInt(), toString(), and friends explicitly, so precision loss is always a visible choice.\n\nText converts with toInt() (throwing on bad input) or toIntOrNull() (returning null). Converting a Double to Int truncates toward zero — 9.9 becomes 9, not 10.",
          ps: "Kotlin شمېرې په چوپتیا نه بدلوي: Int پخپله Long یا Double نه کېږي. toDouble()، toInt()، toString() او ملګري یې په ښکاره وغواړئ، څو د دقت له لاسه ورکول تل ښکاره انتخاب وي.\n\nمتن په toInt() بدلېږي (په ناسم ننوت غورځوي) یا toIntOrNull() (null بېرته ورکوي). Double په Int بدلول صفر ته لنډوي — 9.9 9 کېږي، نه 10.",
        },
        code: "fun main() {\n    val count = 7\n    println(count.toDouble() / 2)\n    println(9.9.toInt())\n    println(\"42\".toInt() + 8)\n}",
        output: "3.5\n9\n50",
        exercise: {
          en: "Convert \"3.5\" to Double and multiply it by 2.",
          ps: "\"3.5\" په Double بدل کړئ او په 2 کې یې ضرب کړئ.",
        },
        answer: {
          en: "\"3.5\".toDouble() * 2 gives 7.0.",
          ps: "\"3.5\".toDouble() * 2 7.0 ورکوي.",
        },
      },
      {
        slug: "companion-object",
        title: { en: "Companion Objects", ps: "Companion Objectونه" },
        body: {
          en: "Kotlin has no static keyword. A companion object inside a class holds members shared by all instances, called through the class name — the natural home for factory functions and constants.\n\nOnly one companion object is allowed per class. For truly global helpers, a top-level function or a plain object declaration often reads even better.",
          ps: "Kotlin static کلیمه نه لري. د کلاس دننه companion object هغه غړي ساتي چې ټولې بېلګې یې شریکوي، د کلاس په نوم غوښتل کېږي — د فابریکې فنکشنونو او ثابتو لپاره طبیعي کور.\n\nپه هر کلاس کې یوازې یو companion object اجازه لري. د ریښتینو نړیوالو مرستندویانو لپاره، د پورته کچې فنکشن یا ساده object اعلان ډېر ځله لا ښه لوستل کېږي.",
        },
        code: "class Student(val name: String) {\n    companion object {\n        const val SCHOOL = \"ATAL Academy\"\n        fun guest() = Student(\"Guest\")\n    }\n}\nfun main() {\n    println(Student.SCHOOL)\n    println(Student.guest().name)\n}",
        output: "ATAL Academy\nGuest",
        exercise: {
          en: "Add a companion function create(name) that returns a Student.",
          ps: "companion فنکشن create(name) ورزیات کړئ چې Student بېرته ورکړي.",
        },
        answer: {
          en: "fun create(name: String) = Student(name) inside the companion object.",
          ps: "د companion object دننه fun create(name: String) = Student(name).",
        },
      },
      {
        slug: "sealed-classes",
        title: { en: "Sealed Classes", ps: "Sealed کلاسونه" },
        body: {
          en: "A sealed class restricts which subclasses may exist — all are known at compile time. Combined with when, the compiler forces you to handle every case, making state modelling safe: Loading, Success, and Error for a screen, for example.\n\nSealed subclasses can carry different data, unlike plain enums. This is the backbone of clean UI state in modern Android apps.",
          ps: "Sealed کلاس محدودوي چې کوم فرعي کلاسونه شته کېدلی شي — ټول د کمپایل پر مهال معلوم دي. له when سره یوځای، کمپایلر تاسو اړ کوي چې هره قضیه سمبال کړئ، چې د حالت ماډل کول خوندي کوي: د سکرین لپاره Loading، Success او Error، د بېلګې په توګه.\n\nSealed فرعي کلاسونه توپیر لرونکي معلومات لرلی شي، د ساده enum برعکس. دا په عصري Android اپونو کې د پاک UI حالت ملا ده.",
        },
        code: "sealed class Result {\n    data class Success(val data: String) : Result()\n    data class Failure(val message: String) : Result()\n    object Loading : Result()\n}\nfun show(r: Result) = when (r) {\n    is Result.Success -> \"Got: ${r.data}\"\n    is Result.Failure -> \"Error: ${r.message}\"\n    Result.Loading -> \"Please wait\"\n}\nfun main() { println(show(Result.Success(\"Lessons\"))) }",
        output: "Got: Lessons",
        exercise: {
          en: "Why does when need no else branch here?",
          ps: "ولې when دلته else څانګې ته اړتیا نه لري؟",
        },
        answer: {
          en: "Sealed subclasses are all known, and every one is handled, so the compiler proves completeness.",
          ps: "Sealed فرعي کلاسونه ټول معلوم دي او هر یو سمبال شوی، نو کمپایلر بشپړتیا ثابتوي.",
        },
      },
      {
        slug: "scope-functions",
        title: { en: "Scope Functions", ps: "Scope فنکشنونه" },
        body: {
          en: "let, run, with, apply, and also execute a block in an object's context. apply configures an object and returns it; let transforms a value and is great with nullable types; also is for side effects like logging.\n\nThey reduce repetition of a variable name, but overusing them hurts readability. Pick the one whose intent matches, and keep blocks short.",
          ps: "let، run، with، apply او also بلاک د object په شرایطو کې چلوي. apply object تنظیموي او بېرته یې ورکوي؛ let ارزښت بدلوي او له nullable ډولونو سره ښه دی؛ also د اړخیزو اغېزو لکه ثبتولو لپاره دی.\n\nدوی د متغیر نوم تکرار کموي، خو ډېر کارول یې لوستل خرابوي. هغه وټاکئ چې موخه یې سمون لري او بلاکونه لنډ وساتئ.",
        },
        code: "data class Profile(var name: String = \"\", var city: String = \"\")\nfun main() {\n    val p = Profile().apply {\n        name = \"Sara\"\n        city = \"Kabul\"\n    }\n    val label = p.name.let { \"Student: $it\" }\n    println(p)\n    println(label)\n}",
        output: "Profile(name=Sara, city=Kabul)\nStudent: Sara",
        exercise: {
          en: "Use also to print a list's size while keeping the list.",
          ps: "also وکاروئ چې د list اندازه چاپ کړي او list وساتي.",
        },
        answer: {
          en: "val nums = listOf(1,2,3).also { println(it.size) }",
          ps: "val nums = listOf(1,2,3).also { println(it.size) }",
        },
      },
      {
        slug: "higher-order-functions",
        title: { en: "Higher-Order Functions", ps: "لوړې کچې فنکشنونه" },
        body: {
          en: "A higher-order function takes a function as a parameter or returns one. The parameter type looks like (Int) -> Int: input types, arrow, return type. This is how filter and map receive your lambda.\n\nWriting your own lets callers plug in behaviour: one repeat function, many possible actions. Mark small ones inline to avoid lambda allocation overhead.",
          ps: "لوړې کچې فنکشن فنکشن د پارامیټر په توګه اخلي یا یو بېرته ورکوي. د پارامیټر ډول داسې ښکاري (Int) -> Int: د ننوت ډولونه، غشی، د بېرته ورکولو ډول. همداسې filter او map ستاسو lambda اخلي.\n\nخپل لیکل زنګ وهونکو ته اجازه ورکوي چې چلند ورزیات کړي: یو repeat فنکشن، ډېر ممکن عملونه. کوچني یې inline وټاکئ څو د lambda ځانګړي کولو لګښت مخنیوی وشي.",
        },
        code: "fun applyTwice(value: Int, action: (Int) -> Int): Int {\n    return action(action(value))\n}\nfun main() {\n    println(applyTwice(3) { it + 4 })\n    println(applyTwice(2) { it * 10 })\n}",
        output: "11\n200",
        exercise: {
          en: "Call applyTwice(5) with a lambda that squares the number.",
          ps: "applyTwice(5) له هغه lambda سره وغواړئ چې شمېره مربع کړي.",
        },
        answer: {
          en: "applyTwice(5) { it * it } gives 625.",
          ps: "applyTwice(5) { it * it } 625 ورکوي.",
        },
      },
      {
        slug: "generics",
        title: { en: "Generics", ps: "Generics" },
        body: {
          en: "Generics let one class or function work with many types safely. A Box<T> can hold a String today and an Int tomorrow, and the compiler still checks every use — no casts, no surprises.\n\nList<T> and Map<K, V> are generic types you already use daily. Add constraints like <T : Number> when the code needs certain abilities from the type.",
          ps: "Generics یوه کلاس یا فنکشن ته اجازه ورکوي چې له ډېرو ډولونو سره په خوندي ډول کار وکړي. Box<T> نن String او سبا Int ساتلی شي، او کمپایلر لا هر کارول ګوري — هېڅ cast نه، هېڅ حیرانتیا نه.\n\nList<T> او Map<K, V> generic ډولونه دي چې تاسو یې لا هره ورځ کاروئ. محدودیتونه لکه <T : Number> ورزیات کړئ کله چې کوډ له ډول څخه ځینو وړتیاوو ته اړتیا ولري.",
        },
        code: "class Box<T>(val item: T) {\n    fun show() = \"Box contains: $item\"\n}\nfun main() {\n    println(Box(\"Kotlin\").show())\n    println(Box(42).show())\n}",
        output: "Box contains: Kotlin\nBox contains: 42",
        exercise: {
          en: "Write a generic function firstOrNull for a List<T>.",
          ps: "د List<T> لپاره generic فنکشن firstOrNull ولیکئ.",
        },
        answer: {
          en: "fun <T> firstOrNull(list: List<T>): T? = list.firstOrNull()",
          ps: "fun <T> firstOrNull(list: List<T>): T? = list.firstOrNull()",
        },
      },
      {
        slug: "android-project",
        title: { en: "Kotlin for Android", ps: "Kotlin د Android لپاره" },
        body: {
          en: "On Android, Kotlin with Jetpack Compose builds screens from composable functions: you describe the UI for a state, and Compose redraws what changed. remember keeps values across recompositions, and mutableStateOf makes changes trigger updates.\n\nKeep business logic in a ViewModel, expose state to the UI, and let coroutines handle network or database work off the main thread.",
          ps: "په Android کې، Kotlin له Jetpack Compose سره سکرینونه له composable فنکشنونو جوړوي: تاسو د حالت لپاره UI بیانوئ او Compose هغه څه بیا رسموي چې بدل شوي. remember ارزښتونه د بیا ترکیبونو په اوږدو کې ساتي او mutableStateOf بدلونونه تازه کول پیلوي.\n\nسوداګریز منطق په ViewModel کې وساتئ، حالت UI ته ښکاره کړئ او coroutine ته اجازه ورکړئ چې شبکه یا ډیټابیس کار له اصلي thread څخه بهر سمبال کړي.",
        },
        code: "// Compose idea (inside an Android project)\n@Composable\nfun CounterScreen() {\n    var count by remember { mutableStateOf(0) }\n    Button(onClick = { count++ }) {\n        Text(\"Clicked $count times\")\n    }\n}",
        output: "Clicked 0 times",
        exercise: {
          en: "What does mutableStateOf give a Compose screen?",
          ps: "mutableStateOf د Compose سکرین ته څه ورکوي؟",
        },
        answer: {
          en: "Observable state: when the value changes, Compose recomposes the UI that reads it.",
          ps: "لیدل کېدونکی حالت: کله چې ارزښت بدل شي، Compose هغه UI بیا جوړوي چې لولي یې.",
        },
      },
      {
        slug: "mini-project",
        title: { en: "Project: Grade Manager", ps: "پروژه: د نمرو مدیر" },
        body: {
          en: "Build a grade manager: a data class Student, a list of students, functions for average and top student using lambdas, a when for letter grades, and null-safe handling for a missing student lookup.\n\nPrint a tidy report with string templates. Then extend it: filter passing students, sort by score, and group by grade — each is one collection function away.",
          ps: "د نمرو مدیر جوړ کړئ: data class Student، د زده کوونکو list، د اوسط او غوره زده کوونکي لپاره په lambda فنکشنونه، د لیک نمرو لپاره when او د ورک زده کوونکي لټونې لپاره null خوندي سمبالول.\n\nپه متن templateونو منظم راپور چاپ کړئ. بیا یې وغځوئ: بریالي زده کوونکي فلټر کړئ، په نمره یې ترتیب کړئ او په درجه یې ډله کړئ — هر یو یو د ټولګې فنکشن لرې دی.",
        },
        code: "data class Student(val name: String, val score: Int)\nfun main() {\n    val students = listOf(Student(\"Ahmad\", 92), Student(\"Laila\", 85), Student(\"Omar\", 47))\n    val average = students.map { it.score }.average()\n    val top = students.maxByOrNull { it.score }\n    println(\"Average: $average\")\n    println(\"Top: ${top?.name}\")\n    println(\"Passing: ${students.count { it.score >= 50 }}\")\n}",
        output: "Average: 74.66666666666667\nTop: Ahmad\nPassing: 2",
        exercise: {
          en: "Print the names of students who scored below 50.",
          ps: "د هغو زده کوونکو نومونه چاپ کړئ چې له 50 څخه کمې نمرې لري.",
        },
        answer: {
          en: "students.filter { it.score < 50 }.forEach { println(it.name) }",
          ps: "students.filter { it.score < 50 }.forEach { println(it.name) }",
        },
      },
    ],
  },
  {
    slug: "swift",
    name: "Swift",
    tagline: {
      en: "Apple's language for iOS, macOS and more.",
      ps: "د iOS، macOS او نورو لپاره د Apple ژبه.",
    },
    color: "#f05138",
    category: "mobile",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to Swift", ps: "د Swift پیژندنه" },
        body: {
          en: "Swift is the language Apple created for building apps on iPhone, iPad, Mac, Apple Watch, and Apple TV. It is open source, fast, and designed to be safe: many mistakes that crash apps in older languages are caught by the compiler in Swift.\n\nSwift code reads close to plain English and needs no semicolons or main function for simple scripts. You print with print(). Most developers write Swift in Xcode, where previews and simulators show the app while you build it.",
          ps: "Swift هغه ژبه ده چې Apple د iPhone، iPad، Mac، Apple Watch او Apple TV لپاره د اپونو جوړولو لپاره جوړه کړې. دا open source، چټکه او خوندي ډیزاین شوې ده: ډېرې تېروتنې چې په زړو ژبو کې اپونه غورځوي، په Swift کې کمپایلر نیسي.\n\nSwift کوډ ساده انګلیسي ته نږدې لوستل کېږي او د ساده سکریپټونو لپاره سیمیکولن یا main فنکشن ته اړتیا نلري. چاپ په print() کوئ. ډېری پراختیا ورکوونکي Swift په Xcode کې لیکي، چېرې چې preview او simulator د جوړولو پر مهال اپ ښيي.",
        },
        code: `print("Hello, Swift!")
print("Building apps for iPhone and Mac.")`,
        output: `Hello, Swift!
Building apps for iPhone and Mac.`,
        exercise: {
          en: "Print your name and the app idea you would like to build.",
          ps: "خپل نوم او هغه اپ نظر چاپ کړئ چې جوړول یې غواړئ.",
        },
        answer: {
          en: "Add two print() lines with your name and idea inside the quotes.",
          ps: "دوه print() کرښې ورزیاتې کړئ چې ستاسو نوم او نظر په کوټونو کې وي.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables and Constants", ps: "متغیرونه او ثابت ارزښتونه" },
        body: {
          en: "In Swift, let creates a constant whose value cannot change, and var creates a variable you can update. Apple recommends starting with let and switching to var only when you truly need change; this prevents accidental edits.\n\n- let appName = \"Study\" — fixed\n- var users = 120 — can grow\n- Swift infers the type automatically\n\nInside a string, \\(value) inserts a variable's value into the text. This is called string interpolation and is used constantly in real apps.",
          ps: "په Swift کې let ثابت ارزښت جوړوي چې نشي بدلېدلی او var متغیر جوړوي چې تازه کولی یې شئ. Apple سپارښتنه کوي چې له let پیل وکړئ او یوازې هغه وخت var ته لاړ شئ چې رښتیا بدلون ته اړتیا لرئ؛ دا ناڅاپي بدلونونه مخنیوی کوي.\n\n- let appName = \"Study\" — ثابت\n- var users = 120 — وده کولی شي\n- Swift ډول پخپله اټکل کوي\n\nپه متن کې دننه، \\(value) د متغیر ارزښت په متن کې اچوي. دې ته string interpolation ویل کېږي او په ریښتینو اپونو کې تل کارېږي.",
        },
        code: `let appName = "StudyCards"
var users = 120
users += 35
print("\\(appName) now has \\(users) users")`,
        output: `StudyCards now has 155 users`,
        exercise: {
          en: "What happens if you try to change a let constant after creating it?",
          ps: "که له جوړولو وروسته د let ثابت ارزښت بدلولو هڅه وکړئ، څه کېږي؟",
        },
        answer: {
          en: "The compiler shows an error; use var if the value must change.",
          ps: "کمپایلر تېروتنه ښيي؛ که ارزښت باید بدل شي، var وکاروئ.",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: "Swift's basic types are Int for whole numbers, Double for precise decimals, Bool for true or false, Character for one character, and String for text. Swift is strongly typed: a variable keeps its type, so you cannot put text into a number variable by accident.\n\nWhen types must meet, convert on purpose, for example Double(count) or String(total). Writing the type yourself, like let price: Double = 9, makes intent clear when inference might choose Int instead.",
          ps: "د Swift بنسټیز ډولونه دا دي: Int د بشپړو شمېرو لپاره، Double د دقیقو لسیزو لپاره، Bool د رښتیا یا دروغ لپاره، Character د یوه توري لپاره او String د متن لپاره. Swift په کلکه typed دی: متغیر خپل ډول ساتي، نو متن په ناڅاپي ډول د شمېرې متغیر ته نشئ اچولی.\n\nکله چې ډولونه باید سره یوځای شي، په قصدي ډول یې واړوئ، د بېلګې په توګه Double(count) یا String(total). ډول پخپله لیکل، لکه let price: Double = 9، نیت روښانه کوي کله چې اټکل ښايي Int وټاکي.",
        },
        code: `let lessons: Int = 18
let price: Double = 9.5
let published: Bool = true
let grade: Character = "B"
print("Lessons: \\(lessons), Price: \\(price)")
print("Published: \\(published), Grade: \\(grade)")`,
        output: `Lessons: 18, Price: 9.5
Published: true, Grade: B`,
        exercise: {
          en: "Which type stores a single letter, and which stores a whole sentence?",
          ps: "کوم ډول یو توری ساتي او کوم بشپړه جمله ساتي؟",
        },
        answer: {
          en: "Character stores one letter; String stores a sentence.",
          ps: "Character یو توری ساتي؛ String جمله ساتي.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه" },
        body: {
          en: "An if statement runs code only when its condition is true, and else handles the other case. Swift conditions must be real Bool values; a number alone is not accepted as true or false, which removes a whole family of bugs.\n\nFor choosing among several values, switch is tidy and must cover every case, usually with a default. Ranges like 80...89 work inside switch, making grade-style decisions short and readable.",
          ps: "if بیانیه کوډ یوازې هغه وخت چلوي چې شرط یې رښتیا وي او else بل حالت سمبالوي. د Swift شرطونه باید ریښتیني Bool ارزښتونه وي؛ یوازې شمېره د رښتیا یا دروغ په توګه نه منل کېږي، چې د تېروتنو یوه ټوله کورنۍ لرې کوي.\n\nد څو ارزښتونو ترمنځ ټاکلو لپاره switch پاک دی او باید هر حالت پوښي، معمولاً په default سره. د 80...89 په څېر لړۍ په switch کې کار کوي او د درجې په څېر پرېکړې لنډې او لوستل کېدونکې کوي.",
        },
        code: `let battery = 64
let status: String
switch battery {
case 80...100:
    status = "Plenty of charge"
case 40...79:
    status = "Good for now"
default:
    status = "Please charge soon"
}
print("Battery \\(battery)%: \\(status)")`,
        output: `Battery 64%: Good for now`,
        exercise: {
          en: "Set battery to 25. Which message prints?",
          ps: "battery 25 ته وټاکئ. کوم پیغام چاپېږي؟",
        },
        answer: {
          en: "\"Please charge soon\", because 25 falls into the default case.",
          ps: "\"Please charge soon\"، ځکه 25 په default حالت کې راځي.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (تکرار)" },
        body: {
          en: "A for-in loop visits each item in a range, array, or string. The closed range 1...3 includes 3, while the half-open range 1..<3 stops before 3. Choosing the right one prevents off-by-one mistakes.\n\nA while loop repeats until its condition becomes false, which suits tasks like retrying until a download succeeds. If you do not need the loop value, replace it with an underscore _. Keep loop bodies short so the repetition stays easy to follow.",
          ps: "for-in لوپ په لړۍ، array یا متن کې هر توکي ته ځي. تړلې لړۍ 1...3، 3 هم لري، او نیم پرانیستې لړۍ 1..<3 له 3 مخکې درېږي. سمه ټاکل د یوې شمېرې تېروتنې مخنیوی کوي.\n\nwhile لوپ تر هغه وخته تکرارېږي چې شرط یې دروغ شي، چې د هغو کارونو لپاره مناسب دی لکه تر بریالي ډاونلوډ پورې بیا هڅه. که د لوپ ارزښت ته اړتیا نلرئ، په underscore _ یې بدل کړئ. د لوپ بدن لنډ وساتئ څو تکرار اسانه تعقیب شي.",
        },
        code: `let days = ["Sat", "Sun", "Mon"]
for (index, day) in days.enumerated() {
    print("Day \\(index + 1): \\(day)")
}

var countdown = 3
while countdown > 0 {
    print("Starting in \\(countdown)")
    countdown -= 1
}`,
        output: `Day 1: Sat
Day 2: Sun
Day 3: Mon
Starting in 3
Starting in 2
Starting in 1`,
        exercise: {
          en: "Print the numbers 1 to 5 with a for-in loop and a closed range.",
          ps: "له 1 څخه تر 5 پورې شمېرې په for-in لوپ او تړلې لړۍ چاپ کړئ.",
        },
        answer: {
          en: "for number in 1...5 { print(number) }",
          ps: "for number in 1...5 { print(number) }",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions", ps: "فنکشنونه" },
        body: {
          en: "Functions package reusable steps. Each parameter has a label used at the call site and a name used inside, which makes Swift calls read almost like sentences: send(message: \"Hi\", to: \"Sara\").\n\nAn arrow -> declares the return type, and return sends the value back. Parameters can have default values so common calls stay short. If a function only does one simple calculation, keep it small and name it after what it produces.",
          ps: "فنکشنونه بیا کارېدونکي ګامونه راټولوي. هر پارامیټر یو label لري چې د زنګ په ځای کې کارېږي او یو نوم چې دننه کارېږي، چې د Swift زنګونه تقریباً د جملو په څېر لولي: send(message: \"Hi\", to: \"Sara\").\n\nغشی -> د بېرته ورکولو ډول اعلانوي او return ارزښت بېرته لېږي. پارامیټرونه ډیفالټ ارزښتونه لرلی شي څو عام زنګونه لنډ پاتې شي. که فنکشن یوازې یو ساده حساب کوي، کوچنی یې وساتئ او نوم یې د هغه څه په نوم کېږدئ چې تولیدوي یې.",
        },
        code: `func discounted(price: Double, percent: Double = 10) -> Double {
    return price - (price * percent / 100)
}

print("Final price: \\(discounted(price: 200))")
print("With 25% off: \\(discounted(price: 200, percent: 25))")`,
        output: `Final price: 180.0
With 25% off: 150.0`,
        exercise: {
          en: "Write a function square(_ n: Int) -> Int that returns n times n.",
          ps: "square(_ n: Int) -> Int فنکشن ولیکئ چې n ضرب n بېرته ورکړي.",
        },
        answer: {
          en: "func square(_ n: Int) -> Int { return n * n }",
          ps: "func square(_ n: Int) -> Int { return n * n }",
        },
      },
      {
        slug: "syntax",
        title: { en: "Swift Syntax", ps: "د Swift نحو" },
        body: {
          en: "Swift code ends statements without semicolons, uses braces for blocks, and comments with // or /* */. Constants use let and variables use var — prefer let until you truly need change, because the compiler then protects the value.\n\nType inference is strong: let city = \"Kabul\" is a String automatically. String interpolation, \\(name), inserts values into text.",
          ps: "د Swift کوډ جملې له سیمیکولن پرته ختموي، د بلاکونو لپاره قوسونه کاروي او تبصرې په // یا /* */ کوي. ثابتونه let او متغیرونه var کاروي — تر هغه let غوره کړئ چې ریښتیا بدلون ته اړتیا ولرئ، ځکه کمپایلر بیا ارزښت ساتي.\n\nد ډول اټکل ځواکمن دی: let city = \"Kabul\" پخپله String دی. د متن دننه کول، \\(name)، ارزښتونه په متن کې دننه کوي.",
        },
        code: "let city = \"Kabul\"\nvar lessons = 3\nlessons += 1\nprint(\"\\(city) lessons done: \\(lessons)\")",
        output: "Kabul lessons done: 4",
        exercise: {
          en: "Declare let language = \"Swift\" and print a sentence using interpolation.",
          ps: "let language = \"Swift\" اعلان کړئ او په دننه کولو سره جمله چاپ کړئ.",
        },
        answer: {
          en: "print(\"I am learning \\(language)\")",
          ps: "print(\"I am learning \\(language)\")",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: "Arithmetic uses + - * / and % for remainder. Comparisons ==, !=, <, > return Bool values. Logical operators are && (and), || (or), and ! (not).\n\nThe range operators are special: 1...5 includes 5, while 1..<5 stops at 4. The nil-coalescing operator ?? supplies a fallback for optionals, which you will meet soon.",
          ps: "حساب + - * / او د پاتې لپاره % کاروي. پرتلې ==، !=، <، > Bool ارزښتونه بېرته ورکوي. منطقي عمل کوونکي && (او)، || (یا) او ! (نه) دي.\n\nد رینج عمل کوونکي ځانګړي دي: 1...5 5 شاملوي، خو 1..<5 په 4 درېږي. nil-coalescing عمل کوونکی ?? د optional لپاره بدیل چمتو کوي، چې ژر به ورسره مخ شئ.",
        },
        code: "print(17 % 5)\nprint(7 / 2)\nprint(7.0 / 2)\nlet age = 20\nprint(age >= 18 && age < 65)",
        output: "2\n3\n3.5\ntrue",
        exercise: {
          en: "Which range prints 1, 2, 3 but not 4?",
          ps: "کوم رینج 1، 2، 3 چاپوي خو 4 نه؟",
        },
        answer: {
          en: "1..<4 — the half-open range excludes the upper bound.",
          ps: "1..<4 — نیم پرانستی رینج پورتنۍ پوله نه شاملوي.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "متنونه" },
        body: {
          en: "Strings are values: assigning or passing one copies it, so changes never surprise another part of the program. Multiline text uses triple quotes, and methods like uppercased(), lowercased(), and contains() cover everyday work.\n\nCharacters are not simple bytes — emoji and accented letters count correctly with count. For splitting text, split(separator:) returns pieces you can loop over.",
          ps: "متنونه ارزښتونه دي: ټاکل یا ورکول یې کاپي کوي، نو بدلونونه هېڅکله د پروګرام بله برخه نه حیرانوي. څو کرښې متن درې ګوني نقلونه کاروي او میتودونه لکه uppercased()، lowercased() او contains() ورځنی کار پوښي.\n\nکرکټرونه ساده بایټونه نه دي — ایموجي او نښه لرونکي توري په count سره سم شمېرل کېږي. د متن وېشلو لپاره، split(separator:) ټوټې بېرته ورکوي چې پرې لوپ کولی شئ.",
        },
        code: "let greeting = \"Hello Swift\"\nprint(greeting.uppercased())\nprint(\"Letters: \\(greeting.count)\")\nprint(greeting.contains(\"Swift\"))\nprint(greeting.split(separator: \" \"))",
        output: "HELLO SWIFT\nLetters: 11\ntrue\n[\"Hello\", \"Swift\"]",
        exercise: {
          en: "Print the lowercase form of \"KABUL\" and check it contains \"bul\" after lowering.",
          ps: "د \"KABUL\" کوچنۍ بڼه چاپ کړئ او وګورئ چې له کوچني کولو وروسته \"bul\" لري.",
        },
        answer: {
          en: "\"KABUL\".lowercased() is \"kabul\", and .contains(\"bul\") is true.",
          ps: "\"KABUL\".lowercased() \"kabul\" دی او .contains(\"bul\") true دی.",
        },
      },
      {
        slug: "switch",
        title: { en: "Switch Statements", ps: "Switch جملې" },
        body: {
          en: "Swift switch matches a value against cases and must be exhaustive — every possibility needs a case or a default. Cases do not fall through, so no break is needed; use fallthrough only on purpose.\n\nSwitch matches ranges, tuples, and conditions with where. Because it is exhaustive, adding a new enum case later makes the compiler point at every switch you must update.",
          ps: "د Swift switch ارزښت له قضیو سره سمون کوي او باید بشپړ وي — هر امکان قضیې یا default ته اړتیا لري. قضیې نه رالوېږي، نو break ته اړتیا نشته؛ fallthrough یوازې په قصد وکاروئ.\n\nSwitch رینجونه، tupleونه او په where سره شرطونه سمون کوي. ځکه بشپړ دی، وروسته نوی enum قضیه ورزیاتول کمپایلر اړ کوي چې هر switch ته اشاره وکړي چې باید تازه یې کړئ.",
        },
        code: "let score = 84\nswitch score {\ncase 90...100: print(\"Excellent\")\ncase 70..<90: print(\"Good\")\ncase 50..<70: print(\"Pass\")\ndefault: print(\"Try again\")\n}",
        output: "Good",
        exercise: {
          en: "Write a switch mapping day 6 or 7 to \"Weekend\".",
          ps: "switch ولیکئ چې 6 یا 7 ورځ په \"Weekend\" بدله کړي.",
        },
        answer: {
          en: "case 6, 7: print(\"Weekend\") with a default for weekdays.",
          ps: "case 6, 7: print(\"Weekend\") له default سره د اونۍ ورځو لپاره.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: "An array is an ordered list of one type: [Int], [String], and so on. append() adds to the end, count gives the size, and indices start at 0. Arrays are values, so copying one gives an independent list.\n\nHandy methods include first, last, contains(), sorted(), and map/filter for transformations. Accessing an index that does not exist crashes, so check indices or use first/last optionals.",
          ps: "Array د یوه ډول ترتیب شوی list دی: [Int]، [String] او داسې نور. append() پای ته ورزیاتوي، count اندازه ورکوي او شاخصونه له 0 پیلېږي. Arrayګانې ارزښتونه دي، نو کاپي کول یې خپلواک list ورکوي.\n\nګټور میتودونه first، last، contains()، sorted() او د بدلونونو لپاره map/filter دي. هغه شاخص ته لاسرسی چې شته نه وي، غورځېږي، نو شاخصونه وګورئ یا first/last optional وکاروئ.",
        },
        code: "var marks = [90, 85, 78]\nmarks.append(95)\nprint(marks)\nprint(\"Count: \\(marks.count)\")\nprint(\"Best: \\(marks.max() ?? 0)\")",
        output: "[90, 85, 78, 95]\nCount: 4\nBest: 95",
        exercise: {
          en: "Sort [3, 1, 2] and print the first element safely.",
          ps: "[3, 1, 2] ترتیب کړئ او لومړی توکی په خوندي ډول چاپ کړئ.",
        },
        answer: {
          en: "print([3, 1, 2].sorted().first ?? 0) prints 1.",
          ps: "print([3, 1, 2].sorted().first ?? 0) 1 چاپوي.",
        },
      },
      {
        slug: "dictionaries",
        title: { en: "Dictionaries", ps: "Dictionaryګانې" },
        body: {
          en: "A dictionary maps keys to values, like [\"Java\": 90, \"Swift\": 95]. Looking up a key returns an optional, because the key might not exist — handle it with ?? or if let.\n\nDictionaries are unordered; if you need sorted output, sort the keys first. Updating is assignment: scores[\"Swift\"] = 97 adds or replaces in one step.",
          ps: "Dictionary کیلي ګانې په ارزښتونو بدلوي، لکه [\"Java\": 90, \"Swift\": 95]. د کیلي لټول optional بېرته ورکوي، ځکه کیلي کېدای شي شته نه وي — په ?? یا if let یې سمبال کړئ.\n\nDictionaryګانې بې ترتیبه دي؛ که ترتیب شوي پایلې ته اړتیا لرئ، لومړی کیلي ګانې ترتیب کړئ. تازه کول ټاکل دي: scores[\"Swift\"] = 97 په یوه ګام کې ورزیاتوي یا بدلوي.",
        },
        code: "var scores = [\"Java\": 90, \"Swift\": 95]\nscores[\"Kotlin\"] = 88\nprint(scores[\"Swift\"] ?? 0)\nprint(scores[\"Python\"] ?? -1)\nprint(scores.count)",
        output: "95\n-1\n3",
        exercise: {
          en: "Print all keys of scores in sorted order.",
          ps: "د scores ټولې کیلي ګانې په ترتیب شوي ترتیب چاپ کړئ.",
        },
        answer: {
          en: "print(scores.keys.sorted())",
          ps: "print(scores.keys.sorted())",
        },
      },
      {
        slug: "sets",
        title: { en: "Sets", ps: "Setونه" },
        body: {
          en: "A set stores unique values with fast membership checks. Inserting a duplicate does nothing, which makes sets perfect for tags, visited pages, or selected filters.\n\nSet algebra reads like maths: union combines, intersection keeps common items, and subtracting removes. Order is not guaranteed, so sort when displaying.",
          ps: "Set ځانګړي ارزښتونه له چټکو غړیتوب کتنو سره ساتي. تکراري دننه کول هېڅ نه کوي، چې set د ټګونو، لیدل شویو پاڼو یا ټاکل شویو فلټرونو لپاره مناسب کوي.\n\nد set الجبرا د حساب په څېر لوستل کېږي: union یوځای کوي، intersection ګډ توکي ساتي او subtracting لرې کوي. ترتیب تضمین نه دی، نو د ښودلو پر مهال یې ترتیب کړئ.",
        },
        code: "var tags: Set<String> = [\"swift\", \"ios\", \"swift\"]\ntags.insert(\"xcode\")\nprint(tags.count)\nprint(tags.contains(\"ios\"))\nprint(tags.sorted())",
        output: "3\ntrue\n[\"ios\", \"swift\", \"xcode\"]",
        exercise: {
          en: "What is the intersection of [1,2,3] and [2,3,4] as sets?",
          ps: "د [1,2,3] او [2,3,4] د setونو تقاطع څه ده؟",
        },
        answer: {
          en: "Set([1,2,3]).intersection([2,3,4]) gives {2, 3}.",
          ps: "Set([1,2,3]).intersection([2,3,4]) {2, 3} ورکوي.",
        },
      },
      {
        slug: "closures",
        title: { en: "Closures", ps: "Closureونه" },
        body: {
          en: "A closure is a self-contained block of code you can pass around, like { (x: Int) -> Int in x * 2 }. Collections use closures constantly: map transforms, filter selects, sorted(by:) orders.\n\nTrailing closure syntax moves a final closure outside the parentheses, and shorthand $0, $1 name the arguments. Short closures read beautifully; long ones deserve a named function.",
          ps: "Closure د کوډ ځان بسیا بلاک دی چې شاوخوا یې ورکولی شئ، لکه { (x: Int) -> Int in x * 2 }. ټولګې closure په دوامداره توګه کاروي: map بدلوي، filter ټاکي، sorted(by:) ترتیبوي.\n\nTrailing closure نحو وروستی closure له قوسونو بهر لېږي او لنډ $0، $1 دلیلونه نوموي. لنډ closure ښکلي لوستل کېږي؛ اوږده یې نومول شوي فنکشن مستحق دي.",
        },
        code: "let numbers = [1, 2, 3, 4, 5, 6]\nlet evens = numbers.filter { $0 % 2 == 0 }\nlet doubled = evens.map { $0 * 2 }\nprint(evens)\nprint(doubled)",
        output: "[2, 4, 6]\n[4, 8, 12]",
        exercise: {
          en: "Use reduce to sum [10, 20, 30].",
          ps: "reduce وکاروئ چې [10, 20, 30] جمع کړي.",
        },
        answer: {
          en: "[10, 20, 30].reduce(0, +) gives 60.",
          ps: "[10, 20, 30].reduce(0, +) 60 ورکوي.",
        },
      },
      {
        slug: "classes",
        title: { en: "Classes", ps: "کلاسونه" },
        body: {
          en: "Classes are reference types: assigning an object shares the same instance, so changes through one variable appear through the other. Classes support inheritance and deinitializers, and identity can be checked with ===.\n\nUse a class when identity or shared mutable state matters — a network session, for example. For plain data, Swift style prefers structs.",
          ps: "کلاسونه reference ډولونه دي: object ټاکل هماغه بېلګه شریکوي، نو د یوه متغیر بدلونونه په بل کې ښکاري. کلاسونه میراث او deinitializer ملاتړ کوي او پېژندنه په === کتل کېدلی شي.\n\nکلاس هغه وخت وکاروئ چې پېژندنه یا ګډ بدلېدونکی حالت مهم وي — د شبکې session، د بېلګې په توګه. د ساده معلوماتو لپاره، د Swift بڼه struct غوره ګڼي.",
        },
        code: "class Counter {\n    var value = 0\n    func increment() { value += 1 }\n}\nlet a = Counter()\nlet b = a\na.increment()\nprint(b.value)\nprint(a === b)",
        output: "1\ntrue",
        exercise: {
          en: "Why does b.value print 1 even though only a incremented?",
          ps: "ولې b.value 1 چاپوي که څه هم یوازې a زیات شو؟",
        },
        answer: {
          en: "a and b reference the same Counter instance.",
          ps: "a او b هماغه Counter بېلګې ته اشاره کوي.",
        },
      },
      {
        slug: "structs",
        title: { en: "Structs", ps: "Structونه" },
        body: {
          en: "Structs are value types: copying creates an independent instance. They get a memberwise initializer for free, can have methods and computed properties, and are the default choice for models in Swift and SwiftUI.\n\nMark methods that change properties as mutating. Because copies are independent, structs make state changes predictable and thread-safe by default.",
          ps: "Structونه value ډولونه دي: کاپي کول خپلواکه بېلګه جوړوي. دوی memberwise initializer وړیا اخلي، میتودونه او حساب شوې ځانګړتیاوې لرلی شي او په Swift او SwiftUI کې د ماډلونو ډیفالټ انتخاب دي.\n\nهغه میتودونه چې ځانګړتیاوې بدلوي mutating وټاکئ. ځکه کاپي ګانې خپلواکې دي، structونه د حالت بدلونونه وړاندوینه کېدونکي او په ډیفالټ thread خوندي کوي.",
        },
        code: "struct Student {\n    var name: String\n    var score: Int\n    mutating func addBonus(_ points: Int) { score += points }\n}\nvar s1 = Student(name: \"Ahmad\", score: 90)\nvar s2 = s1\ns2.addBonus(5)\nprint(s1.score, s2.score)",
        output: "90 95",
        exercise: {
          en: "Why did s1.score stay 90?",
          ps: "ولې s1.score 90 پاتې شو؟",
        },
        answer: {
          en: "s2 is an independent copy; mutating it does not touch s1.",
          ps: "s2 خپلواکه کاپي ده؛ بدلول یې s1 ته لاس نه وهي.",
        },
      },
      {
        slug: "enums",
        title: { en: "Enums", ps: "Enumونه" },
        body: {
          en: "An enum groups related cases: enum Direction { case north, south, east, west }. Switch over an enum must handle every case, so the compiler guards you when cases are added later.\n\nEnums can carry raw values, like case ok = 200, and associated values, like case success(data: String). That second kind models state beautifully.",
          ps: "Enum اړوندې قضیې ډله کوي: enum Direction { case north, south, east, west }. په enum switch باید هره قضیه سمبال کړي، نو کمپایلر ستاسو ساتنه کوي کله چې قضیې وروسته ورزیاتېږي.\n\nEnumونه خام ارزښتونه لرلی شي، لکه case ok = 200، او اړوند ارزښتونه، لکه case success(data: String). دویم ډول حالت په ښکلي ډول ماډل کوي.",
        },
        code: "enum Status {\n    case loading\n    case success(message: String)\n    case failure(code: Int)\n}\nlet state = Status.success(message: \"Lessons loaded\")\nswitch state {\ncase .loading: print(\"Wait\")\ncase .success(let msg): print(msg)\ncase .failure(let code): print(\"Error \\(code)\")\n}",
        output: "Lessons loaded",
        exercise: {
          en: "Add a raw-value enum for HTTP codes 200 and 404.",
          ps: "د HTTP کوډونو 200 او 404 لپاره خام ارزښت enum ورزیات کړئ.",
        },
        answer: {
          en: "enum HTTP: Int { case ok = 200, notFound = 404 }",
          ps: "enum HTTP: Int { case ok = 200, notFound = 404 }",
        },
      },
      {
        slug: "optionals",
        title: { en: "Optionals", ps: "Optionalونه" },
        body: {
          en: "An optional, written String?, either holds a value or nil. Swift forces you to unwrap safely: if let for a block, guard let for early exit, ?? for a default, and ?. for chaining.\n\nForce unwrapping with ! crashes on nil, so reserve it for values you have proven exist. Optionals turn the classic null crash into a compile-time conversation.",
          ps: "Optional، چې String? لیکل کېږي، یا ارزښت لري یا nil. Swift تاسو اړ کوي چې په خوندي ډول یې پرانیزئ: د بلاک لپاره if let، د ژر وتلو لپاره guard let، د ډیفالټ لپاره ?? او د ځنځیر لپاره ?..\n\nپه ! سره په زور پرانستل په nil غورځېږي، نو هغه ارزښتونو ته یې وساتئ چې ثابت مو کړي شته. Optional کلاسیک null غورځېدل په کمپایل وخت خبرې بدلوي.",
        },
        code: "var nickname: String? = nil\nprint(nickname ?? \"No nickname\")\nnickname = \"Sara\"\nif let name = nickname {\n    print(\"Hello, \\(name)\")\n}\nprint(nickname?.count ?? 0)",
        output: "No nickname\nHello, Sara\n4",
        exercise: {
          en: "What is the difference between if let and guard let?",
          ps: "د if let او guard let ترمنځ توپیر څه دی؟",
        },
        answer: {
          en: "if let unwraps inside a block; guard let unwraps for the rest of the function or exits early.",
          ps: "if let دننه بلاک کې پرانيزي؛ guard let د فنکشن پاتې برخې لپاره پرانيزي یا ژر وځي.",
        },
      },
      {
        slug: "protocols",
        title: { en: "Protocols", ps: "Protocolونه" },
        body: {
          en: "A protocol lists requirements — properties and methods — that conforming types promise to provide. Structs, classes, and enums can all conform, and a type may adopt many protocols.\n\nProgramming against protocols instead of concrete classes keeps code flexible and testable. Protocol extensions add shared default behaviour to every conforming type at once.",
          ps: "Protocol اړتیاوې ښيي — ځانګړتیاوې او میتودونه — چې منونکي ډولونه یې چمتو کولو ژمنه کوي. Struct، کلاس او enum ټول منلی شي او ډول ډېر protocolونه اخیستلی شي.\n\nد کانکریټ کلاسونو پر ځای د protocolونو پر وړاندې پروګرام کول کوډ انعطاف منونکی او ازمېښت کېدونکی ساتي. د protocol غځول هر منونکي ډول ته په یوځل ګډ ډیفالټ چلند ورزیاتوي.",
        },
        code: "protocol Shape {\n    var area: Double { get }\n}\nstruct Square: Shape {\n    var side: Double\n    var area: Double { side * side }\n}\nlet shape: Shape = Square(side: 5)\nprint(shape.area)",
        output: "25.0",
        exercise: {
          en: "Conform a Circle struct to Shape (area = π r²).",
          ps: "Circle struct له Shape سره سم کړئ (area = π r²).",
        },
        answer: {
          en: "struct Circle: Shape { var r: Double; var area: Double { Double.pi * r * r } }",
          ps: "struct Circle: Shape { var r: Double; var area: Double { Double.pi * r * r } }",
        },
      },
      {
        slug: "extensions",
        title: { en: "Extensions", ps: "غځولونه" },
        body: {
          en: "Extensions add methods, computed properties, and protocol conformances to existing types — even ones you did not write, like String or Int. They keep related helpers next to the type they serve.\n\nYou cannot add stored properties in an extension. Organise extensions by purpose, and prefer them over subclassing when you only need extra behaviour.",
          ps: "غځولونه موجودو ډولونو ته میتودونه، حساب شوې ځانګړتیاوې او د protocol منل ورزیاتوي — حتی هغو ته چې تاسو نه دي لیکلي، لکه String یا Int. دوی اړوند مرستندویان هغه ډول ته نږدې ساتي چې خدمت یې کوي.\n\nتاسو په غځولو کې ساتل شوې ځانګړتیاوې نه شئ ورزیاتولی. غځولونه د موخې له مخې منظم کړئ او کله چې یوازې اضافي چلند ته اړتیا لرئ، له فرعي کلاس څخه یې غوره کړئ.",
        },
        code: "extension Int {\n    var squared: Int { self * self }\n    func repeated(_ text: String) -> String {\n        String(repeating: text, count: self)\n    }\n}\nprint(6.squared)\nprint(3.repeated(\"Go \"))",
        output: "36\nGo Go Go",
        exercise: {
          en: "Extend String with a computed property shout that uppercases and adds !.",
          ps: "String د shout حساب شوې ځانګړتیا سره وغځوئ چې لوی کوي او ! ورزیاتوي.",
        },
        answer: {
          en: "extension String { var shout: String { uppercased() + \"!\" } }",
          ps: "extension String { var shout: String { uppercased() + \"!\" } }",
        },
      },
      {
        slug: "error-handling",
        title: { en: "Error Handling", ps: "د تېروتنو سمبالول" },
        body: {
          en: "Swift errors are values of an enum conforming to Error. Functions that can fail are marked throws, callers write try, and do/catch handles each case. This makes failure paths visible in signatures.\n\nUse try? to turn failure into nil when details do not matter, and defer for cleanup that must run on every exit path.",
          ps: "د Swift تېروتنې د هغه enum ارزښتونه دي چې Error مني. هغه فنکشنونه چې ناکامېدلی شي throws ټاکل کېږي، زنګ وهونکي try لیکي او do/catch هره قضیه سمبالوي. دا د ناکامۍ لارې په لاسلیکونو کې ښکاره کوي.\n\ntry? وکاروئ چې ناکامي په nil بدله کړي کله چې تفصیل مهم نه وي، او defer د هغه پاکولو لپاره چې په هره وتلو لاره کې باید وچلېږي.",
        },
        code: "enum LoginError: Error { case emptyName }\nfunc login(name: String) throws -> String {\n    if name.isEmpty { throw LoginError.emptyName }\n    return \"Welcome, \\(name)\"\n}\ndo {\n    print(try login(name: \"\"))\n} catch {\n    print(\"Login failed: \\(error)\")\n}",
        output: "Login failed: emptyName",
        exercise: {
          en: "What does try? login(name: \"Sara\") return?",
          ps: "try? login(name: \"Sara\") څه بېرته ورکوي؟",
        },
        answer: {
          en: "An optional containing \"Welcome, Sara\"; on failure it would be nil.",
          ps: "هغه optional چې \"Welcome, Sara\" لري؛ په ناکامۍ کې به nil وي.",
        },
      },
      {
        slug: "swiftui-basics",
        title: { en: "SwiftUI Basics", ps: "د SwiftUI بنسټونه" },
        body: {
          en: "SwiftUI builds interfaces declaratively: a View describes what the screen looks like for the current state, and the framework updates it when state changes. @State owns simple local values; Button actions mutate them.\n\nCompose small views — Text, Image, VStack, HStack — into screens. Previews in Xcode show changes instantly, which makes experimenting fast and fun.",
          ps: "SwiftUI انټرفېسونه په اعلاني ډول جوړوي: View بیانوي چې سکرین د اوسني حالت لپاره څنګه ښکاري او چوکاټ یې تازه کوي کله چې حالت بدل شي. @State ساده ځایي ارزښتونه لري؛ د Button عملونه یې بدلوي.\n\nکوچني viewونه — Text، Image، VStack، HStack — په سکرینونو کې یوځای کړئ. په Xcode کې مخکتنې بدلونونه سمدستي ښيي، چې تجربه کول چټک او خوندور کوي.",
        },
        code: "import SwiftUI\nstruct ContentView: View {\n    @State private var count = 0\n    var body: some View {\n        VStack {\n            Text(\"Clicked \\(count) times\")\n            Button(\"Tap me\") { count += 1 }\n        }\n    }\n}",
        output: "Clicked 0 times\n[ Tap me ]",
        exercise: {
          en: "Add a second button that resets count to 0.",
          ps: "دویم تڼۍ ورزیاته کړئ چې count په 0 بیا ټاکي.",
        },
        answer: {
          en: "Button(\"Reset\") { count = 0 } inside the VStack.",
          ps: "د VStack دننه Button(\"Reset\") { count = 0 }.",
        },
      },
      {
        slug: "properties",
        title: { en: "Properties", ps: "ځانګړتیاوې" },
        body: {
          en: "Stored properties hold values; computed properties calculate on access with get (and optionally set). Property observers, willSet and didSet, react before and after a change — perfect for updating a label or validating input.\n\nLazy properties initialise on first use, saving work until needed. Static properties belong to the type itself, like a shared maximum score.",
          ps: "ساتل شوې ځانګړتیاوې ارزښتونه ساتي؛ حساب شوې ځانګړتیاوې په لاسرسي کې په get (او اختیاري set) حساب کوي. د ځانګړتیا څارونکي، willSet او didSet، له بدلون مخکې او وروسته غبرګون ښيي — د لیبل تازه کولو یا ننوت تایید لپاره مناسب.\n\nLazy ځانګړتیاوې په لومړي کارولو کې پیلېږي، کار تر اړتیا پورې ساتي. Static ځانګړتیاوې پخپله ډول پورې اړه لري، لکه ګډه اعظمي نمره.",
        },
        code: "struct Rectangle {\n    var width: Double\n    var height: Double\n    var area: Double { width * height }\n}\nvar box = Rectangle(width: 4, height: 5)\nprint(box.area)\nbox.width = 10\nprint(box.area)",
        output: "20.0\n50.0",
        exercise: {
          en: "Add a computed perimeter property to Rectangle.",
          ps: "Rectangle ته حساب شوې perimeter ځانګړتیا ورزیاته کړئ.",
        },
        answer: {
          en: "var perimeter: Double { 2 * (width + height) }",
          ps: "var perimeter: Double { 2 * (width + height) }",
        },
      },
      {
        slug: "tuples",
        title: { en: "Tuples", ps: "Tupleونه" },
        body: {
          en: "A tuple groups a few values without defining a type: (name: \"Sara\", score: 95). Functions can return tuples to deliver several results at once, and destructuring unpacks them into variables.\n\nTuples suit small, temporary groupings. When the group gains behaviour or travels far through the app, promote it to a struct.",
          ps: "Tuple څو ارزښتونه له ډول تعریفولو پرته ډله کوي: (name: \"Sara\", score: 95). فنکشنونه tuple بېرته ورکولی شي چې څو پایلې یوځای ورسوي او ویجاړول یې په متغیرونو کې خلاصوي.\n\nTupleونه کوچنیو، لنډمهالو ډلو لپاره مناسب دي. کله چې ډله چلند واخلي یا په اپ کې لرې سفر وکړي، په struct یې لوړ کړئ.",
        },
        code: "func minMax(_ values: [Int]) -> (min: Int, max: Int) {\n    (values.min() ?? 0, values.max() ?? 0)\n}\nlet result = minMax([4, 9, 2, 7])\nprint(\"Min \\(result.min), Max \\(result.max)\")",
        output: "Min 2, Max 9",
        exercise: {
          en: "Destructure (x: 3, y: 4) into two constants and print their sum.",
          ps: "(x: 3, y: 4) په دوو ثابتونو وویشئ او مجموعه یې چاپ کړئ.",
        },
        answer: {
          en: "let (x, y) = (x: 3, y: 4); print(x + y) prints 7.",
          ps: "let (x, y) = (x: 3, y: 4); print(x + y) 7 چاپوي.",
        },
      },
      {
        slug: "guard-statement",
        title: { en: "Guard Statements", ps: "Guard جملې" },
        body: {
          en: "guard checks a condition early and exits the scope if it fails — the else block must return, break, continue, or throw. The happy path then continues without nesting, and unwrapped optionals stay available.\n\nReading guard as \"make sure this is true, otherwise leave\" keeps functions flat and intentions obvious. It is the standard tool for validating inputs at the top of a function.",
          ps: "guard شرط ژر ګوري او که ناکام شي له scope څخه وځي — else بلاک باید return، break، continue یا throw وکړي. خوشحاله لاره بیا له ځای پر ځای کولو پرته دوام کوي او پرانستل شوي optional شته پاتې کېږي.\n\nguard د \"ډاډه شه چې دا ریښتیا دي، کنه ووځه\" په توګه لوستل فنکشنونه هوار او موخې روښانه ساتي. دا د فنکشن په سر کې د ننوتونو تایید لپاره معیاري وسیله ده.",
        },
        code: "func greet(name: String?) {\n    guard let name = name, !name.isEmpty else {\n        print(\"Hello, guest\")\n        return\n    }\n    print(\"Hello, \\(name)\")\n}\ngreet(name: nil)\ngreet(name: \"Omar\")",
        output: "Hello, guest\nHello, Omar",
        exercise: {
          en: "Rewrite an if-let pyramid as a guard in a divide function.",
          ps: "if-let هرم په divide فنکشن کې په guard بدل کړئ.",
        },
        answer: {
          en: "guard b != 0 else { return nil } then return a / b.",
          ps: "guard b != 0 else { return nil } بیا return a / b.",
        },
      },
      {
        slug: "access-control",
        title: { en: "Access Control", ps: "لاسرسي کنټرول" },
        body: {
          en: "Access levels hide implementation details: private limits to the enclosing scope, fileprivate to the file, internal (the default) to the module, and public/open across modules.\n\nStart private and widen only when needed. A small public surface is easier to use correctly and safer to refactor later.",
          ps: "د لاسرسي کچې د عملي کولو تفصیل پټوي: private شاوخوا scope پورې محدودوي، fileprivate فایل پورې، internal (ډیفالټ) ماډیول پورې او public/open په ماډیولونو کې.\n\nPrivate پیل کړئ او یوازې هغه وخت یې پراخ کړئ چې اړتیا وي. کوچنۍ عامه سطحه سم کارول اسانه او وروسته بدلول خوندي دي.",
        },
        code: "struct BankAccount {\n    private(set) var balance = 0\n    mutating func deposit(_ amount: Int) {\n        if amount > 0 { balance += amount }\n    }\n}\nvar account = BankAccount()\naccount.deposit(500)\nprint(account.balance)",
        output: "500",
        exercise: {
          en: "What does private(set) allow and forbid?",
          ps: "private(set) څه اجازه ورکوي او څه منع کوي؟",
        },
        answer: {
          en: "Anyone may read balance, but only code inside the type may set it.",
          ps: "هر څوک balance لوستلی شي، خو یوازې د ډول دننه کوډ یې ټاکلی شي.",
        },
      },
      {
        slug: "generics",
        title: { en: "Generics", ps: "Generics" },
        body: {
          en: "Generics write code once for many types with full type safety. A generic swap or a Stack<Element> works for Int, String, or your own models, and the compiler checks every call.\n\nConstraints like <T: Comparable> promise abilities the code relies on. Arrays, dictionaries, and optionals are all generic types you already use.",
          ps: "Generics کوډ یو ځل د ډېرو ډولونو لپاره له بشپړ ډول خوندیتوب سره لیکي. Generic swap یا Stack<Element> د Int، String یا ستاسو خپلو ماډلونو لپاره کار کوي او کمپایلر هر زنګ ګوري.\n\nمحدودیتونه لکه <T: Comparable> هغه وړتیاوې ژمنه کوي چې کوډ پرې تکیه کوي. Array، dictionary او optional ټول generic ډولونه دي چې تاسو یې لا کاروئ.",
        },
        code: "struct Stack<Element> {\n    private var items: [Element] = []\n    mutating func push(_ item: Element) { items.append(item) }\n    mutating func pop() -> Element? { items.popLast() }\n}\nvar stack = Stack<String>()\nstack.push(\"First\")\nstack.push(\"Second\")\nprint(stack.pop() ?? \"empty\")",
        output: "Second",
        exercise: {
          en: "Create a Stack<Int>, push 1 and 2, and pop twice.",
          ps: "Stack<Int> جوړ کړئ، 1 او 2 دننه کړئ او دوه ځله وباسئ.",
        },
        answer: {
          en: "push(1); push(2); pop() gives 2, then pop() gives 1.",
          ps: "push(1); push(2); pop() 2 ورکوي، بیا pop() 1 ورکوي.",
        },
      },
      {
        slug: "initialization",
        title: { en: "Initialization", ps: "پیل کول" },
        body: {
          en: "Initializers prepare a new instance so every stored property has a value before use. Structs get a memberwise initializer automatically; writing your own lets you validate or derive values.\n\nClasses add rules: a subclass initializer must initialise its own properties, then call super.init. Convenience initializers delegate to a designated one and offer shortcuts.",
          ps: "Initializerونه نوې بېلګه چمتو کوي څو هره ساتل شوې ځانګړتیا له کارولو مخکې ارزښت ولري. Structونه memberwise initializer پخپله اخلي؛ خپل لیکل تاسو ته اجازه درکوي چې تایید یا ارزښتونه ترلاسه کړئ.\n\nکلاسونه قواعد ورزیاتوي: د فرعي کلاس initializer باید خپلې ځانګړتیاوې پیل کړي، بیا super.init وغواړي. Convenience initializerونه ټاکل شوي ته سپاري او لنډې لارې وړاندې کوي.",
        },
        code: "struct Temperature {\n    var celsius: Double\n    init(fahrenheit: Double) {\n        celsius = (fahrenheit - 32) * 5 / 9\n    }\n}\nlet temp = Temperature(fahrenheit: 212)\nprint(temp.celsius)",
        output: "100.0",
        exercise: {
          en: "Add an initializer to a User struct that trims the name.",
          ps: "User struct ته initializer ورزیات کړئ چې نوم لنډ کړي.",
        },
        answer: {
          en: "init(name: String) { self.name = name.trimmingCharacters(in: .whitespaces) }",
          ps: "init(name: String) { self.name = name.trimmingCharacters(in: .whitespaces) }",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث" },
        body: {
          en: "A class can inherit properties and methods from a superclass, overriding behaviour with override. Mark a class or member final to forbid further overriding when the design is complete.\n\nSwift favours protocol-oriented design, but inheritance still fits UIKit and true \"is a\" families. Always call super when the parent setup must run.",
          ps: "کلاس له superclass څخه ځانګړتیاوې او میتودونه په میراث اخیستلی شي، چلند په override بدلوي. کلاس یا غړی final وټاکئ چې نور override منع کړي کله چې ډیزاین بشپړ وي.\n\nSwift د protocol پر بنسټ ډیزاین غوره ګڼي، خو میراث لا هم UIKit او ریښتینو \"is a\" کورنیو لپاره مناسب دی. تل super وغواړئ کله چې د مور تنظیم باید وچلېږي.",
        },
        code: "class Person {\n    var name: String\n    init(name: String) { self.name = name }\n    func introduce() -> String { \"I am \\(name)\" }\n}\nclass Teacher: Person {\n    var subject = \"Swift\"\n    override func introduce() -> String {\n        \"I am \\(name), I teach \\(subject)\"\n    }\n}\nprint(Teacher(name: \"Laila\").introduce())",
        output: "I am Laila, I teach Swift",
        exercise: {
          en: "Create a Student subclass of Person with a grade property.",
          ps: "د Person فرعي کلاس Student جوړ کړئ چې grade ځانګړتیا ولري.",
        },
        answer: {
          en: "class Student: Person { var grade = 0 } — set name via super.init in its initializer if needed.",
          ps: "class Student: Person { var grade = 0 } — که اړتیا وي نوم په initializer کې د super.init له لارې وټاکئ.",
        },
      },
      {
        slug: "associated-values",
        title: { en: "Enums with Associated Values", ps: "Enum له اړوندو ارزښتونو سره" },
        body: {
          en: "Associated values let each enum case carry different data: a barcode case holds a string, a QR case holds another. Pattern matching extracts the payload in switch or if case.\n\nThis models real states precisely — a download is either waiting, progressing with a percentage, or finished with a file URL. Impossible combinations simply cannot be written.",
          ps: "اړوند ارزښتونه هر enum قضیې ته اجازه ورکوي چې توپیر لرونکي معلومات ولري: barcode قضیه متن لري، QR قضیه بل لري. بڼه سمون په switch یا if case کې بار راباسي.\n\nدا ریښتیني حالتونه په دقت ماډل کوي — ډاونلوډ یا انتظار کوي، په سلنه پرمختګ کوي، یا د فایل URL سره ختم شوی. ناشوني ترکیبونه په ساده ډول نه شي لیکل کېدلی.",
        },
        code: "enum Download {\n    case waiting\n    case progress(percent: Int)\n    case finished(file: String)\n}\nlet state = Download.progress(percent: 65)\nif case .progress(let percent) = state {\n    print(\"Downloaded \\(percent)%\")\n}",
        output: "Downloaded 65%",
        exercise: {
          en: "Switch over Download.finished and print the file name.",
          ps: "په Download.finished switch وکړئ او د فایل نوم چاپ کړئ.",
        },
        answer: {
          en: "case .finished(let file): print(file) in an exhaustive switch.",
          ps: "case .finished(let file): print(file) په بشپړ switch کې.",
        },
      },
      {
        slug: "project-task-app",
        title: { en: "Project: Task List App", ps: "پروژه: د دندو List اپ" },
        body: {
          en: "Build a task list model: a struct Task with title and isDone, an array of tasks, functions to add, complete, and filter tasks with closures, and a summary using computed properties.\n\nThen show it in SwiftUI with List and @State. Finishing this small app exercises structs, optionals, closures, and state — the core of everyday Swift.",
          ps: "د دندو list ماډل جوړ کړئ: struct Task له title او isDone سره، د دندو array، په closure سره د ورزیاتولو، ختمولو او فلټر کولو فنکشنونه او په حساب شوو ځانګړتیاوو لنډیز.\n\nبیا یې په SwiftUI کې په List او @State وښيئ. دا کوچنی اپ ختمول struct، optional، closure او حالت تمرین کوي — د ورځني Swift زړه.",
        },
        code: "struct Task {\n    var title: String\n    var isDone = false\n}\nvar tasks = [Task(title: \"Learn Swift\"), Task(title: \"Build app\", isDone: true)]\nlet remaining = tasks.filter { !$0.isDone }\nprint(\"Remaining: \\(remaining.count)\")\nprint(remaining.first?.title ?? \"All done\")",
        output: "Remaining: 1\nLearn Swift",
        exercise: {
          en: "Mark the first task done and print how many remain.",
          ps: "لومړۍ دنده ختمه وټاکئ او چاپ کړئ چې څو پاتې دي.",
        },
        answer: {
          en: "tasks[0].isDone = true; then filter again — remaining becomes 0.",
          ps: "tasks[0].isDone = true؛ بیا فلټر کړئ — پاتې 0 کېږي.",
        },
      },
    ],
  },
  {
    slug: "go",
    name: "Go",
    tagline: {
      en: "Simple, fast language built for servers and tools.",
      ps: "د سرورونو او وسیلو لپاره ساده او چټکه ژبه.",
    },
    color: "#00add8",
    category: "systems",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to Go", ps: "د Go پیژندنه" },
        body: {
          en: "Go, also called Golang, was created at Google to make large server programs easier to build and maintain. It compiles to a single fast binary, starts quickly, and includes a strong standard library for networking and web servers.\n\nEvery Go file begins with a package declaration, and a runnable program uses package main with a main() function. The fmt package handles printing. Go is famous for goroutines, lightweight threads that let one program handle many tasks at once.",
          ps: "Go، چې Golang هم بلل کېږي، په Google کې جوړ شو څو لوی سرور پروګرامونه اسانه جوړ او وساتل شي. دا په یوه چټک binary بدلېږي، ژر پیلېږي او د شبکې او ویب سرورونو لپاره پیاوړی معیاري کتابتون لري.\n\nهر Go فایل په package اعلان پیلېږي او چلېدونکی پروګرام package main له main() فنکشن سره کاروي. fmt پیکج چاپ سمبالوي. Go د goroutines لپاره مشهور دی، سپک تارونه چې یوه پروګرام ته اجازه ورکوي چې په یو وخت کې ډېر کارونه سمبال کړي.",
        },
        code: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Go!")
    fmt.Println("Fast, simple, and ready for servers.")
}`,
        output: `Hello, Go!
Fast, simple, and ready for servers.`,
        exercise: {
          en: "Which package and function print a line with a newline in Go?",
          ps: "په Go کې کوم پیکج او فنکشن کرښه له نوي کرښې سره چاپوي؟",
        },
        answer: {
          en: "The fmt package, using fmt.Println().",
          ps: "fmt پیکج، د fmt.Println() په کارولو سره.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables", ps: "متغیرونه" },
        body: {
          en: "Inside a function, the short declaration := creates a variable and lets Go infer its type from the value. The longer var form is useful when you want to declare now and assign later, or state the type explicitly.\n\n- name := \"Bilal\" — inferred string\n- var age int = 22 — explicit type\n- const pi = 3.14 — never changes\n\nGo is strict in a helpful way: declared variables must be used, which catches leftover code early. Names use camelCase, and exported names start with a capital letter.",
          ps: "په فنکشن کې دننه، لنډ اعلان := متغیر جوړوي او Go ته اجازه ورکوي چې ډول له ارزښت څخه اټکل کړي. اوږده var بڼه هغه وخت ګټوره ده چې اوس اعلان او وروسته ټاکل غواړئ، یا ډول په ښکاره ووایئ.\n\n- name := \"Bilal\" — اټکل شوی string\n- var age int = 22 — ښکاره ډول\n- const pi = 3.14 — هېڅکله نه بدلېږي\n\nGo په ګټور ډول سخت دی: اعلان شوي متغیرونه باید وکارېږي، چې پاتې کوډ ژر نیسي. نومونه camelCase کاروي او صادر شوي نومونه په لوی توري پیلېږي.",
        },
        code: `package main

import "fmt"

func main() {
    name := "Bilal"
    var lessons int = 9
    lessons = lessons + 1
    fmt.Println(name, "finished", lessons, "lessons")
}`,
        output: `Bilal finished 10 lessons`,
        exercise: {
          en: "Declare a const for the days in a week and print it.",
          ps: "په اونۍ کې د ورځو لپاره const اعلان کړئ او چاپ یې کړئ.",
        },
        answer: {
          en: "const daysInWeek = 7 followed by fmt.Println(daysInWeek).",
          ps: "const daysInWeek = 7 او ورپسې fmt.Println(daysInWeek).",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: "Go's everyday types include int for whole numbers, float64 for decimals, bool for true or false, string for text, and byte or rune for single characters. Every type has a zero value: 0 for numbers, false for bool, and an empty string for text.\n\nTypes do not convert automatically. To mix an int with a float64, convert explicitly, such as float64(count). This explicitness prevents silent precision loss and makes data flow easy to audit in large codebases.",
          ps: "د Go ورځني ډولونه دا دي: int د بشپړو شمېرو لپاره، float64 د لسیزو لپاره، bool د رښتیا یا دروغ لپاره، string د متن لپاره او byte یا rune د یوو تورو لپاره. هر ډول صفر ارزښت لري: د شمېرو لپاره 0، د bool لپاره false او د متن لپاره تش string.\n\nډولونه پخپله نه اړول کېږي. له float64 سره int ګډولو لپاره په ښکاره ډول یې واړوئ، لکه float64(count). دا ښکاره والی د دقت پټ زیان مخنیوی کوي او په لویو کوډونو کې د معلوماتو بهیر اسانه ګوري.",
        },
        code: `package main

import "fmt"

func main() {
    var students int = 40
    var average float64 = 87.5
    var open bool = true
    var course string = "Go Basics"
    fmt.Println(course, students, average, open)
    fmt.Println("Half:", float64(students)/2)
}`,
        output: `Go Basics 40 87.5 true
Half: 20`,
        exercise: {
          en: "What is the zero value of a bool and of a string in Go?",
          ps: "په Go کې د bool او string صفر ارزښت څه دی؟",
        },
        answer: {
          en: "false for bool, and an empty string \"\" for string.",
          ps: "د bool لپاره false او د string لپاره تش string \"\".",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه" },
        body: {
          en: "Go's if statement needs no parentheses around the condition, but the braces are always required. You can also run a short statement before the condition, which keeps a temporary value scoped to the decision.\n\nThe switch statement compares one value against many cases and does not fall through by default, so you do not need break. A switch without a value works like a clean chain of if-else checks. Keep conditions simple; extract a named bool when a test gets long.",
          ps: "د Go if بیانیه د شرط شاوخوا قوسونو ته اړتیا نلري، خو braces تل اړین دي. تاسو د شرط مخکې لنډه بیانیه هم چلولی شئ، چې لنډمهالی ارزښت یوازې پرېکړې پورې محدود ساتي.\n\nswitch بیانیه یو ارزښت له ډېرو حالتونو سره پرتله کوي او په ډیفالټ ډول بل حالت ته نه ځي، نو break ته اړتیا نلرئ. له ارزښت پرته switch د if-else پاکې لړۍ په څېر کار کوي. شرطونه ساده وساتئ؛ کله چې ازمېښت اوږد شي، نومول شوی bool ترې جوړ کړئ.",
        },
        code: `package main

import "fmt"

func main() {
    speed := 72
    switch {
    case speed > 90:
        fmt.Println("Too fast")
    case speed >= 50:
        fmt.Println("Normal speed")
    default:
        fmt.Println("Slow and steady")
    }
}`,
        output: `Normal speed`,
        exercise: {
          en: "Change speed to 95. Which message prints?",
          ps: "speed 95 ته بدل کړئ. کوم پیغام چاپېږي؟",
        },
        answer: {
          en: "\"Too fast\", because the first case speed > 90 is true.",
          ps: "\"Too fast\"، ځکه لومړی حالت speed > 90 رښتیا دی.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (تکرار)" },
        body: {
          en: "Go has only one loop keyword: for. It can count like a classic loop, act like a while loop with just a condition, or range over a slice, map, or string. One keyword for every loop keeps the language small and predictable.\n\nUse range when you need each item, and add the index when position matters. Use break to leave early and continue to skip to the next round. Always check that a condition-only loop changes something, or it will run forever.",
          ps: "Go یوازې یو لوپ کلیمه لري: for. دا د کلاسیک لوپ په څېر شمېرلی شي، یوازې په شرط سره د while لوپ په څېر عمل کولی شي، یا په slice، map یا string کې ګرځېدلی شي. د هر لوپ لپاره یوه کلیمه ژبه کوچنۍ او اټکل کېدونکې ساتي.\n\nکله چې هر توکي ته اړتیا لرئ range وکاروئ او کله چې ځای مهم وي index ورزیات کړئ. ژر وتلو لپاره break او بل پړاو ته تګ لپاره continue وکاروئ. تل وګورئ چې یوازې شرط لرونکی لوپ څه بدلوي، که نه تل به چلېږي.",
        },
        code: `package main

import "fmt"

func main() {
    cities := []string{"Kabul", "Kandahar", "Mazar"}
    for i, city := range cities {
        fmt.Println(i+1, city)
    }
    total := 0
    for n := 1; n <= 4; n++ {
        total += n
    }
    fmt.Println("Sum 1 to 4:", total)
}`,
        output: `1 Kabul
2 Kandahar
3 Mazar
Sum 1 to 4: 10`,
        exercise: {
          en: "Print the numbers 5 down to 1 with a counting for loop.",
          ps: "له 5 څخه تر 1 پورې شمېرې په شمېرونکي for لوپ چاپ کړئ.",
        },
        answer: {
          en: "for n := 5; n >= 1; n-- { fmt.Println(n) }",
          ps: "for n := 5; n >= 1; n-- { fmt.Println(n) }",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions", ps: "فنکشنونه" },
        body: {
          en: "A Go function lists parameter types after the names and return types after the parameter list. Functions can return more than one value, which is how Go usually reports a result together with an error.\n\nNamed results and short bodies keep simple helpers tidy, but clarity beats cleverness. Give each function one job, check returned errors right away, and let small functions combine into bigger behavior. This style is why Go code from different teams looks surprisingly similar.",
          ps: "د Go فنکشن د پارامیټر ډولونه له نومونو وروسته او د بېرته ورکولو ډولونه د پارامیټر لېست وروسته لیکي. فنکشنونه له یوه څخه ډېر ارزښتونه بېرته ورکولی شي، چې Go معمولاً پایله له تېروتنې سره یوځای راپور کوي.\n\nنومول شوې پایلې او لنډ بدنونه ساده مرستندویان پاک ساتي، خو روښانه والی له هوښیارۍ څخه غوره دی. هر فنکشن ته یو کار ورکړئ، بېرته راغلې تېروتنې سمدستي وګورئ او کوچني فنکشنونه پرېږدئ چې لوی چلند جوړ کړي. همدا سټایل دی چې د بېلابېلو ټیمونو Go کوډ حیرانوونکی ورته ښکاري.",
        },
        code: `package main

import "fmt"

func divide(a, b float64) (float64, string) {
    if b == 0 {
        return 0, "cannot divide by zero"
    }
    return a / b, "ok"
}

func main() {
    result, message := divide(20, 4)
    fmt.Println(result, message)
}`,
        output: `5 ok`,
        exercise: {
          en: "What does divide(10, 0) return?",
          ps: "divide(10, 0) څه بېرته ورکوي؟",
        },
        answer: {
          en: "0 and the message \"cannot divide by zero\".",
          ps: "0 او پیغام \"cannot divide by zero\".",
        },
      },
      {
        slug: "syntax",
        title: { en: "Go Syntax", ps: "د Go نحو" },
        body: {
          en: "Every Go program is a package; executable programs use package main with a main() function. Import packages with import, and print with fmt.Println. Braces and formatting are standardised by gofmt, so all Go code looks familiar.\n\nSemicolons are inserted automatically — do not add them yourself. Unused imports and variables are compile errors, which keeps code clean.",
          ps: "هر Go پروګرام package دی؛ چلېدونکي پروګرامونه package main له main() فنکشن سره کاروي. پیکجونه په import راوړئ او په fmt.Println چاپ کړئ. قوسونه او بڼه gofmt معیاري کوي، نو ټول Go کوډ آشنا ښکاري.\n\nسیمیکولن پخپله دننه کېږي — پخپله یې مه ورزیاتوئ. نه کارول شوي import او متغیرونه کمپایل تېروتنې دي، چې کوډ پاک ساتي.",
        },
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    city := \"Kabul\"\n    fmt.Println(\"Hello from\", city)\n}",
        output: "Hello from Kabul",
        exercise: {
          en: "Print your name and the year using fmt.Println with two values.",
          ps: "خپل نوم او کال په fmt.Println له دوو ارزښتونو سره چاپ کړئ.",
        },
        answer: {
          en: "fmt.Println(\"Sara\", 2026) prints them separated by a space.",
          ps: "fmt.Println(\"Sara\", 2026) یې په فاصله جلا چاپوي.",
        },
      },
      {
        slug: "constants",
        title: { en: "Constants", ps: "ثابتونه" },
        body: {
          en: "Constants use const and never change after compilation. They suit fixed values like Pi, maximum retries, or a version string. The iota identifier auto-numbers a block of related constants, ideal for enums.\n\nUntyped constants adapt to context: const x = 5 can serve as int or float64 where needed. Typed constants, const x int = 5, are stricter.",
          ps: "ثابتونه const کاروي او له کمپایل وروسته هېڅکله نه بدلېږي. دوی ثابت ارزښتونو لکه Pi، اعظمي بیا هڅو یا نسخې متن لپاره مناسب دي. iota پېژندونکی د اړوندو ثابتونو بلاک پخپله شمېري، د enum لپاره مناسب.\n\nبې ډوله ثابتونه شرایطو سره سمون کوي: const x = 5 چېرې چې اړتیا وي int یا float64 کېدلی شي. ډول لرونکي ثابتونه، const x int = 5، سخت دي.",
        },
        code: "package main\nimport \"fmt\"\n\nconst (\n    Monday = iota\n    Tuesday\n    Wednesday\n)\n\nfunc main() {\n    const appName = \"ATAL\"\n    fmt.Println(appName, Monday, Tuesday, Wednesday)\n}",
        output: "ATAL 0 1 2",
        exercise: {
          en: "Define const maxScore = 100 and print it.",
          ps: "const maxScore = 100 تعریف کړئ او چاپ یې کړئ.",
        },
        answer: {
          en: "const maxScore = 100 inside or outside main, then fmt.Println(maxScore).",
          ps: "const maxScore = 100 د main دننه یا بهر، بیا fmt.Println(maxScore).",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: "Go operators cover arithmetic (+ - * / %), comparison (== != < >), and logic (&& || !). Integer division truncates: 7 / 2 is 3. There is no ++ as an expression; i++ is a statement.\n\nGo has no ternary operator — use a plain if. Bitwise operators (& | ^ << >>) exist for low-level work but appear rarely in everyday code.",
          ps: "د Go عمل کوونکي حساب (+ - * / ٪)، پرتله (== != < >) او منطق (&& || !) پوښي. د بشپړو شمېرو وېش لنډوي: 7 / 2 3 دی. ++ د څرګندونې په توګه نشته؛ i++ جمله ده.\n\nGo ternary عمل کوونکی نه لري — ساده if وکاروئ. Bitwise عمل کوونکي (& | ^ << >>) د ټیټې کچې کار لپاره شته خو په ورځني کوډ کې لږ ښکاري.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(7 / 2, 7 % 2)\n    fmt.Println(7.0 / 2)\n    age := 20\n    fmt.Println(age >= 18 && age < 65)\n}",
        output: "3 1\n3.5\ntrue",
        exercise: {
          en: "What does 29 % 4 give, and how do you write \"not true\"?",
          ps: "29 % 4 څه ورکوي او \"not true\" څنګه لیکئ؟",
        },
        answer: {
          en: "29 % 4 is 1, and !true is false.",
          ps: "29 % 4 1 دی او !true false دی.",
        },
      },
      {
        slug: "switch",
        title: { en: "Switch Statements", ps: "Switch جملې" },
        body: {
          en: "Go switch compares a value against cases and breaks automatically — no fallthrough unless you ask for it. Cases may list several values, and a switch without a value acts like a tidy if-else chain on conditions.\n\nSwitch also matches types with type switches, useful with interfaces. A default case handles everything else.",
          ps: "د Go switch ارزښت له قضیو سره پرتله کوي او پخپله ماتېږي — fallthrough نشته تر څو یې ونه غواړئ. قضیې څو ارزښتونه ښودلی شي او بې ارزښته switch د شرطونو په منظم if-else ځنځیر په څېر عمل کوي.\n\nSwitch ډولونه هم په type switch سمون کوي، له interface سره ګټور. Default قضیه نور هر څه سمبالوي.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    score := 84\n    switch {\n    case score >= 90:\n        fmt.Println(\"Excellent\")\n    case score >= 70:\n        fmt.Println(\"Good\")\n    default:\n        fmt.Println(\"Keep practising\")\n    }\n}",
        output: "Good",
        exercise: {
          en: "Write a switch on day where 6 and 7 print \"Weekend\".",
          ps: "په day switch ولیکئ چېرې چې 6 او 7 \"Weekend\" چاپ کړي.",
        },
        answer: {
          en: "case 6, 7: fmt.Println(\"Weekend\") with a default case.",
          ps: "case 6, 7: fmt.Println(\"Weekend\") له default قضیې سره.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: "An array has a fixed length that is part of its type: [3]int and [4]int are different types. Use [...]int{...} to let the compiler count. Arrays are values — assigning copies all elements.\n\nBecause length is fixed, everyday Go prefers slices. Arrays still appear for hashes, keys, and other fixed-size data.",
          ps: "Array ثابت اوږدوالی لري چې د ډول برخه یې ده: [3]int او [4]int توپیر لرونکي ډولونه دي. [...]int{...} وکاروئ څو کمپایلر وشمېري. Arrayګانې ارزښتونه دي — ټاکل ټول توکي کاپي کوي.\n\nځکه اوږدوالی ثابت دی، ورځنی Go slice غوره ګڼي. Arrayګانې لا د hash، کیلي او نورو ثابت اندازه معلوماتو لپاره ښکاري.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    marks := [3]int{90, 85, 78}\n    fmt.Println(marks[0], len(marks))\n    total := 0\n    for _, m := range marks { total += m }\n    fmt.Println(\"Total:\", total)\n}",
        output: "90 3\nTotal: 253",
        exercise: {
          en: "Create [2]string with two cities and print the second.",
          ps: "[2]string له دوو ښارونو سره جوړ کړئ او دویم چاپ کړئ.",
        },
        answer: {
          en: "cities := [2]string{\"Kabul\", \"Herat\"}; fmt.Println(cities[1])",
          ps: "cities := [2]string{\"Kabul\", \"Herat\"}; fmt.Println(cities[1])",
        },
      },
      {
        slug: "slices",
        title: { en: "Slices", ps: "Sliceونه" },
        body: {
          en: "A slice is a flexible view over an array: it has length and capacity, grows with append, and is what most Go code uses for lists. Slicing s[1:3] shares the underlying data, so edits can affect the original.\n\nappend may reallocate when capacity runs out, so always keep its return value: s = append(s, x). make([]int, 0, 10) pre-sizes capacity for performance.",
          ps: "Slice په array انعطاف منونکی لید دی: اوږدوالی او ظرفیت لري، په append لویېږي او ډېر Go کوډ یې د listونو لپاره کاروي. s[1:3] پرې کول لاندې معلومات شریکوي، نو بدلونونه اصلي اغېزمن کولی شي.\n\nappend کېدای شي بیا ځانګړی کړي کله چې ظرفیت ختم شي، نو تل یې بېرته ارزښت وساتئ: s = append(s, x). make([]int, 0, 10) د کارکردګۍ لپاره ظرفیت مخکې ټاکي.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    tasks := []string{\"Learn Go\", \"Build API\"}\n    tasks = append(tasks, \"Deploy\")\n    fmt.Println(tasks)\n    fmt.Println(tasks[1:])\n    fmt.Println(len(tasks), cap(tasks))\n}",
        output: "[Learn Go Build API Deploy]\n[Build API Deploy]\n3 4",
        exercise: {
          en: "Append 40 to []int{10, 20, 30} and print the sum with a loop.",
          ps: "40 په []int{10, 20, 30} ورزیات کړئ او مجموعه په لوپ چاپ کړئ.",
        },
        answer: {
          en: "nums = append(nums, 40); range over nums adding to a total — sum is 100.",
          ps: "nums = append(nums, 40)؛ په nums کې وګرځئ او ټول ته یې ورزیات کړئ — مجموعه 100 ده.",
        },
      },
      {
        slug: "maps",
        title: { en: "Maps", ps: "Mapونه" },
        body: {
          en: "A map stores key-value pairs: map[string]int. Reading a missing key returns the zero value, so use the two-value form v, ok := m[key] to tell \"absent\" from \"zero\".\n\nMaps are reference types and must be made with make or a literal before writing. Iteration order is deliberately random — sort keys when output order matters.",
          ps: "Map کیلي-ارزښت جوړې ساتي: map[string]int. د ورکې کیلي لوستل صفر ارزښت بېرته ورکوي، نو دوه ارزښته بڼه v, ok := m[key] وکاروئ چې \"نشته\" له \"صفر\" جلا کړئ.\n\nMapونه reference ډولونه دي او له لیکلو مخکې باید په make یا literal جوړ شي. د ګرځېدو ترتیب په قصد تصادفي دی — کله چې د پایلې ترتیب مهم وي کیلي ګانې ترتیب کړئ.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    scores := map[string]int{\"Java\": 90, \"Go\": 95}\n    scores[\"Rust\"] = 88\n    value, ok := scores[\"Python\"]\n    fmt.Println(scores[\"Go\"], value, ok)\n    delete(scores, \"Java\")\n    fmt.Println(len(scores))\n}",
        output: "95 0 false\n2",
        exercise: {
          en: "Count word frequencies in []string{\"go\", \"go\", \"api\"} with a map.",
          ps: "په []string{\"go\", \"go\", \"api\"} کې د کلمو تکرار په map وشمېرئ.",
        },
        answer: {
          en: "counts := map[string]int{}; for each word counts[word]++ — go:2, api:1.",
          ps: "counts := map[string]int{}؛ د هرې کلمې لپاره counts[word]++ — go:2, api:1.",
        },
      },
      {
        slug: "multiple-returns",
        title: { en: "Multiple Return Values", ps: "څو بېرته ارزښتونه" },
        body: {
          en: "Go functions return several values at once, most famously (result, error). Named return values document intent and can be returned with a bare return, though explicit returns are usually clearer.\n\nCallers must handle every returned value; use the blank identifier _ only when you truly do not need one — and never for errors you should check.",
          ps: "د Go فنکشنونه څو ارزښتونه یوځای بېرته ورکوي، تر ټولو مشهور (result, error). نومول شوي بېرته ارزښتونه موخه بیانوي او په تش return بېرته ورکول کېدلی شي، که څه هم ښکاره return معمولاً روښانه دي.\n\nزنګ وهونکي باید هر بېرته ارزښت سمبال کړي؛ تش پېژندونکی _ یوازې هغه وخت وکاروئ چې ریښتیا ورته اړتیا نه لرئ — او هېڅکله د هغو تېروتنو لپاره نه چې باید وګورئ.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, fmt.Errorf(\"cannot divide by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    result, err := divide(10, 4)\n    fmt.Println(result, err)\n}",
        output: "2.5 <nil>",
        exercise: {
          en: "Write minMax returning both the smallest and largest of two ints.",
          ps: "minMax ولیکئ چې د دوو int تر ټولو کوچنی او لوی دواړه بېرته ورکړي.",
        },
        answer: {
          en: "func minMax(a, b int) (int, int) { if a < b { return a, b }; return b, a }",
          ps: "func minMax(a, b int) (int, int) { if a < b { return a, b }; return b, a }",
        },
      },
      {
        slug: "structs",
        title: { en: "Structs", ps: "Structونه" },
        body: {
          en: "A struct groups named fields into one type. Field names starting with a capital letter are exported (visible to other packages); lowercase fields stay private to the package.\n\nStruct literals can name fields for clarity: Student{Name: \"Sara\", Score: 95}. Structs are values, so assignment copies them; pass a pointer when a function must modify the original.",
          ps: "Struct نومول شوي ډګرونه په یوه ډول کې ډله کوي. هغه ډګر نومونه چې په لوی توري پیلېږي صادر شوي دي (نورو پیکجونو ته ښکاري)؛ کوچني ډګرونه پیکج ته خصوصي پاتې کېږي.\n\nد struct literal ډګرونه د روښانتیا لپاره نومولی شي: Student{Name: \"Sara\", Score: 95}. Structونه ارزښتونه دي، نو ټاکل یې کاپي کوي؛ کله چې فنکشن باید اصلي بدل کړي pointer ورکړئ.",
        },
        code: "package main\nimport \"fmt\"\n\ntype Student struct {\n    Name  string\n    Score int\n}\n\nfunc main() {\n    s := Student{Name: \"Sara\", Score: 95}\n    fmt.Printf(\"%+v\\n\", s)\n    fmt.Println(s.Name, s.Score)\n}",
        output: "{Name:Sara Score:95}\nSara 95",
        exercise: {
          en: "Add an Age field to Student and print it.",
          ps: "Student ته Age ډګر ورزیات کړئ او چاپ یې کړئ.",
        },
        answer: {
          en: "Add Age int to the struct and Age: 20 in the literal.",
          ps: "Age int struct ته او Age: 20 literal ته ورزیات کړئ.",
        },
      },
      {
        slug: "methods",
        title: { en: "Methods", ps: "میتودونه" },
        body: {
          en: "A method is a function with a receiver: func (s Student) Report() string. Value receivers work on a copy; pointer receivers, func (s *Student), can modify the original.\n\nChoose pointer receivers when the method mutates or the struct is large, and be consistent within a type. Methods are how structs gain behaviour and satisfy interfaces.",
          ps: "میتود هغه فنکشن دی چې receiver لري: func (s Student) Report() string. Value receiver په کاپي کار کوي؛ pointer receiver، func (s *Student)، اصلي بدلولی شي.\n\nPointer receiver هغه وخت وټاکئ چې میتود بدلوي یا struct لوی وي، او په ډول کې ثابت اوسئ. میتودونه هغه لاره ده چې structونه چلند اخلي او interfaceونه پوره کوي.",
        },
        code: "package main\nimport \"fmt\"\n\ntype Student struct { Name string; Score int }\n\nfunc (s Student) Passed() bool { return s.Score >= 50 }\nfunc (s *Student) AddBonus(points int) { s.Score += points }\n\nfunc main() {\n    s := Student{Name: \"Omar\", Score: 47}\n    s.AddBonus(5)\n    fmt.Println(s.Score, s.Passed())\n}",
        output: "52 true",
        exercise: {
          en: "Why must AddBonus use a pointer receiver?",
          ps: "ولې AddBonus باید pointer receiver وکاروي؟",
        },
        answer: {
          en: "A value receiver would modify a copy, leaving the original score unchanged.",
          ps: "Value receiver به کاپي بدله کړي او اصلي نمره به نه بدلېږي.",
        },
      },
      {
        slug: "interfaces",
        title: { en: "Interfaces", ps: "Interfaceونه" },
        body: {
          en: "An interface lists method signatures; any type with those methods satisfies it automatically — no implements keyword. Small interfaces are idiomatic: io.Reader has one method, Read.\n\nThe empty interface, any, accepts every type but gives up compile-time safety, so use it sparingly. Accept interfaces, return concrete types is a guiding Go proverb.",
          ps: "Interface د میتود لاسلیکونه ښيي؛ هر ډول چې هغه میتودونه ولري پخپله یې پوره کوي — implements کلیمه نشته. کوچني interfaceونه دودیز دي: io.Reader یو میتود لري، Read.\n\nتش interface، any، هر ډول مني خو د کمپایل وخت خوندیتوب پرېږدي، نو په احتیاط یې وکاروئ. Interface ومنئ، کانکریټ ډولونه بېرته ورکړئ د Go لارښود متل دی.",
        },
        code: "package main\nimport \"fmt\"\n\ntype Shape interface { Area() float64 }\ntype Square struct { Side float64 }\nfunc (s Square) Area() float64 { return s.Side * s.Side }\n\nfunc main() {\n    var shape Shape = Square{Side: 5}\n    fmt.Println(shape.Area())\n}",
        output: "25",
        exercise: {
          en: "Add a Rectangle type satisfying Shape.",
          ps: "Rectangle ډول ورزیات کړئ چې Shape پوره کړي.",
        },
        answer: {
          en: "type Rectangle struct{ W, H float64 } with func (r Rectangle) Area() float64 { return r.W * r.H }",
          ps: "type Rectangle struct{ W, H float64 } له func (r Rectangle) Area() float64 { return r.W * r.H } سره",
        },
      },
      {
        slug: "pointers",
        title: { en: "Pointers", ps: "Pointerونه" },
        body: {
          en: "A pointer holds the memory address of a value. &x takes the address; *p reads or writes the value at that address. Pointers let functions modify their arguments and avoid copying large structs.\n\nGo has no pointer arithmetic, which removes a whole class of bugs. A nil pointer points nowhere — dereferencing it panics, so check before use when nil is possible.",
          ps: "Pointer د ارزښت د حافظې پته ساتي. &x پته اخلي؛ *p په هغه پته ارزښت لولي یا لیکي. Pointerونه فنکشنونو ته اجازه ورکوي چې دلیلونه بدل کړي او د لویو structونو کاپي مخنیوی وکړي.\n\nGo د pointer حساب نه لري، چې د تېروتنو ټول کلاس لرې کوي. Nil pointer هېڅ ځای ته اشاره نه کوي — پرانستل یې panic کوي، نو کله چې nil ممکن وي له کارولو مخکې وګورئ.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc double(n *int) { *n = *n * 2 }\n\nfunc main() {\n    value := 21\n    double(&value)\n    fmt.Println(value)\n}",
        output: "42",
        exercise: {
          en: "Write a swap(a, b *int) function using a temporary variable.",
          ps: "swap(a, b *int) فنکشن په لنډمهالي متغیر ولیکئ.",
        },
        answer: {
          en: "tmp := *a; *a = *b; *b = tmp",
          ps: "tmp := *a; *a = *b; *b = tmp",
        },
      },
      {
        slug: "goroutines",
        title: { en: "Goroutines", ps: "Goroutineونه" },
        body: {
          en: "A goroutine is a lightweight thread managed by Go. Start one with go f() and it runs concurrently while main continues. Thousands of goroutines are cheap compared with operating-system threads.\n\nWhen main returns, the program ends even if goroutines are still working. Coordinate completion with channels or sync.WaitGroup so work is not cut off.",
          ps: "Goroutine سپک thread دی چې Go یې سمبالوي. په go f() یې پیل کړئ او په هممهاله ډول چلېږي او main دوام کوي. زرګونه goroutine د عملیاتي سیسټم threadونو په پرتله ارزانه دي.\n\nکله چې main بېرته راشي، پروګرام ختمېږي که څه هم goroutine لا کار کوي. بشپړتیا په channel یا sync.WaitGroup همغږي کړئ څو کار پرې نه شي.",
        },
        code: "package main\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go func(n int) {\n            defer wg.Done()\n            fmt.Println(\"Worker\", n, \"done\")\n        }(i)\n    }\n    wg.Wait()\n    fmt.Println(\"All finished\")\n}",
        output: "Worker 2 done\nWorker 1 done\nWorker 3 done\nAll finished",
        exercise: {
          en: "Why might the worker lines print in a different order each run?",
          ps: "ولې د کارګر کرښې په هر چلولو کې په توپیر ترتیب چاپېدلی شي؟",
        },
        answer: {
          en: "Goroutines run concurrently; the scheduler decides the exact order.",
          ps: "Goroutine په هممهاله ډول چلېږي؛ مهالوېش کوونکی دقیق ترتیب ټاکي.",
        },
      },
      {
        slug: "channels",
        title: { en: "Channels", ps: "Channelونه" },
        body: {
          en: "Channels let goroutines communicate safely: ch := make(chan int), send with ch <- value, receive with value := <-ch. An unbuffered channel synchronises sender and receiver — both wait for each other.\n\nBuffered channels, make(chan int, 3), hold a few values before blocking. Close a channel when no more values will come, and range over it to receive until closed. Only the sender should close.",
          ps: "Channelونه goroutine ته اجازه ورکوي چې په خوندي ډول اړیکه ونیسي: ch := make(chan int)، په ch <- value ولېږئ، په value := <-ch واخلئ. بې buffer channel لېږونکی او اخیستونکی همغږي کوي — دواړه یو بل ته انتظار کوي.\n\nBuffer لرونکي channelونه، make(chan int, 3)، څو ارزښتونه له درېدو مخکې ساتي. Channel هغه وخت وتړئ چې نور ارزښتونه نه راځي او پرې range وکړئ چې تر تړلو پورې واخلئ. یوازې لېږونکی باید وتړي.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    ch := make(chan string)\n    go func() { ch <- \"Result ready\" }()\n    message := <-ch\n    fmt.Println(message)\n}",
        output: "Result ready",
        exercise: {
          en: "Use a buffered channel to send two numbers, then receive and add them.",
          ps: "Buffer لرونکی channel وکاروئ چې دوه شمېرې ولېږي، بیا یې واخلئ او جمع یې کړئ.",
        },
        answer: {
          en: "ch := make(chan int, 2); ch <- 10; ch <- 32; fmt.Println(<-ch + <-ch) prints 42.",
          ps: "ch := make(chan int, 2); ch <- 10; ch <- 32; fmt.Println(<-ch + <-ch) 42 چاپوي.",
        },
      },
      {
        slug: "errors",
        title: { en: "Error Handling", ps: "د تېروتنو سمبالول" },
        body: {
          en: "Go treats errors as values. Functions return an error as the last result; nil means success. Check err != nil immediately and handle or wrap it with fmt.Errorf(\"context: %w\", err) so callers keep the cause.\n\nerrors.Is and errors.As inspect wrapped errors. Panic is reserved for truly unrecoverable programmer mistakes, not everyday failures like a missing file.",
          ps: "Go تېروتنې د ارزښتونو په توګه ګڼي. فنکشنونه error د وروستۍ پایلې په توګه بېرته ورکوي؛ nil یعنې بریا. سمدستي err != nil وګورئ او سمبال یې کړئ یا یې په fmt.Errorf(\"context: %w\", err) ونغاړئ څو زنګ وهونکي لامل وساتي.\n\nerrors.Is او errors.As نغښتل شوې تېروتنې ګوري. Panic د ریښتینو نه رغېدونکو پروګرامر تېروتنو لپاره ساتل شوی، نه د ورځنیو ناکامیو لکه ورک فایل لپاره.",
        },
        code: "package main\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrEmpty = errors.New(\"name is empty\")\n\nfunc greet(name string) (string, error) {\n    if name == \"\" { return \"\", ErrEmpty }\n    return \"Hello, \" + name, nil\n}\n\nfunc main() {\n    _, err := greet(\"\")\n    fmt.Println(errors.Is(err, ErrEmpty))\n}",
        output: "true",
        exercise: {
          en: "Wrap ErrEmpty with context using %w and check it with errors.Is.",
          ps: "ErrEmpty په %w سره په شرایطو ونغاړئ او په errors.Is یې وګورئ.",
        },
        answer: {
          en: "err := fmt.Errorf(\"greet failed: %w\", ErrEmpty); errors.Is(err, ErrEmpty) is true.",
          ps: "err := fmt.Errorf(\"greet failed: %w\", ErrEmpty); errors.Is(err, ErrEmpty) true دی.",
        },
      },
      {
        slug: "packages",
        title: { en: "Packages and Modules", ps: "پیکجونه او ماډیولونه" },
        body: {
          en: "Code is organised into packages inside a module. go mod init example.com/app creates go.mod, which records dependencies and versions. Import paths match folder structure, and capitalised names are exported.\n\nKeep package names short and lowercase. Run go mod tidy after adding or removing imports so go.mod and go.sum stay accurate.",
          ps: "کوډ په ماډیول کې په پیکجونو منظمېږي. go mod init example.com/app go.mod جوړوي، چې تړاوونه او نسخې ثبتوي. د import لارې د فولډر جوړښت سره سمون لري او لوی نومونه صادر شوي دي.\n\nد پیکج نومونه لنډ او کوچني وساتئ. له import ورزیاتولو یا لرې کولو وروسته go mod tidy وچلوئ څو go.mod او go.sum سم پاتې شي.",
        },
        code: "// go.mod\nmodule example.com/app\n\ngo 1.22\n\n// main.go imports your own package:\n// import \"example.com/app/greeting\"",
        output: "module example.com/app",
        exercise: {
          en: "What command creates go.mod for a new project?",
          ps: "کوم کمانډ د نوې پروژې لپاره go.mod جوړوي؟",
        },
        answer: {
          en: "go mod init followed by the module path, for example go mod init example.com/app.",
          ps: "go mod init او ورپسې د ماډیول لاره، د بېلګې په توګه go mod init example.com/app.",
        },
      },
      {
        slug: "files",
        title: { en: "Reading and Writing Files", ps: "فایلونه لوستل او لیکل" },
        body: {
          en: "The os package handles files: os.WriteFile saves bytes, os.ReadFile loads them. Both return errors you must check. For large files, stream with bufio instead of loading everything into memory.\n\nPermissions like 0644 control who may read or write. Always close files you open — defer file.Close() right after opening is the idiomatic pattern.",
          ps: "os پیکج فایلونه سمبالوي: os.WriteFile بایټونه ساتي، os.ReadFile یې باروي. دواړه تېروتنې بېرته ورکوي چې باید وګورئ. د لویو فایلونو لپاره، د هر څه حافظې ته بارولو پر ځای په bufio stream وکړئ.\n\nاجازې لکه 0644 کنټرولوي چې څوک لوستلی یا لیکلی شي. هغه فایلونه چې پرانیزئ تل وتړئ — له پرانستلو سمدستي وروسته defer file.Close() دودیز بڼه ده.",
        },
        code: "package main\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    err := os.WriteFile(\"notes.txt\", []byte(\"Learning Go\"), 0644)\n    if err != nil { panic(err) }\n    data, err := os.ReadFile(\"notes.txt\")\n    if err != nil { panic(err) }\n    fmt.Println(string(data), len(data))\n}",
        output: "Learning Go 11",
        exercise: {
          en: "Append a line to notes.txt using os.OpenFile with os.O_APPEND.",
          ps: "په os.OpenFile له os.O_APPEND سره notes.txt ته کرښه ورزیاته کړئ.",
        },
        answer: {
          en: "Open with os.O_APPEND|os.O_WRONLY, defer Close, then WriteString with a newline.",
          ps: "په os.O_APPEND|os.O_WRONLY پرانیزئ، defer Close وکړئ، بیا WriteString له نوې کرښې سره.",
        },
      },
      {
        slug: "json",
        title: { en: "JSON in Go", ps: "په Go کې JSON" },
        body: {
          en: "encoding/json converts structs to JSON with Marshal and back with Unmarshal. Struct tags control field names: `json:\"name\"` produces lowercase keys, and `json:\"-\"` hides a field.\n\nOnly exported fields are encoded. For APIs, json.NewEncoder(w).Encode(value) streams JSON straight to the response.",
          ps: "encoding/json structونه په Marshal په JSON بدلوي او په Unmarshal بېرته. د struct ټګونه د ډګر نومونه کنټرولوي: `json:\"name\"` کوچنۍ کیلي ګانې تولیدوي او `json:\"-\"` ډګر پټوي.\n\nیوازې صادر شوي ډګرونه کوډ کېږي. د API لپاره، json.NewEncoder(w).Encode(value) JSON مستقیم ځواب ته لېږي.",
        },
        code: "package main\nimport (\n    \"encoding/json\"\n    \"fmt\"\n)\n\ntype Student struct {\n    Name  string `json:\"name\"`\n    Score int    `json:\"score\"`\n}\n\nfunc main() {\n    data, _ := json.Marshal(Student{Name: \"Sara\", Score: 95})\n    fmt.Println(string(data))\n    var s Student\n    json.Unmarshal(data, &s)\n    fmt.Println(s.Name, s.Score)\n}",
        output: "{\"name\":\"Sara\",\"score\":95}\nSara 95",
        exercise: {
          en: "Why does an unexported field never appear in JSON output?",
          ps: "ولې نه صادر شوی ډګر هېڅکله په JSON پایله کې نه ښکاري؟",
        },
        answer: {
          en: "encoding/json can only access exported (capitalised) fields.",
          ps: "encoding/json یوازې صادر شویو (لویو) ډګرونو ته لاسرسی لري.",
        },
      },
      {
        slug: "http-server",
        title: { en: "HTTP Server", ps: "HTTP سرور" },
        body: {
          en: "The net/http package builds web servers without frameworks. http.HandleFunc registers a handler for a path, and http.ListenAndServe starts listening. Handlers receive a ResponseWriter and the Request.\n\nSet headers before writing the body, use w.WriteHeader for status codes, and check r.Method for GET versus POST. Go 1.22 routing patterns like \"GET /students/{id}\" simplify APIs further.",
          ps: "net/http پیکج له چوکاټونو پرته ویب سرورونه جوړوي. http.HandleFunc د لارې لپاره handler ثبتوي او http.ListenAndServe اورېدل پیلوي. Handlerونه ResponseWriter او Request اخلي.\n\nHeaderونه له بدن لیکلو مخکې وټاکئ، د حالت کوډونو لپاره w.WriteHeader وکاروئ او د GET او POST لپاره r.Method وګورئ. د Go 1.22 routing بڼې لکه \"GET /students/{id}\" API نورې هم ساده کوي.",
        },
        code: "package main\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    http.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        fmt.Fprintln(w, \"Welcome to ATAL API\")\n    })\n    fmt.Println(\"Listening on :8080\")\n    http.ListenAndServe(\":8080\", nil)\n}",
        output: "Listening on :8080",
        exercise: {
          en: "Add a /health handler that writes \"ok\".",
          ps: "/health handler ورزیات کړئ چې \"ok\" ولیکي.",
        },
        answer: {
          en: "http.HandleFunc(\"/health\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintln(w, \"ok\") })",
          ps: "http.HandleFunc(\"/health\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintln(w, \"ok\") })",
        },
      },
      {
        slug: "defer",
        title: { en: "Defer", ps: "Defer" },
        body: {
          en: "defer schedules a call to run when the surrounding function returns — perfect for closing files, unlocking mutexes, and finishing cleanup in reverse order of setup.\n\nDeferred calls run last-in, first-out. Arguments are evaluated immediately, but the call itself waits. A deferred closure sees final variable values, which is useful for logging results.",
          ps: "defer زنګ مهالوېش کوي چې هغه وخت وچلېږي کله چې شاوخوا فنکشن بېرته راشي — د فایلونو تړلو، mutex خلاصولو او د تنظیم په برعکس ترتیب پاکولو ختمولو لپاره مناسب.\n\nځنډول شوي زنګونه وروستی دننه، لومړی بهر چلېږي. دلیلونه سمدستي ارزول کېږي، خو زنګ پخپله انتظار کوي. ځنډول شوی closure وروستي متغیر ارزښتونه ویني، چې د پایلو ثبتولو لپاره ګټور دی.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    defer fmt.Println(\"Cleanup\")\n    fmt.Println(\"Working\")\n    fmt.Println(\"Almost done\")\n}",
        output: "Working\nAlmost done\nCleanup",
        exercise: {
          en: "In what order do two deferred calls run?",
          ps: "دوه ځنډول شوي زنګونه په کوم ترتیب چلېږي؟",
        },
        answer: {
          en: "Last deferred runs first (LIFO).",
          ps: "وروستی ځنډول شوی لومړی چلېږي (LIFO).",
        },
      },
      {
        slug: "variadic-functions",
        title: { en: "Variadic Functions", ps: "Variadic فنکشنونه" },
        body: {
          en: "A variadic parameter, nums ...int, accepts any number of arguments and presents them as a slice inside the function. fmt.Println itself is variadic.\n\nPass an existing slice with nums... to spread it. Variadic parameters must come last in the parameter list.",
          ps: "Variadic پارامیټر، nums ...int، هر شمېر دلیلونه مني او د فنکشن دننه یې د slice په توګه وړاندې کوي. fmt.Println پخپله variadic دی.\n\nموجود slice په nums... ورکړئ چې خپور یې کړئ. Variadic پارامیټرونه باید د پارامیټرونو په list کې وروستي وي.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc sum(nums ...int) int {\n    total := 0\n    for _, n := range nums { total += n }\n    return total\n}\n\nfunc main() {\n    fmt.Println(sum(1, 2, 3))\n    values := []int{10, 20, 30}\n    fmt.Println(sum(values...))\n}",
        output: "6\n60",
        exercise: {
          en: "Write average(nums ...float64) returning the mean.",
          ps: "average(nums ...float64) ولیکئ چې اوسط بېرته ورکړي.",
        },
        answer: {
          en: "Sum the values, then divide by float64(len(nums)); guard against zero length.",
          ps: "ارزښتونه جمع کړئ، بیا په float64(len(nums)) ووېشئ؛ د صفر اوږدوالي ساتنه وکړئ.",
        },
      },
      {
        slug: "range",
        title: { en: "Range Loops", ps: "Range لوپونه" },
        body: {
          en: "range iterates slices, arrays, maps, strings, and channels. It yields an index and value for slices, key and value for maps, and rune positions for strings.\n\nUse _ to ignore what you do not need. The value is a copy — modifying it does not change the slice; use the index to write back.",
          ps: "range په slice، array، map، متن او channel کې ګرځي. د slice لپاره شاخص او ارزښت، د map لپاره کیلي او ارزښت او د متن لپاره rune ځایونه ورکوي.\n\n_ وکاروئ چې هغه څه له پامه وغورځوئ چې اړتیا ورته نه لرئ. ارزښت کاپي ده — بدلول یې slice نه بدلوي؛ د بېرته لیکلو لپاره شاخص وکاروئ.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc main() {\n    cities := []string{\"Kabul\", \"Herat\", \"Kandahar\"}\n    for i, city := range cities {\n        fmt.Println(i, city)\n    }\n}",
        output: "0 Kabul\n1 Herat\n2 Kandahar",
        exercise: {
          en: "Double every element of []int{1,2,3} in place using range with index.",
          ps: "د []int{1,2,3} هر توکی په ځای کې د شاخص لرونکي range په مرسته دوه چنده کړئ.",
        },
        answer: {
          en: "for i := range nums { nums[i] *= 2 }",
          ps: "for i := range nums { nums[i] *= 2 }",
        },
      },
      {
        slug: "type-assertions",
        title: { en: "Type Assertions and Switches", ps: "د ډول ادعاوې او Switch" },
        body: {
          en: "When a value is stored in an interface, a type assertion recovers the concrete type: s, ok := value.(string). The ok form never panics; the single-value form panics on mismatch.\n\nA type switch handles several possibilities cleanly. Reach for these at boundaries — JSON decoding, plugin systems — and prefer concrete types elsewhere.",
          ps: "کله چې ارزښت په interface کې ساتل شوی وي، د ډول ادعا کانکریټ ډول بېرته راوړي: s, ok := value.(string). ok بڼه هېڅکله panic نه کوي؛ یو ارزښته بڼه په نه سمون کې panic کوي.\n\nType switch څو امکانات په پاک ډول سمبالوي. دې ته په پولو کې ورشئ — JSON تجزیه، plugin سیسټمونه — او بل ځای کانکریټ ډولونه غوره کړئ.",
        },
        code: "package main\nimport \"fmt\"\n\nfunc describe(value any) {\n    switch v := value.(type) {\n    case string:\n        fmt.Println(\"Text:\", v)\n    case int:\n        fmt.Println(\"Number:\", v)\n    default:\n        fmt.Println(\"Something else\")\n    }\n}\n\nfunc main() {\n    describe(\"Go\")\n    describe(42)\n}",
        output: "Text: Go\nNumber: 42",
        exercise: {
          en: "What does value.(string) do if value holds an int?",
          ps: "څه کوي value.(string) که value int ولري؟",
        },
        answer: {
          en: "The single-value form panics; use s, ok := value.(string) to check safely.",
          ps: "یو ارزښته بڼه panic کوي؛ s, ok := value.(string) وکاروئ چې په خوندي ډول وګورئ.",
        },
      },
      {
        slug: "testing",
        title: { en: "Testing in Go", ps: "په Go کې ازمېښت" },
        body: {
          en: "Tests live in _test.go files beside the code. Functions named TestXxx receive *testing.T and report failures with t.Errorf. Run everything with go test ./...\n\nTable-driven tests list cases in a slice and loop — the idiomatic Go style. Benchmarks (BenchmarkXxx) and examples join tests in the same files.",
          ps: "ازمېښتونه د کوډ تر څنګ په _test.go فایلونو کې وي. هغه فنکشنونه چې TestXxx نومېږي *testing.T اخلي او ناکامۍ په t.Errorf راپور کوي. هر څه په go test ./... وچلوئ.\n\nجدول چلول شوي ازمېښتونه قضیې په slice کې ښيي او لوپ کوي — د Go دودیز بڼه. Benchmarkونه (BenchmarkXxx) او بېلګې په هماغو فایلونو کې له ازمېښتونو سره یوځای کېږي.",
        },
        code: "package main\n\nimport \"testing\"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    if got := Add(2, 3); got != 5 {\n        t.Errorf(\"Add(2,3) = %d, want 5\", got)\n    }\n}",
        output: "ok  example.com/app  0.002s",
        exercise: {
          en: "Write a table-driven test for Add with three cases.",
          ps: "د Add لپاره جدول چلول شوی ازمېښت له درېیو قضیو سره ولیکئ.",
        },
        answer: {
          en: "Define cases := []struct{a, b, want int}{...} and loop, calling t.Errorf on mismatch.",
          ps: "cases := []struct{a, b, want int}{...} تعریف کړئ او لوپ وکړئ، په نه سمون کې t.Errorf وغواړئ.",
        },
      },
      {
        slug: "mini-project",
        title: { en: "Project: Student API", ps: "پروژه: د زده کوونکو API" },
        body: {
          en: "Combine structs, JSON, maps or slices, and net/http into a student API: GET /students lists them, POST /students adds one from a JSON body, and errors return clear status codes.\n\nAdd a test for your handler with httptest, then run go vet and gofmt. You now own the core toolkit behind many production Go services.",
          ps: "Struct، JSON، map یا slice او net/http په زده کوونکو API کې یوځای کړئ: GET /students یې ښيي، POST /students له JSON بدن څخه یو ورزیاتوي او تېروتنې روښانه حالت کوډونه بېرته ورکوي.\n\nد handler لپاره په httptest ازمېښت ورزیات کړئ، بیا go vet او gofmt وچلوئ. تاسو اوس د ډېرو تولید Go خدمتونو تر شا اصلي وسایل لرئ.",
        },
        code: "package main\nimport (\n    \"encoding/json\"\n    \"net/http\"\n)\n\ntype Student struct {\n    Name string `json:\"name\"`\n}\n\nvar students = []Student{{Name: \"Sara\"}}\n\nfunc main() {\n    http.HandleFunc(\"GET /students\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"Content-Type\", \"application/json\")\n        json.NewEncoder(w).Encode(students)\n    })\n    http.ListenAndServe(\":8080\", nil)\n}",
        output: "[{\"name\":\"Sara\"}]",
        exercise: {
          en: "Add a POST /students handler decoding JSON into a Student.",
          ps: "POST /students handler ورزیات کړئ چې JSON په Student تجزیه کړي.",
        },
        answer: {
          en: "Decode with json.NewDecoder(r.Body).Decode(&s); on error reply 400, else append and reply 201.",
          ps: "په json.NewDecoder(r.Body).Decode(&s) تجزیه کړئ؛ په تېروتنه کې 400 ځواب ورکړئ، کنه ورزیات کړئ او 201 ځواب ورکړئ.",
        },
      },
    ],
  },
  {
    slug: "rust",
    name: "Rust",
    tagline: {
      en: "Fast, safe systems programming without a garbage collector.",
      ps: "له garbage collector پرته چټک او خوندي سیسټم پروګرامینګ.",
    },
    color: "#dea584",
    category: "systems",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to Rust", ps: "د Rust پیژندنه" },
        body: {
          en: "Rust is a systems language built for speed and safety. It is used for browsers, operating system parts, command-line tools, and game engines — places where crashes and memory bugs are expensive.\n\nRust has no garbage collector. Instead, the compiler checks ownership rules while you build, so whole classes of memory errors are caught before the program runs. Programs start in fn main(), and println! prints a line; the exclamation mark shows it is a macro.",
          ps: "Rust د چټکتیا او خوندیتوب لپاره جوړه شوې سیسټم ژبه ده. دا د براوزرونو، عملیاتي سیسټم برخو، کمانډ لاین وسیلو او لوبو انجنونو لپاره کارېږي — هغه ځایونه چې غورځېدل او د حافظې تېروتنې ګرانې دي.\n\nRust garbage collector نلري. پر ځای یې، کمپایلر د جوړولو پر مهال د مالکیت قوانین ګوري، نو د حافظې تېروتنو ټول ډولونه مخکې له دې چې پروګرام وچلېږي نیول کېږي. پروګرامونه په fn main() کې پیلېږي او println! کرښه چاپوي؛ د حیرانتیا نښه ښيي چې دا macro دی.",
        },
        code: `fn main() {
    println!("Hello, Rust!");
    println!("Safe and fast, with no garbage collector.");
}`,
        output: `Hello, Rust!
Safe and fast, with no garbage collector.`,
        exercise: {
          en: "Why is there an exclamation mark in println! ?",
          ps: "ولې په println! کې د حیرانتیا نښه شته؟",
        },
        answer: {
          en: "Because println! is a macro, not a regular function.",
          ps: "ځکه println! macro دی، عادي فنکشن نه دی.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables and Mutability", ps: "متغیرونه او بدلېدنه" },
        body: {
          en: "Variables in Rust are immutable by default: once you bind a value with let, you cannot change it. Add mut when a value truly needs to change. This default makes code easier to follow and prevents accidental changes.\n\n- let pages = 12; — fixed\n- let mut score = 0; — can change\n- Shadowing reuses a name with let again\n\nShadowing is handy for transforming a value, such as turning text into a number while keeping the same meaningful name.",
          ps: "په Rust کې متغیرونه په ډیفالټ ډول نه بدلېږي: کله چې ارزښت په let وتړئ، نشئ یې بدلولی. کله چې ارزښت رښتیا بدلون ته اړتیا لري mut ورزیات کړئ. دا ډیفالټ کوډ اسانه کوي او ناڅاپي بدلونونه مخنیوی کوي.\n\n- let pages = 12; — ثابت\n- let mut score = 0; — بدلېدلی شي\n- Shadowing نوم په let سره بیا کاروي\n\nShadowing د ارزښت بدلولو لپاره ګټور دی، لکه متن په شمېره اړول په داسې حال کې چې هماغه معنی لرونکی نوم وساتل شي.",
        },
        code: `fn main() {
    let course = "Rust Basics";
    let mut completed = 3;
    completed += 2;
    let completed = completed * 2;
    println!("{}: {} lessons done", course, completed);
}`,
        output: `Rust Basics: 10 lessons done`,
        exercise: {
          en: "What keyword lets a variable change its value later?",
          ps: "کومه کلیمه متغیر ته اجازه ورکوي چې وروسته خپل ارزښت بدل کړي؟",
        },
        answer: {
          en: "mut, as in let mut count = 0;",
          ps: "mut، لکه په let mut count = 0; کې",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: "Rust is statically typed, so every value has a type known at compile time. Common scalar types are i32 for signed whole numbers, u32 for unsigned, f64 for decimals, bool for true or false, and char for a single Unicode character.\n\nTuples group a few values of different types, and arrays hold a fixed number of values of one type. Writing types explicitly, like let price: f64 = 9.5;, helps when inference cannot decide. The compiler's error messages usually suggest the exact fix.",
          ps: "Rust په statically typed ډول دی، نو هر ارزښت په کمپایل وخت کې پېژندل شوی ډول لري. عام scalar ډولونه دا دي: i32 د نښه لرونکو بشپړو شمېرو لپاره، u32 د بې نښې لپاره، f64 د لسیزو لپاره، bool د رښتیا یا دروغ لپاره او char د یوه Unicode توري لپاره.\n\nTuples د بېلابېلو ډولونو څو ارزښتونه راټولوي او arrays د یوه ډول ثابت شمېر ارزښتونه ساتي. ډولونه په ښکاره لیکل، لکه let price: f64 = 9.5;، هغه وخت مرسته کوي چې اټکل پرېکړه نشي کولی. د کمپایلر تېروتنې پیغامونه معمولاً کره حل وړاندیز کوي.",
        },
        code: `fn main() {
    let students: u32 = 45;
    let average: f64 = 91.25;
    let open: bool = true;
    let grade: char = 'A';
    println!("Students: {}, Average: {}", students, average);
    println!("Open: {}, Grade: {}", open, grade);
}`,
        output: `Students: 45, Average: 91.25
Open: true, Grade: A`,
        exercise: {
          en: "Which type would store a temperature that can go below zero?",
          ps: "کوم ډول به هغه تودوخه وساتي چې له صفر څخه ښکته تللی شي؟",
        },
        answer: {
          en: "A signed type such as i32, because u32 cannot hold negatives.",
          ps: "نښه لرونکی ډول لکه i32، ځکه u32 منفي نشي ساتلی.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه" },
        body: {
          en: "An if expression in Rust needs a real bool condition — numbers are not treated as true or false. Because if is an expression, it can produce a value that you assign directly to a variable.\n\nBoth branches must produce the same type, which the compiler verifies. For matching one value against many patterns, match is even stronger: it must cover every possibility, so forgotten cases become compile errors instead of runtime surprises.",
          ps: "په Rust کې if څرګندونه ریښتیني bool شرط ته اړتیا لري — شمېرې د رښتیا یا دروغ په توګه نه ګڼل کېږي. څرنګه چې if څرګندونه ده، ارزښت تولیدولی شي چې مستقیم متغیر ته یې ټاکئ.\n\nدواړه څانګې باید یو ډول تولید کړي، چې کمپایلر یې ګوري. د یوه ارزښت له ډېرو نمونو سره سمون لپاره match لا پیاوړی دی: دا باید هر امکان پوښي، نو هېر شوي حالتونه د چلېدو حیرانتیا پر ځای کمپایل تېروتنې کېږي.",
        },
        code: `fn main() {
    let marks = 76;
    let result = if marks >= 50 {
        "Passed"
    } else {
        "Try again"
    };
    println!("Marks {}: {}", marks, result);
}`,
        output: `Marks 76: Passed`,
        exercise: {
          en: "Change marks to 40. What prints, and why?",
          ps: "marks 40 ته بدل کړئ. څه چاپېږي او ولې؟",
        },
        answer: {
          en: "\"Try again\", because 40 >= 50 is false, so the else branch runs.",
          ps: "\"Try again\"، ځکه 40 >= 50 دروغ دی، نو else څانګه چلېږي.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (تکرار)" },
        body: {
          en: "Rust offers loop for repeating until you break, while for repeating while a condition holds, and for for visiting each item in a range or collection. The for loop is the most common because it cannot run past the end of the data.\n\nRanges like 1..=4 include the final number, while 1..4 stops before it. A loop can even return a value through break, which is useful for retry-until-success patterns. Prefer iterators over manual indexes when walking through collections.",
          ps: "Rust loop د تر break پورې تکرار لپاره، while د شرط ساتلو پر مهال تکرار لپاره او for په لړۍ یا ټولګه کې هر توکي ته تګ لپاره وړاندې کوي. for لوپ تر ټولو عام دی ځکه د معلوماتو له پای څخه نشي تېرېدلی.\n\nد 1..=4 په څېر لړۍ وروستۍ شمېره هم لري، او 1..4 ترې مخکې درېږي. لوپ حتی په break سره ارزښت بېرته ورکولی شي، چې د تر بریا پورې بیا هڅې نمونو لپاره ګټور دی. په ټولګو کې ګرځېدو پر مهال iterators په لاسي index غوره وګڼئ.",
        },
        code: `fn main() {
    let topics = ["Ownership", "Borrowing", "Lifetimes"];
    for (i, topic) in topics.iter().enumerate() {
        println!("{}. {}", i + 1, topic);
    }
    let mut total = 0;
    for n in 1..=4 {
        total += n;
    }
    println!("Sum 1 to 4: {}", total);
}`,
        output: `1. Ownership
2. Borrowing
3. Lifetimes
Sum 1 to 4: 10`,
        exercise: {
          en: "How many times does for n in 1..4 run, and which numbers does n take?",
          ps: "for n in 1..4 څو ځله چلېږي او n کومې شمېرې اخلي؟",
        },
        answer: {
          en: "Three times, with n equal to 1, 2, and 3.",
          ps: "درې ځله، چې n له 1، 2 او 3 سره برابر دی.",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions", ps: "فنکشنونه" },
        body: {
          en: "Functions are declared with fn, parameters must state their types, and an arrow -> states the return type. The last expression in the body, written without a semicolon, becomes the returned value.\n\nThat missing semicolon is a classic beginner trap: adding one turns the expression into a statement that returns nothing, and the compiler will complain. Small, well-named functions make ownership clear too, because you can see whether a value is moved or borrowed.",
          ps: "فنکشنونه په fn اعلانېږي، پارامیټرونه باید خپل ډولونه ووایي او غشی -> د بېرته ورکولو ډول وایي. په بدن کې وروستۍ څرګندونه، چې له سیمیکولن پرته لیکل شوې وي، بېرته ورکړل شوی ارزښت کېږي.\n\nهغه ورک سیمیکولن د پیل کونکو کلاسیک جال دی: ورزیاتول یې څرګندونه په هغه بیانیه بدلوي چې هېڅ نه ورکوي او کمپایلر به شکایت وکړي. کوچني، ښه نومول شوي فنکشنونه مالکیت هم روښانه کوي، ځکه لیدلی شئ چې ارزښت لېږدول شوی که پور اخیستل شوی.",
        },
        code: `fn rectangle_area(width: u32, height: u32) -> u32 {
    width * height
}

fn main() {
    let area = rectangle_area(7, 5);
    println!("Area: {}", area);
}`,
        output: `Area: 35`,
        exercise: {
          en: "Write a function cube(n: i32) -> i32 that returns n cubed.",
          ps: "cube(n: i32) -> i32 فنکشن ولیکئ چې n مکعب بېرته ورکړي.",
        },
        answer: {
          en: "fn cube(n: i32) -> i32 { n * n * n } with no semicolon on the last line.",
          ps: "fn cube(n: i32) -> i32 { n * n * n } چې په وروستۍ کرښه کې سیمیکولن نلري.",
        },
      },
      {
        slug: "syntax",
        title: { en: "Rust Syntax", ps: "د Rust نحو" },
        body: {
          en: "Rust programs start in fn main(). Statements end with semicolons, blocks use braces, and println! — note the exclamation mark — is a macro for printing. Cargo builds and runs projects with cargo run.\n\nVariables use let, types can be annotated (let age: u32 = 20;) or inferred. The compiler is strict but its error messages famously teach you how to fix problems.",
          ps: "د Rust پروګرامونه په fn main() کې پیلېږي. جملې په سیمیکولن ختمېږي، بلاکونه قوسونه کاروي او println! — د حیرانتیا نښه وګورئ — د چاپولو macro دی. Cargo پروژې په cargo run جوړوي او چلوي.\n\nمتغیرونه let کاروي، ډولونه نښه کېدلی شي (let age: u32 = 20;) یا اټکل کېږي. کمپایلر سخت دی خو د تېروتنې پیغامونه یې په مشهور ډول درته ښيي چې ستونزې څنګه سمې کړئ.",
        },
        code: "fn main() {\n    let city = \"Kabul\";\n    let year: u32 = 2026;\n    println!(\"Hello from {} in {}\", city, year);\n}",
        output: "Hello from Kabul in 2026",
        exercise: {
          en: "Print your name and a number using one println! with two placeholders.",
          ps: "خپل نوم او شمېره په یوه println! له دوو ځای نیونکو سره چاپ کړئ.",
        },
        answer: {
          en: "println!(\"{} scored {}\", \"Sara\", 95);",
          ps: "println!(\"{} scored {}\", \"Sara\", 95);",
        },
      },
      {
        slug: "mutability",
        title: { en: "Mutability and Shadowing", ps: "بدلېدنه او سیوری کول" },
        body: {
          en: "Variables are immutable by default: let x = 5 cannot change. Add mut when a value truly needs to change. This default prevents accidental edits and makes reasoning easier.\n\nShadowing redeclares a name with a new let, even changing its type — handy for transforming input step by step. Constants use const with an explicit type and are evaluated at compile time.",
          ps: "متغیرونه په ډیفالټ نه بدلېږي: let x = 5 نه شي بدلېدلی. mut ورزیات کړئ کله چې ارزښت ریښتیا بدلون ته اړتیا ولري. دا ډیفالټ ناڅاپي بدلونونه مخنیوی کوي او استدلال اسانه کوي.\n\nسیوری کول نوم په نوي let بیا اعلانوي، حتی ډول یې بدلوي — د ننوت ګام په ګام بدلولو لپاره ګټور. ثابتونه const له ښکاره ډول سره کاروي او د کمپایل پر مهال ارزول کېږي.",
        },
        code: "fn main() {\n    let mut score = 90;\n    score += 5;\n    let text = \"42\";\n    let text: i32 = text.parse().unwrap();\n    println!(\"{} {}\", score, text + 8);\n}",
        output: "95 50",
        exercise: {
          en: "Why does let mut matter — what error appears without mut when reassigning?",
          ps: "ولې let mut مهم دی — له mut پرته په بیا ټاکلو کې کومه تېروتنه ښکاري؟",
        },
        answer: {
          en: "The compiler errors: cannot assign twice to immutable variable.",
          ps: "کمپایلر تېروتنه کوي: نه بدلېدونکي متغیر ته دوه ځله نه شي ټاکل کېدلی.",
        },
      },
      {
        slug: "ownership",
        title: { en: "Ownership", ps: "مالکیت" },
        body: {
          en: "Ownership is Rust's core idea: every value has one owner, and when the owner goes out of scope the value is dropped and its memory freed — no garbage collector needed. Assigning a String moves ownership; the old variable can no longer be used.\n\nSimple values like integers implement Copy, so they duplicate instead of moving. Ownership rules are checked at compile time, giving memory safety with zero runtime cost.",
          ps: "مالکیت د Rust اصلي مفکوره ده: هر ارزښت یو مالک لري او کله چې مالک له scope څخه ووځي ارزښت غورځېږي او حافظه یې آزادېږي — garbage collector ته اړتیا نشته. String ټاکل مالکیت لېږي؛ زوړ متغیر نور نه شي کارېدلی.\n\nساده ارزښتونه لکه بشپړې شمېرې Copy عملي کوي، نو د لېږلو پر ځای کاپي کېږي. د مالکیت قواعد د کمپایل پر مهال کتل کېږي، چې د حافظې خوندیتوب له صفر runtime لګښت سره ورکوي.",
        },
        code: "fn main() {\n    let name = String::from(\"Sara\");\n    let moved = name;\n    // println!(\"{}\", name); // error: value moved\n    println!(\"{}\", moved);\n    let a = 5;\n    let b = a;\n    println!(\"{} {}\", a, b);\n}",
        output: "Sara\n5 5",
        exercise: {
          en: "How can you keep using a String after assigning it to another variable?",
          ps: "څنګه String له بل متغیر ته ټاکلو وروسته کارولی شئ؟",
        },
        answer: {
          en: "Clone it explicitly with .clone(), or borrow it with a reference instead of moving.",
          ps: "په ښکاره یې په .clone() کاپي کړئ، یا د لېږلو پر ځای یې په reference پور واخلئ.",
        },
      },
      {
        slug: "borrowing",
        title: { en: "Borrowing and References", ps: "پور اخیستل او Referenceونه" },
        body: {
          en: "References borrow a value without taking ownership: &String lets a function read text while the caller keeps it. Mutable references, &mut, allow changes through the borrow.\n\nThe rules prevent data races: many immutable references or exactly one mutable reference at a time, never both. The borrow checker enforces this at compile time.",
          ps: "Referenceونه ارزښت له مالکیت اخیستلو پرته پور اخلي: &String فنکشن ته اجازه ورکوي چې متن ولولي او زنګ وهونکی یې وساتي. بدلېدونکي referenceونه، &mut، د پور له لارې بدلونونه اجازه ورکوي.\n\nقواعد د معلوماتو سیالۍ مخنیوی کوي: ډېر نه بدلېدونکي referenceونه یا په یو وخت کې دقیقاً یو بدلېدونکی، هېڅکله دواړه نه. Borrow checker دا د کمپایل پر مهال تحمیلوي.",
        },
        code: "fn length(text: &String) -> usize {\n    text.len()\n}\nfn add_mark(text: &mut String) {\n    text.push('!');\n}\nfn main() {\n    let mut greeting = String::from(\"Hello\");\n    println!(\"{}\", length(&greeting));\n    add_mark(&mut greeting);\n    println!(\"{}\", greeting);\n}",
        output: "5\nHello!",
        exercise: {
          en: "Why can a function take &String and still let the caller use the string after?",
          ps: "ولې فنکشن &String اخیستلی شي او زنګ وهونکی له وروسته متن کارولی شي؟",
        },
        answer: {
          en: "It only borrows the value; ownership stays with the caller.",
          ps: "دا یوازې ارزښت پور اخلي؛ مالکیت له زنګ وهونکي سره پاتې کېږي.",
        },
      },
      {
        slug: "slices",
        title: { en: "Slices", ps: "Sliceونه" },
        body: {
          en: "A slice is a view into part of a collection: &text[0..5] for strings, &numbers[1..3] for arrays. Slices borrow, so the original data must outlive the slice — the compiler checks this.\n\nString slices must fall on character boundaries or the program panics. Prefer &str parameters in functions so they accept both String references and string literals.",
          ps: "Slice د ټولګې برخې ته لید دی: د متن لپاره &text[0..5]، د array لپاره &numbers[1..3]. Sliceونه پور اخلي، نو اصلي معلومات باید له slice څخه ډېر ژوند وکړي — کمپایلر دا ګوري.\n\nد متن slice باید د کرکټر په پولو کې وي کنه پروګرام panic کوي. په فنکشنونو کې &str پارامیټرونه غوره کړئ څو هم String reference او هم متن literal ومني.",
        },
        code: "fn first_word(text: &str) -> &str {\n    match text.find(' ') {\n        Some(index) => &text[..index],\n        None => text,\n    }\n}\nfn main() {\n    println!(\"{}\", first_word(\"Rust programming language\"));\n    let numbers = [10, 20, 30, 40];\n    println!(\"{:?}\", &numbers[1..3]);\n}",
        output: "Rust\n[20, 30]",
        exercise: {
          en: "Take the slice of \"Kabul city\" containing only \"Kabul\".",
          ps: "د \"Kabul city\" هغه slice واخلئ چې یوازې \"Kabul\" ولري.",
        },
        answer: {
          en: "&\"Kabul city\"[..5] gives \"Kabul\".",
          ps: "&\"Kabul city\"[..5] \"Kabul\" ورکوي.",
        },
      },
      {
        slug: "structs",
        title: { en: "Structs", ps: "Structونه" },
        body: {
          en: "A struct groups named fields: struct Student { name: String, score: u32 }. Create instances with field values, use ..other to fill remaining fields from another instance, and tuple structs for unnamed wrappers.\n\nDerive Debug with #[derive(Debug)] to print structs with {:?}. Field access uses dots, and mutable instances can update fields.",
          ps: "Struct نومول شوي ډګرونه ډله کوي: struct Student { name: String, score: u32 }. بېلګې د ډګر ارزښتونو سره جوړې کړئ، ..other وکاروئ چې پاتې ډګرونه له بلې بېلګې ډک کړئ او tuple struct د بې نومه رانغاړونکو لپاره.\n\nDebug په #[derive(Debug)] ترلاسه کړئ چې structونه په {:?} چاپ کړئ. ډګر ته لاسرسی ټکي کاروي او بدلېدونکې بېلګې ډګرونه تازه کولی شي.",
        },
        code: "#[derive(Debug)]\nstruct Student {\n    name: String,\n    score: u32,\n}\nfn main() {\n    let mut s = Student { name: String::from(\"Ahmad\"), score: 90 };\n    s.score = 95;\n    println!(\"{:?}\", s);\n    println!(\"{}: {}\", s.name, s.score);\n}",
        output: "Student { name: \"Ahmad\", score: 95 }\nAhmad: 95",
        exercise: {
          en: "Add an age field to Student and set it when creating an instance.",
          ps: "Student ته age ډګر ورزیات کړئ او د بېلګې جوړولو پر مهال یې وټاکئ.",
        },
        answer: {
          en: "Add age: u32 to the struct and age: 20 in the literal.",
          ps: "age: u32 struct ته او age: 20 literal ته ورزیات کړئ.",
        },
      },
      {
        slug: "enums",
        title: { en: "Enums", ps: "Enumونه" },
        body: {
          en: "Enums define a type with a fixed set of variants, and each variant can carry different data: enum Message { Quit, Text(String), Move { x: i32, y: i32 } }.\n\nOption and Result are enums from the standard library. Enums model states precisely so invalid combinations cannot be represented.",
          ps: "Enumونه ډول له ثابتې بڼو ټولګې سره تعریفوي او هره بڼه توپیر لرونکي معلومات لرلی شي: enum Message { Quit, Text(String), Move { x: i32, y: i32 } }.\n\nOption او Result له معیاري کتابتون څخه enumونه دي. Enumونه حالتونه په دقت ماډل کوي څو ناسم ترکیبونه ونه ښودل شي.",
        },
        code: "enum Status {\n    Loading,\n    Success(String),\n    Failed(u32),\n}\nfn describe(status: Status) {\n    match status {\n        Status::Loading => println!(\"Please wait\"),\n        Status::Success(msg) => println!(\"Got: {}\", msg),\n        Status::Failed(code) => println!(\"Error {}\", code),\n    }\n}\nfn main() { describe(Status::Success(String::from(\"Lessons\"))); }",
        output: "Got: Lessons",
        exercise: {
          en: "Call describe with Status::Failed(404) — what prints?",
          ps: "describe په Status::Failed(404) وغواړئ — څه چاپېږي؟",
        },
        answer: {
          en: "Error 404",
          ps: "Error 404",
        },
      },
      {
        slug: "match-expression",
        title: { en: "Match Expressions", ps: "Match څرګندونې" },
        body: {
          en: "match compares a value against patterns and must cover every possibility — the compiler rejects incomplete matches. Patterns include literals, ranges, bindings, and guards with if.\n\nmatch is an expression, so it returns a value into a variable. The _ pattern catches anything remaining.",
          ps: "match ارزښت له بڼو سره پرتله کوي او باید هر امکان پوښ کړي — کمپایلر نیمګړي match ردوي. بڼې literal، رینجونه، تړل او په if سره ساتونکي شاملوي.\n\nmatch څرګندونه ده، نو ارزښت متغیر ته بېرته ورکوي. _ بڼه هر پاتې څه نیسي.",
        },
        code: "fn grade(score: u32) -> &'static str {\n    match score {\n        90..=100 => \"Excellent\",\n        70..=89 => \"Good\",\n        50..=69 => \"Pass\",\n        _ => \"Try again\",\n    }\n}\nfn main() { println!(\"{}\", grade(84)); }",
        output: "Good",
        exercise: {
          en: "Match a number: 0 => \"zero\", 1 => \"one\", _ => \"many\".",
          ps: "شمېره سمون کړئ: 0 => \"zero\"، 1 => \"one\"، _ => \"many\".",
        },
        answer: {
          en: "match n { 0 => \"zero\", 1 => \"one\", _ => \"many\" }",
          ps: "match n { 0 => \"zero\", 1 => \"one\", _ => \"many\" }",
        },
      },
      {
        slug: "option",
        title: { en: "Option and Handling Absence", ps: "Option او د نشتوالي سمبالول" },
        body: {
          en: "Option<T> is either Some(value) or None — Rust has no null. Functions return Option when a result may be missing, forcing callers to handle both cases.\n\nUse match or if let to extract values, unwrap_or for defaults, and map to transform the inner value. Avoid unwrap() in real code; it panics on None.",
          ps: "Option<T> یا Some(value) دی یا None — Rust null نه لري. فنکشنونه Option بېرته ورکوي کله چې پایله ورکه کېدلی شي، زنګ وهونکي اړ کوي چې دواړه قضیې سمبال کړي.\n\nد ارزښتونو راباسلو لپاره match یا if let، د ډیفالټ لپاره unwrap_or او د دننه ارزښت بدلولو لپاره map وکاروئ. په ریښتیني کوډ کې unwrap() څخه ډډه وکړئ؛ په None panic کوي.",
        },
        code: "fn main() {\n    let scores = vec![90, 85, 78];\n    let first = scores.first();\n    match first {\n        Some(value) => println!(\"First: {}\", value),\n        None => println!(\"No scores\"),\n    }\n    let missing: Option<i32> = None;\n    println!(\"{}\", missing.unwrap_or(0));\n}",
        output: "First: 90\n0",
        exercise: {
          en: "What does vec![1,2].get(5) return?",
          ps: "vec![1,2].get(5) څه بېرته ورکوي؟",
        },
        answer: {
          en: "None, because index 5 does not exist.",
          ps: "None، ځکه 5 شاخص شته نه دی.",
        },
      },
      {
        slug: "result",
        title: { en: "Result and Error Handling", ps: "Result او د تېروتنو سمبالول" },
        body: {
          en: "Result<T, E> is Ok(value) or Err(error). Functions that can fail return Result, and the ? operator propagates errors upward with one character, keeping the happy path readable.\n\nConvert errors with map_err or From implementations when layers use different error types. Reserve panic! for bugs, not expected failures like bad input.",
          ps: "Result<T, E> Ok(value) یا Err(error) دی. هغه فنکشنونه چې ناکامېدلی شي Result بېرته ورکوي او ? عمل کوونکی تېروتنې په یوه کرکټر پورته لېږي، خوشحاله لاره لوستل کېدونکې ساتي.\n\nتېروتنې په map_err یا From عملي کولو بدلې کړئ کله چې پرتونه توپیر لرونکي تېروتنې ډولونه کاروي. panic! د تېروتنو لپاره وساتئ، نه د تمه شوو ناکامیو لکه ناسم ننوت لپاره.",
        },
        code: "fn divide(a: f64, b: f64) -> Result<f64, String> {\n    if b == 0.0 {\n        Err(String::from(\"cannot divide by zero\"))\n    } else {\n        Ok(a / b)\n    }\n}\nfn main() {\n    match divide(10.0, 4.0) {\n        Ok(value) => println!(\"{}\", value),\n        Err(message) => println!(\"Problem: {}\", message),\n    }\n}",
        output: "2.5",
        exercise: {
          en: "Rewrite main to use ? inside a function returning Result.",
          ps: "main بیا ولیکئ چې ? په هغه فنکشن کې وکاروي چې Result بېرته ورکوي.",
        },
        answer: {
          en: "fn run() -> Result<(), String> { let v = divide(10.0, 4.0)?; println!(\"{}\", v); Ok(()) }",
          ps: "fn run() -> Result<(), String> { let v = divide(10.0, 4.0)?; println!(\"{}\", v); Ok(()) }",
        },
      },
      {
        slug: "vectors",
        title: { en: "Vectors", ps: "Vectorونه" },
        body: {
          en: "Vec<T> is a growable list stored on the heap. Create with vec![...] or Vec::new(), add with push, remove with pop, and iterate by reference with for item in &vec.\n\nIndexing panics out of bounds; get() returns an Option instead. Vectors own their elements and free them when dropped.",
          ps: "Vec<T> لویېدونکی list دی چې په heap کې ساتل کېږي. په vec![...] یا Vec::new() یې جوړ کړئ، په push ورزیات کړئ، په pop لرې کړئ او په reference سره وګرځئ for item in &vec.\n\nشاخص کول له پولې بهر panic کوي؛ get() پر ځای Option بېرته ورکوي. Vectorونه خپل توکي لري او کله چې وغورځېږي آزادوي یې.",
        },
        code: "fn main() {\n    let mut tasks = vec![\"Learn Rust\", \"Build project\"];\n    tasks.push(\"Deploy\");\n    println!(\"{:?}\", tasks);\n    println!(\"Count: {}\", tasks.len());\n    for task in &tasks {\n        println!(\"- {}\", task);\n    }\n}",
        output: "[\"Learn Rust\", \"Build project\", \"Deploy\"]\nCount: 3\n- Learn Rust\n- Build project\n- Deploy",
        exercise: {
          en: "Pop the last task and print what was removed.",
          ps: "وروستۍ دنده وباسئ او چاپ کړئ چې څه لرې شول.",
        },
        answer: {
          en: "println!(\"{:?}\", tasks.pop()); prints Some(\"Deploy\").",
          ps: "println!(\"{:?}\", tasks.pop()); Some(\"Deploy\") چاپوي.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings in Rust", ps: "په Rust کې متنونه" },
        body: {
          en: "String is owned, growable, UTF-8 text; &str is a borrowed view. push_str appends text, push adds a character, and format! builds strings like println! does.\n\nIndexing a String by number is not allowed because characters vary in byte length. Iterate with .chars() for characters or .bytes() for raw bytes.",
          ps: "String مالک شوی، لویېدونکی، UTF-8 متن دی؛ &str پور اخیستل شوی لید دی. push_str متن ورزیاتوي، push کرکټر ورزیاتوي او format! متنونه جوړوي لکه println! کوي.\n\nString په شمېره شاخص کول اجازه نه لري ځکه کرکټرونه په بایټ اوږدوالي کې توپیر لري. د کرکټرونو لپاره په .chars() او خامو بایټونو لپاره په .bytes() وګرځئ.",
        },
        code: "fn main() {\n    let mut message = String::from(\"Hello\");\n    message.push_str(\", Rust\");\n    message.push('!');\n    println!(\"{}\", message);\n    println!(\"Characters: {}\", message.chars().count());\n    let full = format!(\"{} Welcome.\", message);\n    println!(\"{}\", full);\n}",
        output: "Hello, Rust!\nCharacters: 12\nHello, Rust! Welcome.",
        exercise: {
          en: "Why is message[0] a compile error in Rust?",
          ps: "ولې message[0] په Rust کې کمپایل تېروتنه ده؟",
        },
        answer: {
          en: "UTF-8 characters have variable byte lengths, so numeric indexing could split a character.",
          ps: "UTF-8 کرکټرونه توپیر لرونکي بایټ اوږدوالی لري، نو شمېریز شاخص کول کرکټر وېشلی شي.",
        },
      },
      {
        slug: "hashmaps",
        title: { en: "HashMaps", ps: "HashMapونه" },
        body: {
          en: "HashMap<K, V> stores key-value pairs with fast lookup. insert adds or replaces, get returns an Option, and the entry API updates values in place — perfect for counting.\n\nIteration order is arbitrary. Keys must implement Hash and Eq; strings and numbers do. Import with use std::collections::HashMap.",
          ps: "HashMap<K, V> کیلي-ارزښت جوړې له چټکې لټونې سره ساتي. insert ورزیاتوي یا بدلوي، get Option بېرته ورکوي او entry API ارزښتونه په ځای کې تازه کوي — د شمېرلو لپاره مناسب.\n\nد ګرځېدو ترتیب خپل سري دی. کیلي ګانې باید Hash او Eq عملي کړي؛ متنونه او شمېرې کوي. په use std::collections::HashMap راوړئ.",
        },
        code: "use std::collections::HashMap;\n\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert(\"Java\", 90);\n    scores.insert(\"Rust\", 95);\n    println!(\"{:?}\", scores.get(\"Rust\"));\n    let words = [\"rust\", \"go\", \"rust\"];\n    let mut counts = HashMap::new();\n    for word in words {\n        *counts.entry(word).or_insert(0) += 1;\n    }\n    println!(\"{:?}\", counts.get(\"rust\"));\n}",
        output: "Some(95)\nSome(2)",
        exercise: {
          en: "What does scores.get(\"Python\") return?",
          ps: "scores.get(\"Python\") څه بېرته ورکوي؟",
        },
        answer: {
          en: "None, because the key is absent.",
          ps: "None، ځکه کیلي نشته.",
        },
      },
      {
        slug: "error-handling",
        title: { en: "Error Handling Patterns", ps: "د تېروتنو سمبالولو بڼې" },
        body: {
          en: "Recoverable errors use Result; unrecoverable bugs use panic!. The ? operator works in functions returning Result or Option and converts error types through From.\n\nCustom error enums with Display messages make library errors clear. In applications, crates like anyhow simplify propagation, but the standard tools already go far.",
          ps: "رغېدونکې تېروتنې Result کاروي؛ نه رغېدونکې تېروتنې panic! کاروي. ? عمل کوونکی په هغو فنکشنونو کې کار کوي چې Result یا Option بېرته ورکوي او د تېروتنې ډولونه د From له لارې بدلوي.\n\nد Display پیغامونو سره دودیز تېروتنې enumونه د کتابتون تېروتنې روښانه کوي. په اپونو کې، crate لکه anyhow خپرول ساده کوي، خو معیاري وسایل لا لرې ځي.",
        },
        code: "use std::fs;\n\nfn read_notes() -> Result<String, std::io::Error> {\n    let text = fs::read_to_string(\"notes.txt\")?;\n    Ok(text)\n}\nfn main() {\n    match read_notes() {\n        Ok(text) => println!(\"{}\", text),\n        Err(e) => println!(\"Could not read file: {}\", e),\n    }\n}",
        output: "Could not read file: No such file or directory (os error 2)",
        exercise: {
          en: "What does ? do when read_to_string fails?",
          ps: "څه کوي ? کله چې read_to_string ناکام شي؟",
        },
        answer: {
          en: "It returns the error from read_notes immediately, skipping the rest of the function.",
          ps: "دا تېروتنه سمدستي له read_notes څخه بېرته ورکوي او د فنکشن پاتې برخه پرېږدي.",
        },
      },
      {
        slug: "traits",
        title: { en: "Traits", ps: "Traitونه" },
        body: {
          en: "A trait defines shared behaviour: trait Summary { fn summarize(&self) -> String; }. Types implement traits with impl Summary for Student, and generic functions can require trait bounds.\n\nDerive common traits automatically — Debug, Clone, PartialEq. Traits are Rust's answer to interfaces, with default methods and no inheritance hierarchy.",
          ps: "Trait ګډ چلند تعریفوي: trait Summary { fn summarize(&self) -> String; }. ډولونه traitونه په impl Summary for Student عملي کوي او generic فنکشنونه trait پولې غوښتلی شي.\n\nعام traitونه پخپله ترلاسه کړئ — Debug، Clone، PartialEq. Traitونه د Rust ځواب interface ته دي، له ډیفالټ میتودونو سره او میراثي درجه بندي نشته.",
        },
        code: "trait Summary {\n    fn summarize(&self) -> String;\n}\nstruct Article { title: String, author: String }\nimpl Summary for Article {\n    fn summarize(&self) -> String {\n        format!(\"{} by {}\", self.title, self.author)\n    }\n}\nfn main() {\n    let a = Article { title: String::from(\"Ownership\"), author: String::from(\"Sara\") };\n    println!(\"{}\", a.summarize());\n}",
        output: "Ownership by Sara",
        exercise: {
          en: "Add a default method shout_summary to the trait that uppercases summarize().",
          ps: "trait ته ډیفالټ میتود shout_summary ورزیات کړئ چې summarize() لوی کړي.",
        },
        answer: {
          en: "fn shout_summary(&self) -> String { self.summarize().to_uppercase() } inside the trait.",
          ps: "د trait دننه fn shout_summary(&self) -> String { self.summarize().to_uppercase() }.",
        },
      },
      {
        slug: "generics",
        title: { en: "Generics", ps: "Generics" },
        body: {
          en: "Generics parameterise types and functions: fn largest<T: PartialOrd>(list: &[T]) -> &T works for numbers, strings, and more. The compiler generates specialised code per type — zero runtime cost.\n\nTrait bounds state what abilities T must have. Structs like Point<T> and enums like Option<T> use the same mechanism.",
          ps: "Generics ډولونه او فنکشنونه پارامیټر کوي: fn largest<T: PartialOrd>(list: &[T]) -> &T د شمېرو، متنو او نورو لپاره کار کوي. کمپایلر د هر ډول لپاره ځانګړی کوډ جوړوي — صفر runtime لګښت.\n\nTrait پولې وایي چې T کومې وړتیاوې باید ولري. Struct لکه Point<T> او enum لکه Option<T> هماغه میکانیزم کاروي.",
        },
        code: "fn largest<T: PartialOrd>(list: &[T]) -> &T {\n    let mut biggest = &list[0];\n    for item in list {\n        if item > biggest {\n            biggest = item;\n        }\n    }\n    biggest\n}\nfn main() {\n    println!(\"{}\", largest(&[3, 9, 2]));\n    println!(\"{}\", largest(&[\"apple\", \"pear\", \"fig\"]));\n}",
        output: "9\npear",
        exercise: {
          en: "Why does largest need the PartialOrd bound?",
          ps: "ولې largest PartialOrd پولې ته اړتیا لري؟",
        },
        answer: {
          en: "The code compares items with >, so T must guarantee it can be ordered.",
          ps: "کوډ توکي په > پرتله کوي، نو T باید تضمین کړي چې ترتیب کېدلی شي.",
        },
      },
      {
        slug: "lifetimes-concept",
        title: { en: "Lifetimes Concept", ps: "د Lifetime مفهوم" },
        body: {
          en: "Lifetimes describe how long references stay valid. Most are inferred (elision); you annotate only when the compiler cannot tell which input a returned reference borrows from, like fn longest<'a>(x: &'a str, y: &'a str) -> &'a str.\n\nAnnotations do not change how long values live — they document relationships so the borrow checker can prove safety. Dangling references are compile errors, never runtime surprises.",
          ps: "Lifetimeونه بیانوي چې referenceونه څومره وخت سم پاتې کېږي. ډېری اټکل کېږي (elision)؛ تاسو یوازې هغه وخت نښه کوئ چې کمپایلر نه شي ویلی بېرته reference له کوم ننوت څخه پور اخلي، لکه fn longest<'a>(x: &'a str, y: &'a str) -> &'a str.\n\nنښې نه بدلوي چې ارزښتونه څومره ژوند کوي — اړیکې بیانوي څو borrow checker خوندیتوب ثابت کړي. ځړېدلي referenceونه کمپایل تېروتنې دي، هېڅکله runtime حیرانتیاوې نه.",
        },
        code: "fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() > y.len() { x } else { y }\n}\nfn main() {\n    let a = String::from(\"Kabul\");\n    let b = String::from(\"Kandahar\");\n    println!(\"{}\", longest(&a, &b));\n}",
        output: "Kandahar",
        exercise: {
          en: "What does 'a promise in longest?",
          ps: "'a په longest کې څه ژمنه کوي؟",
        },
        answer: {
          en: "The returned reference lives no longer than both input references.",
          ps: "بېرته reference له دواړو ننوت referenceونو څخه ډېر ژوند نه کوي.",
        },
      },
      {
        slug: "modules",
        title: { en: "Modules and Crates", ps: "ماډیولونه او Crateونه" },
        body: {
          en: "Modules organise code with mod, and pub controls visibility — items are private by default. A crate is a compilation unit: a library (lib.rs) or binary (main.rs), built by Cargo.\n\nuse brings paths into scope, like use std::collections::HashMap. Dependencies from crates.io are declared in Cargo.toml with versions.",
          ps: "ماډیولونه کوډ په mod منظموي او pub لید کنټرولوي — توکي په ډیفالټ خصوصي دي. Crate د کمپایل واحد دی: کتابتون (lib.rs) یا binary (main.rs)، چې Cargo یې جوړوي.\n\nuse لارې scope ته راوړي، لکه use std::collections::HashMap. له crates.io څخه تړاوونه په Cargo.toml کې له نسخو سره اعلانېږي.",
        },
        code: "mod greeting {\n    pub fn hello(name: &str) -> String {\n        format!(\"Hello, {}!\", name)\n    }\n}\nfn main() {\n    println!(\"{}\", greeting::hello(\"Sara\"));\n}",
        output: "Hello, Sara!",
        exercise: {
          en: "What happens if hello is not marked pub?",
          ps: "څه پېښېږي که hello pub ونه ټاکل شي؟",
        },
        answer: {
          en: "main cannot call it — private items are visible only inside their module.",
          ps: "main یې نه شي غوښتلی — خصوصي توکي یوازې د خپل ماډیول دننه ښکاري.",
        },
      },
      {
        slug: "files",
        title: { en: "File Input and Output", ps: "د فایل ننوت او پایله" },
        body: {
          en: "std::fs reads and writes whole files: fs::read_to_string and fs::write. Both return io::Result, so handle errors with ? or match.\n\nFor large files, BufReader streams line by line. Paths use std::path::Path, which handles platform separators correctly.",
          ps: "std::fs ټول فایلونه لولي او لیکي: fs::read_to_string او fs::write. دواړه io::Result بېرته ورکوي، نو تېروتنې په ? یا match سمبال کړئ.\n\nد لویو فایلونو لپاره، BufReader کرښه په کرښه stream کوي. لارې std::path::Path کاروي، چې د پلیټفارم جلا کوونکي سم سمبالوي.",
        },
        code: "use std::fs;\n\nfn main() -> Result<(), std::io::Error> {\n    fs::write(\"notes.txt\", \"Learning Rust\")?;\n    let text = fs::read_to_string(\"notes.txt\")?;\n    println!(\"{} ({} bytes)\", text, text.len());\n    Ok(())\n}",
        output: "Learning Rust (13 bytes)",
        exercise: {
          en: "Why does main return Result here?",
          ps: "ولې main دلته Result بېرته ورکوي؟",
        },
        answer: {
          en: "So the ? operator can propagate file errors out of main.",
          ps: "څو ? عمل کوونکی د فایل تېروتنې له main څخه بهر ولېږي.",
        },
      },
      {
        slug: "testing",
        title: { en: "Testing in Rust", ps: "په Rust کې ازمېښت" },
        body: {
          en: "Tests are functions marked #[test] inside #[cfg(test)] modules. assert!, assert_eq!, and assert_ne! check values, and cargo test runs everything.\n\nUnit tests sit beside the code they test and may use private items. Integration tests live in the tests/ folder and use only the public API.",
          ps: "ازمېښتونه هغه فنکشنونه دي چې #[test] ټاکل شوي او په #[cfg(test)] ماډیولونو کې دي. assert!، assert_eq! او assert_ne! ارزښتونه ګوري او cargo test هر څه چلوي.\n\nواحد ازمېښتونه هغه کوډ تر څنګ وي چې ازمويي یې او خصوصي توکي کارولی شي. یوځای کولو ازمېښتونه په tests/ فولډر کې وي او یوازې عامه API کاروي.",
        },
        code: "fn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn adds_two_numbers() {\n        assert_eq!(add(2, 3), 5);\n    }\n}",
        output: "test tests::adds_two_numbers ... ok",
        exercise: {
          en: "Write a test asserting add(-1, 1) equals 0.",
          ps: "ازمېښت ولیکئ چې تایید کړي add(-1, 1) له 0 سره برابر دی.",
        },
        answer: {
          en: "#[test] fn adds_negatives() { assert_eq!(add(-1, 1), 0); }",
          ps: "#[test] fn adds_negatives() { assert_eq!(add(-1, 1), 0); }",
        },
      },
      {
        slug: "tuples",
        title: { en: "Tuples", ps: "Tupleونه" },
        body: {
          en: "Tuples group values of different types: (String, u32, bool). Access fields by index — pair.0, pair.1 — or destructure into named variables.\n\nFunctions return tuples for multiple results. The unit type () is the empty tuple, returned by functions with no meaningful value.",
          ps: "Tupleونه د توپیر لرونکو ډولونو ارزښتونه ډله کوي: (String, u32, bool). ډګرونو ته په شاخص ورشئ — pair.0، pair.1 — یا یې په نومول شویو متغیرونو وویشئ.\n\nفنکشنونه د څو پایلو لپاره tuple بېرته ورکوي. Unit ډول () تش tuple دی، هغه فنکشنونه یې بېرته ورکوي چې معنادار ارزښت نه لري.",
        },
        code: "fn main() {\n    let student = (\"Sara\", 95, true);\n    let (name, score, passed) = student;\n    println!(\"{} {} {}\", name, score, passed);\n    println!(\"{}\", student.0);\n}",
        output: "Sara 95 true\nSara",
        exercise: {
          en: "Return (min, max) as a tuple from a function taking two i32 values.",
          ps: "(min, max) د tuple په توګه له هغه فنکشن څخه بېرته ورکړئ چې دوه i32 ارزښتونه اخلي.",
        },
        answer: {
          en: "fn min_max(a: i32, b: i32) -> (i32, i32) { if a < b { (a, b) } else { (b, a) } }",
          ps: "fn min_max(a: i32, b: i32) -> (i32, i32) { if a < b { (a, b) } else { (b, a) } }",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: "Arrays have a fixed length in their type: [i32; 3]. They live on the stack, iterate with for loops, and offer methods like iter(), sum() through iterators, and contains().\n\nWhen the count must change at runtime, use Vec instead. Repeat syntax [0; 5] creates five zeroes quickly.",
          ps: "Arrayګانې په ډول کې ثابت اوږدوالی لري: [i32; 3]. دوی په stack کې وي، په for لوپونو ګرځي او میتودونه لکه iter()، د iterator له لارې sum() او contains() وړاندې کوي.\n\nکله چې شمېر باید په runtime کې بدل شي، پر ځای یې Vec وکاروئ. تکرار نحو [0; 5] پنځه صفرونه چټک جوړوي.",
        },
        code: "fn main() {\n    let marks = [90, 85, 78];\n    let total: i32 = marks.iter().sum();\n    println!(\"Total: {}\", total);\n    println!(\"First: {}\", marks[0]);\n    let zeroes = [0; 3];\n    println!(\"{:?}\", zeroes);\n}",
        output: "Total: 253\nFirst: 90\n[0, 0, 0]",
        exercise: {
          en: "What type is [\"a\", \"b\", \"c\"]?",
          ps: "[\"a\", \"b\", \"c\"] کوم ډول دی؟",
        },
        answer: {
          en: "[&str; 3] — an array of three string slices.",
          ps: "[&str; 3] — د درېیو متن sliceونو array.",
        },
      },
      {
        slug: "iterators",
        title: { en: "Iterators and Closures", ps: "Iteratorونه او Closureونه" },
        body: {
          en: "Iterators process sequences lazily: map transforms, filter selects, and collect gathers results. Closures, written |x| x * 2, supply the logic. Nothing runs until a consuming method like collect or sum asks for values.\n\nIterator chains often replace manual loops with clearer, faster code — the compiler optimises them to similar machine code.",
          ps: "Iteratorونه ترتیبونه په سست ډول پروسس کوي: map بدلوي، filter ټاکي او collect پایلې راټولوي. Closureونه، چې |x| x * 2 لیکل کېږي، منطق چمتو کوي. هېڅ نه چلېږي تر څو مصرفوونکی میتود لکه collect یا sum ارزښتونه ونه غواړي.\n\nد iterator ځنځیرونه ډېر ځله لاسي لوپونه په روښانه، چټک کوډ بدلوي — کمپایلر یې ورته ماشین کوډ ته غوره کوي.",
        },
        code: "fn main() {\n    let numbers = vec![1, 2, 3, 4, 5, 6];\n    let doubled_evens: Vec<i32> = numbers\n        .iter()\n        .filter(|&&n| n % 2 == 0)\n        .map(|&n| n * 2)\n        .collect();\n    println!(\"{:?}\", doubled_evens);\n}",
        output: "[4, 8, 12]",
        exercise: {
          en: "Use iterator sum to total vec![10, 20, 30].",
          ps: "د iterator sum وکاروئ چې vec![10, 20, 30] ټول کړي.",
        },
        answer: {
          en: "let total: i32 = vec![10, 20, 30].iter().sum(); gives 60.",
          ps: "let total: i32 = vec![10, 20, 30].iter().sum(); 60 ورکوي.",
        },
      },
      {
        slug: "methods",
        title: { en: "Methods and Associated Functions", ps: "میتودونه او اړوند فنکشنونه" },
        body: {
          en: "impl blocks add methods to structs and enums. Methods take &self to read, &mut self to modify, or self to consume. Associated functions without self, like String::from or a new() constructor, are called with ::.\n\nSplitting behaviour into several impl blocks is allowed and helps organise large types.",
          ps: "impl بلاکونه struct او enum ته میتودونه ورزیاتوي. میتودونه د لوستلو لپاره &self، د بدلولو لپاره &mut self یا د مصرفولو لپاره self اخلي. اړوند فنکشنونه له self پرته، لکه String::from یا new() constructor، په :: غوښتل کېږي.\n\nچلند په څو impl بلاکونو وېشل اجازه لري او لوی ډولونه منظم کولو کې مرسته کوي.",
        },
        code: "#[derive(Debug)]\nstruct Rectangle { width: u32, height: u32 }\n\nimpl Rectangle {\n    fn new(width: u32, height: u32) -> Self {\n        Self { width, height }\n    }\n    fn area(&self) -> u32 {\n        self.width * self.height\n    }\n}\nfn main() {\n    let rect = Rectangle::new(4, 5);\n    println!(\"Area: {}\", rect.area());\n}",
        output: "Area: 20",
        exercise: {
          en: "Add a perimeter(&self) method to Rectangle.",
          ps: "Rectangle ته perimeter(&self) میتود ورزیات کړئ.",
        },
        answer: {
          en: "fn perimeter(&self) -> u32 { 2 * (self.width + self.height) }",
          ps: "fn perimeter(&self) -> u32 { 2 * (self.width + self.height) }",
        },
      },
      {
        slug: "mini-project",
        title: { en: "Project: To-Do CLI", ps: "پروژه: To-Do CLI" },
        body: {
          en: "Build a command-line to-do app: a struct Task, a Vec<Task>, functions returning Result for file saving, match on user commands, and iterator filters for pending tasks.\n\nAdd tests for adding and completing tasks. This project touches ownership, enums, error handling, and files — the everyday heart of Rust.",
          ps: "د کمانډ کرښې to-do اپ جوړ کړئ: struct Task، Vec<Task>، هغه فنکشنونه چې د فایل ساتلو لپاره Result بېرته ورکوي، د کارونکي کمانډونو match او د پاتې دندو لپاره iterator فلټرونه.\n\nد دندو ورزیاتولو او ختمولو لپاره ازمېښتونه ورزیات کړئ. دا پروژه مالکیت، enum، د تېروتنو سمبالول او فایلونه لمس کوي — د Rust ورځنی زړه.",
        },
        code: "#[derive(Debug)]\nstruct Task { title: String, done: bool }\n\nfn main() {\n    let mut tasks = vec![\n        Task { title: String::from(\"Learn Rust\"), done: true },\n        Task { title: String::from(\"Build CLI\"), done: false },\n    ];\n    tasks.push(Task { title: String::from(\"Write tests\"), done: false });\n    let pending: Vec<&Task> = tasks.iter().filter(|t| !t.done).collect();\n    println!(\"Pending: {}\", pending.len());\n    for task in pending {\n        println!(\"- {}\", task.title);\n    }\n}",
        output: "Pending: 2\n- Build CLI\n- Write tests",
        exercise: {
          en: "Mark the second task done and recount pending tasks.",
          ps: "دویمه دنده ختمه وټاکئ او پاتې دندې بیا وشمېرئ.",
        },
        answer: {
          en: "tasks[1].done = true; then the filter count becomes 1.",
          ps: "tasks[1].done = true؛ بیا د فلټر شمېر 1 کېږي.",
        },
      },
    ],
  },
  {
    slug: "ruby",
    name: "Ruby",
    tagline: {
      en: "Friendly language that makes programming enjoyable.",
      ps: "دوستانه ژبه چې پروګرامینګ خوندور کوي.",
    },
    color: "#cc342d",
    category: "programming",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to Ruby", ps: "د Ruby پیژندنه" },
        body: {
          en: "Ruby was created by Yukihiro Matsumoto in Japan with a clear goal: make programmers happy. It reads almost like English, needs very little punctuation, and treats everything — even numbers — as objects with useful methods.\n\nRuby powers the Ruby on Rails framework, which helped many startups build web apps quickly. You print with puts, which adds a new line automatically. Because Ruby is interpreted, you can try ideas instantly in the interactive irb console.",
          ps: "Ruby په جاپان کې Yukihiro Matsumoto په روښانه موخه جوړ کړ: پروګرامران خوشحاله کړئ. دا تقریباً د انګلیسي په څېر لوستل کېږي، ډېر لږ نښو ته اړتیا لري او هر څه — حتی شمېرې — د ګټورو میتودونو لرونکي objects ګڼي.\n\nRuby د Ruby on Rails چوکاټ چلوي، چې ډېرو سټارټ اپونو سره یې ویب اپونه ژر جوړولو کې مرسته کړې. چاپ په puts کوئ، چې پخپله نوي کرښه ورزیاتوي. څرنګه چې Ruby interpreted دی، نظرونه سمدستي په irb کنسول کې ازمېښت کولی شئ.",
        },
        code: `puts "Hello, Ruby!"
puts "Programming should feel enjoyable."`,
        output: `Hello, Ruby!
Programming should feel enjoyable.`,
        exercise: {
          en: "Use puts to print the name of a website you want to build.",
          ps: "په puts سره د هغه ویب سایټ نوم چاپ کړئ چې جوړول یې غواړئ.",
        },
        answer: {
          en: "For example: puts \"My Learning Website\"",
          ps: "د بېلګې په توګه: puts \"My Learning Website\"",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables", ps: "متغیرونه" },
        body: {
          en: "Local variables in Ruby start with a lowercase letter and need no declaration keyword: you simply assign a value with =. Names use snake_case, with underscores between words, which keeps long names readable.\n\n- student_name = \"Maryam\"\n- lessons_done = 14\n- Constants start with a capital letter\n\nInside double quotes, #{...} inserts a value into a string. Single quotes keep text literal, so choose double quotes when you want interpolation or escape sequences like \\n.",
          ps: "په Ruby کې ځايي متغیرونه په کوچني توري پیلېږي او اعلان کلیمې ته اړتیا نلري: تاسو یوازې ارزښت په = ټاکئ. نومونه snake_case کاروي، د کلیمو ترمنځ underscore سره، چې اوږده نومونه لوستل کېدونکي ساتي.\n\n- student_name = \"Maryam\"\n- lessons_done = 14\n- ثابت ارزښتونه په لوی توري پیلېږي\n\nپه دوه ګونو کوټونو کې دننه، #{...} ارزښت په متن کې اچوي. یو ګوني کوټونه متن همداسې ساتي، نو کله چې interpolation یا د \\n په څېر escape غواړئ، دوه ګوني کوټونه وټاکئ.",
        },
        code: `student_name = "Maryam"
lessons_done = 14
lessons_done += 1
puts "#{student_name} finished #{lessons_done} lessons"`,
        output: `Maryam finished 15 lessons`,
        exercise: {
          en: "Create variables for a book title and its page count, then print both in one sentence.",
          ps: "د کتاب سرلیک او د پاڼو شمېر لپاره متغیرونه جوړ کړئ، بیا دواړه په یوه جمله کې چاپ کړئ.",
        },
        answer: {
          en: "title = \"Ruby Guide\"; pages = 220; puts \"#{title} has #{pages} pages\"",
          ps: "title = \"Ruby Guide\"; pages = 220; puts \"#{title} has #{pages} pages\"",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: "Ruby's core types include Integer for whole numbers, Float for decimals, String for text, true and false for logic, and nil for \"nothing here\". Arrays hold ordered lists, hashes hold key-value pairs, and symbols like :name are lightweight labels often used as hash keys.\n\nEvery value knows its class, and you can ask with .class. Converting is explicit and friendly: \"42\".to_i gives the number 42, and 42.to_s gives the text \"42\". Only false and nil are treated as false in conditions — even 0 counts as true.",
          ps: "د Ruby اصلي ډولونه دا دي: Integer د بشپړو شمېرو لپاره، Float د لسیزو لپاره، String د متن لپاره، true او false د منطق لپاره او nil د \"دلته هېڅ نشته\" لپاره. Arrays ترتیب شوي لېستونه ساتي، hashes key-value جوړې ساتي او د :name په څېر symbols سپک نښې دي چې ډېر ځله د hash keys په توګه کارېږي.\n\nهر ارزښت خپل class پېژني او تاسو په .class پوښتلی شئ. اړول ښکاره او دوستانه دی: \"42\".to_i شمېره 42 ورکوي او 42.to_s متن \"42\" ورکوي. په شرطونو کې یوازې false او nil دروغ ګڼل کېږي — حتی 0 هم رښتیا شمېرل کېږي.",
        },
        code: `lessons = 20
rating = 4.9
course = "Ruby Start"
published = true
puts lessons.class
puts rating.class
puts course.class
puts published.class`,
        output: `Integer
Float
String
TrueClass`,
        exercise: {
          en: "What does \"15\".to_i + 5 give, and why?",
          ps: "\"15\".to_i + 5 څه ورکوي او ولې؟",
        },
        answer: {
          en: "20, because to_i converts the text \"15\" into the number 15 first.",
          ps: "20، ځکه to_i لومړی متن \"15\" په شمېره 15 اړوي.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه" },
        body: {
          en: "Ruby conditions use if, elsif, and else, and every block ends with end. There are no braces and no required parentheses, so the code stays close to spoken language. A one-line modifier form, like puts \"Great!\" if score > 90, is perfect for short checks.\n\nThe unless keyword runs code when a condition is false, which sometimes reads better than if not. For many branches, case/when compares one value cleanly. Remember that only false and nil fail a condition.",
          ps: "د Ruby شرطونه if، elsif او else کاروي او هر بلاک په end ختمېږي. Braces نشته او قوسونه اړین ندي، نو کوډ ویل شوې ژبې ته نږدې پاتې کېږي. د یوې کرښې بڼه، لکه puts \"Great!\" if score > 90، د لنډو ګورنو لپاره بشپړه ده.\n\nunless کلیمه کوډ هغه وخت چلوي چې شرط دروغ وي، چې کله کله له if not څخه ښه لوستل کېږي. د ډېرو څانګو لپاره case/when یو ارزښت په پاک ډول پرتله کوي. په یاد ولرئ چې په شرط کې یوازې false او nil ناکامېږي.",
        },
        code: `temperature = 31
if temperature >= 35
  puts "Very hot day"
elsif temperature >= 25
  puts "Warm and pleasant"
else
  puts "Cool day"
end`,
        output: `Warm and pleasant`,
        exercise: {
          en: "Set temperature to 18. Which message prints?",
          ps: "temperature 18 ته وټاکئ. کوم پیغام چاپېږي؟",
        },
        answer: {
          en: "\"Cool day\", because both earlier conditions are false.",
          ps: "\"Cool day\"، ځکه دواړه مخکني شرطونه دروغ دي.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops and Iteration", ps: "لوپونه او تکرار" },
        body: {
          en: "Ruby programmers rarely count with a classic for loop. Instead, collections iterate over themselves with each, numbers repeat with times, and ranges walk with each as well. The block between do and end — or between braces — runs once per item.\n\nWhile loops still exist for condition-based repetition, and until is its mirror. Iteration methods like map and select transform collections without manual bookkeeping, which is one of Ruby's most loved habits. Prefer each when you simply need every item.",
          ps: "د Ruby پروګرامران په کلاسیک for لوپ لږ شمېري. پر ځای یې، ټولګې په each سره پخپله ګرځي، شمېرې په times تکرارېږي او لړۍ هم په each ګرځي. د do او end ترمنځ بلاک — یا د braces ترمنځ — د هر توکي لپاره یو ځل چلېږي.\n\nWhile لوپونه لا هم د شرط پر بنسټ تکرار لپاره شته او until یې هنداره ده. د map او select په څېر تکرار میتودونه ټولګې له لاسي حساب پرته بدلوي، چې د Ruby یو له ډېرو خوښو عادتونو څخه دی. کله چې یوازې هر توکي ته اړتیا لرئ each غوره وګڼئ.",
        },
        code: `topics = ["Strings", "Arrays", "Hashes"]
topics.each_with_index do |topic, index|
  puts "#{index + 1}. #{topic}"
end

3.times do |n|
  puts "Practice round #{n + 1}"
end`,
        output: `1. Strings
2. Arrays
3. Hashes
Practice round 1
Practice round 2
Practice round 3`,
        exercise: {
          en: "Print \"Keep going!\" five times using times.",
          ps: "په times سره \"Keep going!\" پنځه ځله چاپ کړئ.",
        },
        answer: {
          en: "5.times { puts \"Keep going!\" }",
          ps: "5.times { puts \"Keep going!\" }",
        },
      },
      {
        slug: "methods",
        title: { en: "Methods", ps: "میتودونه" },
        body: {
          en: "In Ruby, functions are called methods and are defined with def and end. Parameters can have default values, parentheses at the call site are often optional, and the last evaluated expression is returned automatically — no return keyword needed.\n\nMethod names use snake_case, and names ending in ? return true or false, like empty?. Names ending in ! usually change the object itself. These small conventions let you guess what a method does before reading its body.",
          ps: "په Ruby کې فنکشنونه میتودونه بلل کېږي او په def او end تعریفېږي. پارامیټرونه ډیفالټ ارزښتونه لرلی شي، د زنګ په ځای کې قوسونه ډېر ځله اختیاري دي او وروستۍ ارزول شوې څرګندونه پخپله بېرته ورکول کېږي — return کلیمې ته اړتیا نشته.\n\nد میتود نومونه snake_case کاروي او هغه نومونه چې په ? ختمېږي true یا false بېرته ورکوي، لکه empty?. هغه نومونه چې په ! ختمېږي معمولاً پخپله object بدلوي. دا کوچني دودونه تاسو ته اجازه درکوي چې د میتود بدن لوستلو مخکې اټکل وکړئ چې څه کوي.",
        },
        code: `def total_price(price, quantity = 1)
  price * quantity
end

def greeting(name)
  "Welcome back, #{name}!"
end

puts greeting("Ahmad")
puts "Total: #{total_price(25, 4)}"
puts "Single: #{total_price(25)}"`,
        output: `Welcome back, Ahmad!
Total: 100
Single: 25`,
        exercise: {
          en: "Write a method triple(n) that returns n multiplied by 3, without using return.",
          ps: "triple(n) میتود ولیکئ چې n په 3 کې ضرب کړي، له return کارولو پرته.",
        },
        answer: {
          en: "def triple(n) then n * 3 on its own line, then end.",
          ps: "def triple(n) بیا n * 3 په خپله کرښه کې، بیا end.",
        },
      },
      {
        slug: "syntax",
        title: { en: "Ruby Syntax", ps: "د Ruby نحو" },
        body: {
          en: "Ruby reads close to English: no semicolons, no braces for blocks, and end closes def, class, and if. puts prints with a newline; print does not. Comments start with #.\n\nEverything is an object, even numbers and nil. Parentheses on method calls are often optional, which gives Ruby its clean, sentence-like style.",
          ps: "Ruby انګلیسي ته نږدې لوستل کېږي: سیمیکولن نشته، د بلاکونو لپاره قوسونه نشته او end def، class او if تړي. puts په نوې کرښه چاپوي؛ print نه کوي. تبصرې په # پیلېږي.\n\nهر څه object دی، حتی شمېرې او nil. د میتود زنګونو قوسونه ډېر ځله اختیاري دي، چې Ruby ته پاک، جملې ته ورته بڼه ورکوي.",
        },
        code: "city = \"Kabul\"\nyear = 2026\nputs \"Hello from #{city} in #{year}\"\nputs 5.class",
        output: "Hello from Kabul in 2026\nInteger",
        exercise: {
          en: "Print your name with puts and interpolation.",
          ps: "خپل نوم په puts او دننه کولو چاپ کړئ.",
        },
        answer: {
          en: "name = \"Sara\"; puts \"Hello, #{name}\"",
          ps: "name = \"Sara\"; puts \"Hello, #{name}\"",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "متنونه" },
        body: {
          en: "Strings use double quotes for interpolation and single quotes for literal text. Handy methods include upcase, downcase, strip, length, include?, and split.\n\nStrings are mutable in Ruby — methods ending in ! change the string in place, while plain methods return a new one. Frozen string literals are a modern option for safety and speed.",
          ps: "متنونه د دننه کولو لپاره دوه ګوني نقلونه او اصلي متن لپاره یو ګوني نقلونه کاروي. ګټور میتودونه upcase، downcase، strip، length، include? او split دي.\n\nمتنونه په Ruby کې بدلېدونکي دي — هغه میتودونه چې په ! ختمېږي متن په ځای کې بدلوي، خو ساده میتودونه نوی بېرته ورکوي. کنګل شوي متن literalونه د خوندیتوب او چټکتیا لپاره عصري انتخاب دی.",
        },
        code: "greeting = \"  hello ruby  \"\nclean = greeting.strip\nputs clean.upcase\nputs clean.length\nputs clean.include?(\"ruby\")\nputs clean.split(\" \").inspect",
        output: "HELLO RUBY\n10\ntrue\n[\"hello\", \"ruby\"]",
        exercise: {
          en: "What is the difference between upcase and upcase! ?",
          ps: "د upcase او upcase! ترمنځ توپیر څه دی؟",
        },
        answer: {
          en: "upcase returns a new string; upcase! modifies the original in place.",
          ps: "upcase نوی متن بېرته ورکوي؛ upcase! اصلي په ځای کې بدلوي.",
        },
      },
      {
        slug: "numbers",
        title: { en: "Numbers", ps: "شمېرې" },
        body: {
          en: "Integers are whole numbers and Floats have decimals. Integer division truncates — 7 / 2 is 3 — while 7.0 / 2 is 3.5. The ** operator raises to a power, and % gives the remainder.\n\nUnderscores make big numbers readable: 1_000_000. Methods like even?, odd?, round, and to_f / to_i convert and inspect values.",
          ps: "Integer بشپړې شمېرې دي او Float لسیزې لري. د بشپړو شمېرو وېش لنډوي — 7 / 2 3 دی — خو 7.0 / 2 3.5 دی. ** عمل کوونکی ځواک ته لوړوي او % پاتې ورکوي.\n\nلاندې کرښې لویې شمېرې لوستل کېدونکې کوي: 1_000_000. میتودونه لکه even?، odd?، round او to_f / to_i ارزښتونه بدلوي او ګوري.",
        },
        code: "puts 7 / 2\nputs 7.0 / 2\nputs 2 ** 10\nputs 17 % 5\nputs 1_000_000 + 1\nputs 42.even?",
        output: "3\n3.5\n1024\n2\n1000001\ntrue",
        exercise: {
          en: "What does 9.7.round give, and what does \"42\".to_i + 8 give?",
          ps: "9.7.round څه ورکوي او \"42\".to_i + 8 څه ورکوي؟",
        },
        answer: {
          en: "10 and 50.",
          ps: "10 او 50.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: "Comparison uses ==, !=, <, >, <=, >=. The spaceship operator <=> returns -1, 0, or 1 and powers sorting. Logical operators are &&, ||, ! plus the lower-precedence and/or words.\n\nParallel assignment swaps values elegantly: a, b = b, a. The ||= operator assigns only when a variable is nil or false — perfect for defaults.",
          ps: "پرتله ==، !=، <، >، <=، >= کاروي. Spaceship عمل کوونکی <=> -1، 0 یا 1 بېرته ورکوي او ترتیب ځواک ورکوي. منطقي عمل کوونکي &&، ||، ! دي او ټیټ لومړیتوب and/or کلمې.\n\nموازي ټاکل ارزښتونه په ښکلي ډول بدلوي: a, b = b, a. ||= عمل کوونکی یوازې هغه وخت ټاکي چې متغیر nil یا false وي — د ډیفالټ لپاره مناسب.",
        },
        code: "a = 1\nb = 2\na, b = b, a\nputs \"#{a} #{b}\"\nputs 5 <=> 9\nname = nil\nname ||= \"Guest\"\nputs name",
        output: "2 1\n-1\nGuest",
        exercise: {
          en: "What does 9 <=> 9 return?",
          ps: "9 <=> 9 څه بېرته ورکوي؟",
        },
        answer: {
          en: "0, because the values are equal.",
          ps: "0، ځکه ارزښتونه برابر دي.",
        },
      },
      {
        slug: "case-expression",
        title: { en: "Case Expressions", ps: "Case څرګندونې" },
        body: {
          en: "case compares a value against when branches and returns the matching branch value, so it can assign directly to a variable. Branches accept several values and ranges.\n\ncase without a value tests conditions like a tidy if-elsif chain. An else branch catches everything remaining.",
          ps: "case ارزښت له when څانګو سره پرتله کوي او سمون لرونکې څانګې ارزښت بېرته ورکوي، نو مستقیم متغیر ته ټاکل کېدلی شي. څانګې څو ارزښتونه او رینجونه مني.\n\nبې ارزښته case شرطونه د منظم if-elsif ځنځیر په څېر ازمويي. Else څانګه هر پاتې څه نیسي.",
        },
        code: "score = 84\ngrade = case score\n        when 90..100 then \"Excellent\"\n        when 70...90 then \"Good\"\n        when 50...70 then \"Pass\"\n        else \"Try again\"\n        end\nputs grade",
        output: "Good",
        exercise: {
          en: "Write a case mapping day 6 or 7 to \"Weekend\".",
          ps: "case ولیکئ چې 6 یا 7 ورځ په \"Weekend\" بدله کړي.",
        },
        answer: {
          en: "case day when 6, 7 then \"Weekend\" else \"Weekday\" end",
          ps: "case day when 6, 7 then \"Weekend\" else \"Weekday\" end",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: "Arrays are ordered lists: [90, 85, 78]. Indices start at 0, negative indices count from the end, and methods like first, last, push (or <<), pop, and length cover daily work.\n\nArrays hold mixed types, though consistent types are clearer. map, select, and reject transform and filter without manual loops.",
          ps: "Arrayګانې ترتیب شوي listونه دي: [90, 85, 78]. شاخصونه له 0 پیلېږي، منفي شاخصونه له پای څخه شمېري او میتودونه لکه first، last، push (یا <<)، pop او length ورځنی کار پوښي.\n\nArrayګانې ګډ ډولونه ساتي، که څه هم ثابت ډولونه روښانه دي. map، select او reject له لاسي لوپونو پرته بدلوي او فلټر کوي.",
        },
        code: "marks = [90, 85, 78]\nmarks << 95\nputs marks.inspect\nputs marks.first\nputs marks.last\nputs marks.sum\nputs marks.sort.inspect",
        output: "[90, 85, 78, 95]\n90\n95\n348\n[78, 85, 90, 95]",
        exercise: {
          en: "Select marks of 85 or higher from marks.",
          ps: "له marks څخه 85 یا لوړې نمرې وټاکئ.",
        },
        answer: {
          en: "marks.select { |m| m >= 85 } gives [90, 85, 95].",
          ps: "marks.select { |m| m >= 85 } [90, 85, 95] ورکوي.",
        },
      },
      {
        slug: "hashes",
        title: { en: "Hashes", ps: "Hashونه" },
        body: {
          en: "A hash maps keys to values. Modern syntax uses symbols: { name: \"Sara\", score: 95 }. Access with hash[:name]; a missing key returns nil unless you set a default.\n\nfetch raises on missing keys when absence is an error. each_pair iterates keys and values together, and merge combines hashes.",
          ps: "Hash کیلي ګانې په ارزښتونو بدلوي. عصري نحو symbol کاروي: { name: \"Sara\", score: 95 }. په hash[:name] ورشئ؛ ورکه کیلي nil بېرته ورکوي تر څو ډیفالټ ونه ټاکئ.\n\nfetch په ورکو کیلي ګانو غورځوي کله چې نشتوالی تېروتنه وي. each_pair کیلي ګانې او ارزښتونه یوځای ګرځوي او merge hashونه یوځای کوي.",
        },
        code: "student = { name: \"Sara\", score: 95 }\nstudent[:city] = \"Kabul\"\nputs student[:name]\nputs student.fetch(:score)\nputs student.keys.inspect\nputs student[:missing].inspect",
        output: "Sara\n95\n[:name, :score, :city]\nnil",
        exercise: {
          en: "Merge { passed: true } into student and print the result.",
          ps: "{ passed: true } په student کې یوځای کړئ او پایله چاپ کړئ.",
        },
        answer: {
          en: "student.merge(passed: true) returns a new hash including passed: true.",
          ps: "student.merge(passed: true) نوی hash بېرته ورکوي چې passed: true لري.",
        },
      },
      {
        slug: "blocks",
        title: { en: "Blocks, Procs, and Lambdas", ps: "Block، Proc او Lambda" },
        body: {
          en: "A block is code passed to a method, written with { } or do...end. Methods run it with yield. each, map, and select all take blocks — this is the heart of Ruby style.\n\nA proc stores a block in a variable; a lambda is a stricter proc that checks argument counts. Blocks capture surrounding variables, forming closures.",
          ps: "Block هغه کوډ دی چې میتود ته ورکول کېږي، په { } یا do...end لیکل کېږي. میتودونه یې په yield چلوي. each، map او select ټول block اخلي — دا د Ruby بڼې زړه دی.\n\nProc block په متغیر کې ساتي؛ lambda سخت proc دی چې د دلیلونو شمېر ګوري. Blockونه شاوخوا متغیرونه نیسي او closure جوړوي.",
        },
        code: "def repeat(times)\n  times.times { |i| yield i + 1 }\nend\n\nrepeat(3) { |n| puts \"Round #{n}\" }\n\ndouble = ->(x) { x * 2 }\nputs double.call(21)",
        output: "Round 1\nRound 2\nRound 3\n42",
        exercise: {
          en: "Use map with a block to square [1, 2, 3].",
          ps: "map له block سره وکاروئ چې [1, 2, 3] مربع کړي.",
        },
        answer: {
          en: "[1, 2, 3].map { |n| n * n } gives [1, 4, 9].",
          ps: "[1, 2, 3].map { |n| n * n } [1, 4, 9] ورکوي.",
        },
      },
      {
        slug: "classes",
        title: { en: "Classes and Objects", ps: "کلاسونه او Objectونه" },
        body: {
          en: "A class defines objects with initialize as the constructor and instance variables starting with @. attr_accessor creates reader and writer methods; attr_reader makes read-only attributes.\n\nCreate objects with ClassName.new. Instance methods describe behaviour, and to_s customises how an object prints.",
          ps: "کلاس objectونه تعریفوي چې initialize constructor دی او instance متغیرونه په @ پیلېږي. attr_accessor لوستونکي او لیکونکي میتودونه جوړوي؛ attr_reader یوازې لوستل کېدونکې ځانګړتیاوې جوړوي.\n\nObjectونه په ClassName.new جوړ کړئ. Instance میتودونه چلند بیانوي او to_s دودیز کوي چې object څنګه چاپېږي.",
        },
        code: "class Student\n  attr_accessor :name, :score\n\n  def initialize(name, score)\n    @name = name\n    @score = score\n  end\n\n  def passed?\n    @score >= 50\n  end\nend\n\ns = Student.new(\"Ahmad\", 92)\nputs s.name\nputs s.passed?",
        output: "Ahmad\ntrue",
        exercise: {
          en: "Add a report method returning \"Name: score\".",
          ps: "report میتود ورزیات کړئ چې \"Name: score\" بېرته ورکړي.",
        },
        answer: {
          en: "def report; \"#{@name}: #{@score}\"; end",
          ps: "def report; \"#{@name}: #{@score}\"; end",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث" },
        body: {
          en: "A class inherits with < : class Teacher < Person. Subclasses reuse parent methods, override what differs, and call super to run the parent version.\n\nRuby has single inheritance; shared behaviour across unrelated classes belongs in modules. Every class ultimately descends from Object.",
          ps: "کلاس په < میراث اخلي: class Teacher < Person. فرعي کلاسونه د مور میتودونه بیا کاروي، هغه څه override کوي چې توپیر لري او super غواړي چې د مور بڼه وچلوي.\n\nRuby یو میراث لري؛ په بې اړیکې کلاسونو کې ګډ چلند په ماډیولونو پورې اړه لري. هر کلاس په پای کې له Object څخه راځي.",
        },
        code: "class Person\n  attr_reader :name\n  def initialize(name)\n    @name = name\n  end\n  def introduce\n    \"I am #{@name}\"\n  end\nend\n\nclass Teacher < Person\n  def introduce\n    \"#{super}, I teach Ruby\"\n  end\nend\n\nputs Teacher.new(\"Laila\").introduce",
        output: "I am Laila, I teach Ruby",
        exercise: {
          en: "What does super do inside Teacher#introduce?",
          ps: "super د Teacher#introduce دننه څه کوي؟",
        },
        answer: {
          en: "It calls Person#introduce and returns its string for reuse.",
          ps: "دا Person#introduce غواړي او متن یې د بیا کارولو لپاره بېرته ورکوي.",
        },
      },
      {
        slug: "modules",
        title: { en: "Modules and Mixins", ps: "ماډیولونه او Mixinونه" },
        body: {
          en: "Modules group methods and constants. include mixes instance methods into a class; extend adds them as class methods. Namespaces prevent name clashes between libraries.\n\nEnumerable and Comparable are famous built-in mixins: define each or <=> and gain dozens of methods. This composition beats deep inheritance trees.",
          ps: "ماډیولونه میتودونه او ثابتونه ډله کوي. include instance میتودونه په کلاس کې ګډوي؛ extend یې د کلاس میتودونو په توګه ورزیاتوي. Namespaceونه د کتابتونونو ترمنځ د نوم ټکر مخنیوی کوي.\n\nEnumerable او Comparable مشهور جوړ شوي mixinونه دي: each یا <=> تعریف کړئ او لسګونه میتودونه واخلئ. دا ترکیب ژور میراثي ونې ماتوي.",
        },
        code: "module Greetable\n  def greet\n    \"Hello, #{name}!\"\n  end\nend\n\nclass Student\n  include Greetable\n  attr_reader :name\n  def initialize(name)\n    @name = name\n  end\nend\n\nputs Student.new(\"Omar\").greet",
        output: "Hello, Omar!",
        exercise: {
          en: "Why use a module instead of a parent class for Greetable?",
          ps: "ولې د Greetable لپاره د مور کلاس پر ځای ماډیول وکاروئ؟",
        },
        answer: {
          en: "Any class can include it without being forced into one inheritance chain.",
          ps: "هر کلاس یې شاملولی شي پرته له دې چې په یوه میراثي ځنځیر کې اړ شي.",
        },
      },
      {
        slug: "symbols",
        title: { en: "Symbols", ps: "Symbolونه" },
        body: {
          en: "Symbols like :name are immutable, reusable identifiers — ideal hash keys and method names. The same symbol is always the same object, so comparisons are fast.\n\nConvert with to_sym and to_s. Use strings for text people read, symbols for labels your code uses.",
          ps: "Symbolونه لکه :name نه بدلېدونکي، بیا کارېدونکي پېژندونکي دي — مناسب hash کیلي ګانې او د میتود نومونه. هماغه symbol تل هماغه object دی، نو پرتلې چټکې دي.\n\nپه to_sym او to_s بدل کړئ. متنونه هغه متن لپاره وکاروئ چې خلک یې لولي، symbolونه هغه لیبلونو لپاره چې کوډ مو کاروي.",
        },
        code: "status = :active\nputs status\nputs status == :active\nputs :name.object_id == :name.object_id\nputs \"name\".to_sym.inspect",
        output: "active\ntrue\ntrue\n:name",
        exercise: {
          en: "When should a hash key be a symbol rather than a string?",
          ps: "کله باید hash کیلي symbol وي نه متن؟",
        },
        answer: {
          en: "For fixed labels your code controls, like :name or :score.",
          ps: "د ثابت لیبلونو لپاره چې کوډ مو کنټرولوي، لکه :name یا :score.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې" },
        body: {
          en: "begin/rescue/else/ensure handles errors: rescue catches specific exception classes, else runs on success, ensure always runs for cleanup. raise creates exceptions with a message.\n\nRescue the narrowest class you expect — rescuing everything hides bugs. Custom exceptions subclass StandardError.",
          ps: "begin/rescue/else/ensure تېروتنې سمبالوي: rescue ځانګړي استثنا کلاسونه نیسي، else په بریا چلېږي، ensure تل د پاکولو لپاره چلېږي. raise استثناوې له پیغام سره جوړوي.\n\nتر ټولو تنګ کلاس ونیسئ چې تمه یې لرئ — هر څه نیول تېروتنې پټوي. دودیز استثناوې StandardError فرعي کلاس کوي.",
        },
        code: "def divide(a, b)\n  raise ArgumentError, \"b cannot be zero\" if b.zero?\n  a.to_f / b\nend\n\nbegin\n  puts divide(10, 0)\nrescue ArgumentError => e\n  puts \"Problem: #{e.message}\"\nensure\n  puts \"Done\"\nend",
        output: "Problem: b cannot be zero\nDone",
        exercise: {
          en: "What does ensure guarantee?",
          ps: "ensure څه تضمین کوي؟",
        },
        answer: {
          en: "Its block runs whether the code succeeds, fails, or returns early.",
          ps: "بلاک یې چلېږي که کوډ بریالی شي، ناکام شي یا ژر بېرته راشي.",
        },
      },
      {
        slug: "files",
        title: { en: "Files", ps: "فایلونه" },
        body: {
          en: "File.write saves text, File.read loads it, and File.readlines returns an array of lines. The block form of File.open closes the file automatically when the block ends.\n\nCheck File.exist? before reading user-supplied paths, and rescue Errno::ENOENT for missing files. Dir.glob finds files by pattern.",
          ps: "File.write متن ساتي، File.read یې باروي او File.readlines د کرښو array بېرته ورکوي. د File.open بلاک بڼه فایل پخپله تړي کله چې بلاک ختم شي.\n\nد کارونکي ورکړل شویو لارو لوستلو مخکې File.exist? وګورئ او د ورکو فایلونو لپاره Errno::ENOENT ونیسئ. Dir.glob فایلونه په بڼه مومي.",
        },
        code: "File.write(\"notes.txt\", \"Learning Ruby\\nSecond line\\n\")\nlines = File.readlines(\"notes.txt\", chomp: true)\nputs lines.inspect\nputs File.exist?(\"notes.txt\")",
        output: "[\"Learning Ruby\", \"Second line\"]\ntrue",
        exercise: {
          en: "Append a line to notes.txt with File.open in \"a\" mode.",
          ps: "په File.open په \"a\" حالت کې notes.txt ته کرښه ورزیاته کړئ.",
        },
        answer: {
          en: "File.open(\"notes.txt\", \"a\") { |f| f.puts \"Third line\" }",
          ps: "File.open(\"notes.txt\", \"a\") { |f| f.puts \"Third line\" }",
        },
      },
      {
        slug: "regex",
        title: { en: "Regular Expressions", ps: "منظمې څرګندونې" },
        body: {
          en: "Regular expressions match text patterns between slashes: /\\d+/ finds digits. match? tests, scan collects all matches, and gsub replaces using patterns or captured groups.\n\nAnchors ^ and $ match line starts and ends; \\A and \\z match the whole string. Keep patterns readable — complex regex deserves a comment and tests.",
          ps: "منظمې څرګندونې د متن بڼې د سلېشونو ترمنځ سمون کوي: /\\d+/ شمېرې مومي. match? ازمويي، scan ټول سمونونه راټولوي او gsub په بڼو یا نیول شویو ډلو بدلوي.\n\nلنگرونه ^ او $ د کرښې پیل او پای سمون کوي؛ \\A او \\z ټول متن سمون کوي. بڼې لوستل کېدونکې وساتئ — پېچلې regex تبصرې او ازمېښتونو مستحقه ده.",
        },
        code: "text = \"Order 42 costs 1500 AFN\"\nputs text.scan(/\\d+/).inspect\nputs text.match?(/Order/)\nputs text.gsub(/\\d+/, \"#\")\nemail = \"sara@example.com\"\nputs email.match?(/\\A[^@\\s]+@[^@\\s]+\\.[^@\\s]+\\z/)",
        output: "[\"42\", \"1500\"]\ntrue\nOrder # costs # AFN\ntrue",
        exercise: {
          en: "Extract all words starting with a capital letter from \"Kabul and Herat\".",
          ps: "له \"Kabul and Herat\" څخه ټولې هغه کلمې راوباسئ چې په لوی توري پیلېږي.",
        },
        answer: {
          en: "\"Kabul and Herat\".scan(/[A-Z][a-z]+/) gives [\"Kabul\", \"Herat\"].",
          ps: "\"Kabul and Herat\".scan(/[A-Z][a-z]+/) [\"Kabul\", \"Herat\"] ورکوي.",
        },
      },
      {
        slug: "gems-concept",
        title: { en: "Gems and Bundler", ps: "Gemونه او Bundler" },
        body: {
          en: "Gems are Ruby libraries packaged for sharing. gem install adds one globally; real projects list dependencies in a Gemfile and Bundler installs exact versions with bundle install, recording them in Gemfile.lock.\n\nRequire gems in code with require \"json\" style lines. Check a gem's maintenance and popularity before depending on it.",
          ps: "Gemونه د شریکولو لپاره بسته شوي Ruby کتابتونونه دي. gem install یو په نړیوال ډول ورزیاتوي؛ ریښتینې پروژې تړاوونه په Gemfile کې ښيي او Bundler دقیقې نسخې په bundle install نصبوي او په Gemfile.lock کې یې ثبتوي.\n\nGemونه په کوډ کې په require \"json\" بڼې کرښو راوړئ. له تکیه کولو مخکې د gem ساتنه او شهرت وګورئ.",
        },
        code: "# Gemfile\nsource \"https://rubygems.org\"\ngem \"sinatra\"\n\n# Then run: bundle install\nputs \"Dependencies declared in Gemfile\"",
        output: "Dependencies declared in Gemfile",
        exercise: {
          en: "What does Gemfile.lock guarantee?",
          ps: "Gemfile.lock څه تضمین کوي؟",
        },
        answer: {
          en: "Every machine installs the exact same gem versions.",
          ps: "هر ماشین دقیقاً هماغه gem نسخې نصبوي.",
        },
      },
      {
        slug: "iterators",
        title: { en: "Iterators", ps: "Iteratorونه" },
        body: {
          en: "each visits every element, each_with_index adds positions, and times repeats an action. map transforms, select filters, reduce folds values into one result.\n\nThese methods return the collection or a new one, chaining naturally. Prefer iterators over while loops with manual counters — intent is clearer.",
          ps: "each هر توکی ګوري، each_with_index ځایونه ورزیاتوي او times عمل تکراروي. map بدلوي، select فلټر کوي، reduce ارزښتونه په یوه پایله کې رانغاړي.\n\nدا میتودونه ټولګه یا نوې بېرته ورکوي او په طبیعي ډول ځنځیر کېږي. Iteratorونه په لاسي شمېرونکو while لوپونو غوره کړئ — موخه روښانه ده.",
        },
        code: "cities = [\"Kabul\", \"Herat\", \"Kandahar\"]\ncities.each_with_index do |city, index|\n  puts \"#{index + 1}. #{city}\"\nend\ntotal = [10, 20, 30].reduce(0) { |sum, n| sum + n }\nputs \"Total: #{total}\"",
        output: "1. Kabul\n2. Herat\n3. Kandahar\nTotal: 60",
        exercise: {
          en: "Use reduce to multiply [2, 3, 4].",
          ps: "reduce وکاروئ چې [2, 3, 4] ضرب کړي.",
        },
        answer: {
          en: "[2, 3, 4].reduce(1) { |product, n| product * n } gives 24.",
          ps: "[2, 3, 4].reduce(1) { |product, n| product * n } 24 ورکوي.",
        },
      },
      {
        slug: "ranges",
        title: { en: "Ranges", ps: "رینجونه" },
        body: {
          en: "Ranges use .. for inclusive ends and ... for exclusive: (1..5) includes 5, (1...5) stops at 4. Ranges work in case branches, loops, and array slicing.\n\nto_a converts a range to an array, and step skips values. Character ranges like (\"a\"..\"e\") iterate letters.",
          ps: "رینجونه .. د شامل پای لپاره او ... د ځانګړي لپاره کاروي: (1..5) 5 شاملوي، (1...5) په 4 درېږي. رینجونه په case څانګو، لوپونو او array پرې کولو کې کار کوي.\n\nto_a رینج په array بدلوي او step ارزښتونه پرېږدي. د کرکټر رینجونه لکه (\"a\"..\"e\") توري ګرځوي.",
        },
        code: "puts (1..5).to_a.inspect\nputs (1...5).to_a.inspect\n(2..10).step(2) { |n| print \"#{n} \" }\nputs\nputs (70...90).include?(84)",
        output: "[1, 2, 3, 4, 5]\n[1, 2, 3, 4]\n2 4 6 8 10 \ntrue",
        exercise: {
          en: "Print letters from \"a\" to \"d\" using a range.",
          ps: "توري له \"a\" څخه تر \"d\" پورې د رینج په مرسته چاپ کړئ.",
        },
        answer: {
          en: "(\"a\"..\"d\").each { |letter| puts letter }",
          ps: "(\"a\"..\"d\").each { |letter| puts letter }",
        },
      },
      {
        slug: "string-methods",
        title: { en: "More String Methods", ps: "نور د متن میتودونه" },
        body: {
          en: "split breaks text into arrays, join reassembles them, and chars lists characters. sub replaces the first match; gsub replaces all. center, ljust, and rjust pad text for tidy tables.\n\nThe % format operator and sprintf build aligned output. Freeze strings you treat as constants to catch accidental mutation.",
          ps: "split متن په arrayونو وېشي، join یې بیا یوځای کوي او chars کرکټرونه ښيي. sub لومړی سمون بدلوي؛ gsub ټول بدلوي. center، ljust او rjust متن د منظم جدولونو لپاره ډکوي.\n\n% بڼې عمل کوونکی او sprintf سمون لرونکې پایله جوړوي. هغه متنونه کنګل کړئ چې ثابت ګڼئ څو ناڅاپي بدلون ونیسئ.",
        },
        code: "words = \"ruby is fun\".split(\" \")\nputs words.inspect\nputs words.join(\"-\")\nputs \"hello\".chars.inspect\nputs \"aaa\".gsub(\"a\", \"b\")\nputs \"Kabul\".center(11, \"*\")",
        output: "[\"ruby\", \"is\", \"fun\"]\nruby-is-fun\n[\"h\", \"e\", \"l\", \"l\", \"o\"]\nbbb\n***Kabul***",
        exercise: {
          en: "Replace only the first \"a\" in \"banana\" with \"o\".",
          ps: "په \"banana\" کې یوازې لومړی \"a\" په \"o\" بدل کړئ.",
        },
        answer: {
          en: "\"banana\".sub(\"a\", \"o\") gives \"bonana\".",
          ps: "\"banana\".sub(\"a\", \"o\") \"bonana\" ورکوي.",
        },
      },
      {
        slug: "array-methods",
        title: { en: "More Array Methods", ps: "نور د Array میتودونه" },
        body: {
          en: "uniq removes duplicates, compact drops nil values, flatten unwraps nested arrays, and zip pairs elements from several arrays. sort_by orders by a computed key, like word length.\n\nmin, max, sum, and count answer questions without loops. Methods ending in ! modify in place and return nil when nothing changed — a classic gotcha.",
          ps: "uniq تکرارونه لرې کوي، compact nil ارزښتونه غورځوي، flatten ځای پر ځای arrayونه خلاصوي او zip له څو arrayونو توکي جوړه کوي. sort_by په حساب شوې کیلي ترتیبوي، لکه د کلمې اوږدوالی.\n\nmin، max، sum او count له لوپونو پرته پوښتنو ته ځواب ورکوي. هغه میتودونه چې په ! ختمېږي په ځای کې بدلوي او nil بېرته ورکوي کله چې هېڅ بدل نه شي — کلاسیک دام.",
        },
        code: "values = [3, 1, 3, nil, 2]\nputs values.compact.uniq.sort.inspect\nwords = [\"banana\", \"fig\", \"apple\"]\nputs words.sort_by { |w| w.length }.inspect\nputs [[1, 2], [3, 4]].flatten.inspect",
        output: "[1, 2, 3]\n[\"fig\", \"apple\", \"banana\"]\n[1, 2, 3, 4]",
        exercise: {
          en: "Zip [\"a\", \"b\"] with [1, 2] and print the result.",
          ps: "[\"a\", \"b\"] له [1, 2] سره zip کړئ او پایله چاپ کړئ.",
        },
        answer: {
          en: "[\"a\", \"b\"].zip([1, 2]) gives [[\"a\", 1], [\"b\", 2]].",
          ps: "[\"a\", \"b\"].zip([1, 2]) [[\"a\", 1], [\"b\", 2]] ورکوي.",
        },
      },
      {
        slug: "hash-methods",
        title: { en: "More Hash Methods", ps: "نور د Hash میتودونه" },
        body: {
          en: "keys and values list each side, transform_values maps every value, and select/reject filter pairs. dig reaches into nested hashes safely, returning nil instead of crashing.\n\nHash.new(0) sets a default for missing keys — the counting pattern. each_pair and map over pairs build new structures.",
          ps: "keys او values هر اړخ ښيي، transform_values هر ارزښت بدلوي او select/reject جوړې فلټر کوي. dig ځای پر ځای hashونو ته په خوندي ډول رسېږي او د غورځېدو پر ځای nil بېرته ورکوي.\n\nHash.new(0) د ورکو کیلي ګانو لپاره ډیفالټ ټاکي — د شمېرلو بڼه. each_pair او په جوړو map نوي جوړښتونه جوړوي.",
        },
        code: "scores = { java: 90, ruby: 95, go: 85 }\nputs scores.transform_values { |v| v + 5 }.inspect\nbest = scores.select { |_k, v| v >= 90 }\nputs best.keys.inspect\nnested = { student: { name: \"Sara\" } }\nputs nested.dig(:student, :name)",
        output: "{:java=>95, :ruby=>100, :go=>90}\n[:java, :ruby]\nSara",
        exercise: {
          en: "Count letters in \"ruby\" using Hash.new(0).",
          ps: "په \"ruby\" کې توري په Hash.new(0) وشمېرئ.",
        },
        answer: {
          en: "counts = Hash.new(0); \"ruby\".each_char { |c| counts[c] += 1 }",
          ps: "counts = Hash.new(0); \"ruby\".each_char { |c| counts[c] += 1 }",
        },
      },
      {
        slug: "attr-accessor",
        title: { en: "attr_accessor in Depth", ps: "attr_accessor په ژوره توګه" },
        body: {
          en: "attr_reader defines getters, attr_writer defines setters, and attr_accessor defines both. They replace boilerplate methods that simply expose instance variables.\n\nAdd validation by writing a custom setter instead: def score=(value) with checks. Keep attributes private by default and expose only what callers need.",
          ps: "attr_reader اخیستونکي تعریفوي، attr_writer ټاکونکي تعریفوي او attr_accessor دواړه تعریفوي. دوی هغه تکراري میتودونه بدلوي چې په ساده ډول instance متغیرونه ښيي.\n\nتایید د دودیز ټاکونکي په لیکلو ورزیات کړئ: def score=(value) له کتنو سره. ځانګړتیاوې په ډیفالټ خصوصي وساتئ او یوازې هغه څه ښکاره کړئ چې زنګ وهونکي ورته اړتیا لري.",
        },
        code: "class Student\n  attr_reader :name\n  attr_reader :score\n\n  def initialize(name)\n    @name = name\n    @score = 0\n  end\n\n  def score=(value)\n    raise ArgumentError, \"score must be 0..100\" unless (0..100).include?(value)\n    @score = value\n  end\nend\n\ns = Student.new(\"Sara\")\ns.score = 95\nputs \"#{s.name}: #{s.score}\"",
        output: "Sara: 95",
        exercise: {
          en: "What happens when s.score = 150 runs?",
          ps: "څه پېښېږي کله چې s.score = 150 وچلېږي؟",
        },
        answer: {
          en: "The custom setter raises ArgumentError and the score stays unchanged.",
          ps: "دودیز ټاکونکی ArgumentError غورځوي او نمره نه بدلېږي.",
        },
      },
      {
        slug: "self-keyword",
        title: { en: "The self Keyword", ps: "self کلیمه" },
        body: {
          en: "Inside an instance method, self is the current object. Class methods are defined with def self.name and called on the class itself — factories and finders live there.\n\nUse self. when assigning through a setter inside the class, or Ruby creates a local variable instead. Class instance variables (@count on the class) track shared state.",
          ps: "د instance میتود دننه، self اوسنی object دی. د کلاس میتودونه په def self.name تعریفېږي او پخپله په کلاس غوښتل کېږي — فابریکې او موندونکي هلته وي.\n\nکله چې د کلاس دننه د ټاکونکي له لارې ټاکئ self. وکاروئ، کنه Ruby ځایي متغیر جوړوي. د کلاس instance متغیرونه (په کلاس @count) ګډ حالت تعقیبوي.",
        },
        code: "class Student\n  @count = 0\n\n  def self.count\n    @count\n  end\n\n  def self.register\n    @count += 1\n  end\n\n  def initialize(name)\n    @name = name\n    self.class.register\n  end\nend\n\nStudent.new(\"Ahmad\")\nStudent.new(\"Laila\")\nputs Student.count",
        output: "2",
        exercise: {
          en: "Why is count a class method rather than an instance method?",
          ps: "ولې count د کلاس میتود دی نه instance میتود؟",
        },
        answer: {
          en: "It describes all students together, not one particular student.",
          ps: "دا ټول زده کوونکي یوځای بیانوي، نه یو ځانګړی زده کوونکی.",
        },
      },
      {
        slug: "testing-concept",
        title: { en: "Testing with Minitest", ps: "په Minitest ازمېښت" },
        body: {
          en: "Minitest ships with Ruby. Test classes inherit Minitest::Test, methods start with test_, and assertions like assert_equal check results. Run a file directly with ruby test_student.rb.\n\nWrite tests for the happy path and the error path. Fast, focused tests let you refactor with confidence.",
          ps: "Minitest له Ruby سره راځي. د ازمېښت کلاسونه Minitest::Test میراث اخلي، میتودونه په test_ پیلېږي او تاییدونه لکه assert_equal پایلې ګوري. فایل مستقیم په ruby test_student.rb وچلوئ.\n\nد خوشحالې لارې او تېروتنې لارې لپاره ازمېښتونه ولیکئ. چټک، متمرکز ازمېښتونه تاسو ته اجازه درکوي چې په باور بدلون وکړئ.",
        },
        code: "require \"minitest/autorun\"\n\ndef add(a, b)\n  a + b\nend\n\nclass TestAdd < Minitest::Test\n  def test_adds_numbers\n    assert_equal 5, add(2, 3)\n  end\nend",
        output: "1 runs, 1 assertions, 0 failures",
        exercise: {
          en: "Add a test that add(-1, 1) equals 0.",
          ps: "ازمېښت ورزیات کړئ چې add(-1, 1) له 0 سره برابر دی.",
        },
        answer: {
          en: "def test_adds_negatives; assert_equal 0, add(-1, 1); end",
          ps: "def test_adds_negatives; assert_equal 0, add(-1, 1); end",
        },
      },
      {
        slug: "mini-project",
        title: { en: "Project: Grade Manager", ps: "پروژه: د نمرو مدیر" },
        body: {
          en: "Build a grade manager: a Student class with validated score, an array of students, iterator methods for average and top student, and a case-based letter grade.\n\nSave a report to a file and add Minitest tests. You have now used classes, blocks, hashes, files, and exceptions together — real Ruby.",
          ps: "د نمرو مدیر جوړ کړئ: Student کلاس له تایید شوې نمرې سره، د زده کوونکو array، د اوسط او غوره زده کوونکي لپاره iterator میتودونه او په case بنسټ لیک درجه.\n\nراپور په فایل کې وساتئ او Minitest ازمېښتونه ورزیات کړئ. تاسو اوس کلاسونه، block، hash، فایلونه او استثناوې یوځای کارولي — ریښتینی Ruby.",
        },
        code: "Student = Struct.new(:name, :score)\nstudents = [\n  Student.new(\"Ahmad\", 92),\n  Student.new(\"Laila\", 85),\n  Student.new(\"Omar\", 47)\n]\naverage = students.sum(&:score).to_f / students.size\ntop = students.max_by(&:score)\nputs \"Average: #{average.round(1)}\"\nputs \"Top: #{top.name}\"\nputs \"Passing: #{students.count { |s| s.score >= 50 }}\"",
        output: "Average: 74.7\nTop: Ahmad\nPassing: 2",
        exercise: {
          en: "Print names of students scoring below 50.",
          ps: "د هغو زده کوونکو نومونه چاپ کړئ چې له 50 څخه کمې نمرې لري.",
        },
        answer: {
          en: "students.select { |s| s.score < 50 }.each { |s| puts s.name }",
          ps: "students.select { |s| s.score < 50 }.each { |s| puts s.name }",
        },
      },
    ],
  },
];
