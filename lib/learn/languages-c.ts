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
    ],
  },
];
