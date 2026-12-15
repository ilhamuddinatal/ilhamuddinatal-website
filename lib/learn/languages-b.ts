import type { Language } from "./types";

export const languagesB: Language[] = [
  {
    slug: "c",
    name: "C",
    tagline: {
      en: "The foundation of modern programming — fast, small, and close to the machine.",
      ps: "د عصري پروګرامینګ بنسټ — چټک، کوچنی او ماشین ته نږدې ژبه.",
    },
    color: "#a8b9cc",
    category: "systems",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to C", ps: "C ژبې ته پېژندنه" },
        body: {
          en: `C is a general-purpose programming language created in the early 1970s. It is still used today for operating systems, embedded devices, compilers, and programs where speed and control over memory matter most. Many newer languages borrowed their syntax from C, so learning it makes other languages easier to read.

A C program is compiled: a compiler translates your source code into machine code before it runs. That is one reason C programs are fast.

- C is case-sensitive: main and Main are different.
- Every C program starts running from the main function.
- Tip: learn C slowly and type every example yourself instead of only reading it.`,
          ps: `C یوه عمومي پروګرامینګ ژبه ده چې د ۱۹۷۰مو کلونو په پیل کې جوړه شوه. نن هم د عملیاتي سیسټمونو، کوچنیو وسایلو، کمپایلرونو او هغو پروګرامونو لپاره کارېږي چې چټکتیا او پر حافظې کنټرول پکې مهم وي. ډېرو نویو ژبو خپل سینټکس له C څخه اخیستی، نو د C زده کړه نورې ژبې اسانوي.

د C پروګرام کمپایل کېږي: کمپایلر ستاسو کوډ له چلېدو مخکې په ماشین کوډ بدلوي. همدا یې د چټکتیا یو لامل دی.

- C کې لوی او واړه توري توپیر لري: main او Main یو نه دي.
- هر C پروګرام له main فنکشن څخه پیلېږي.
- لارښوونه: C ورو ورو زده کړئ او هر مثال پخپله ټایپ کړئ، یوازې یې مه لولئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    printf("Welcome to ATAL CODE ACADEMY\\n");
    return 0;
}`,
        output: `Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Change the message so the program prints your own name instead.",
          ps: "پیغام بدل کړئ تر څو پروګرام ستاسو خپل نوم چاپ کړي.",
        },
        answer: {
          en: `Replace the text inside the quotes, for example: printf("My name is Ahmad\\n");`,
          ps: `د کوټونو دننه متن بدل کړئ، د بېلګې په توګه: printf("My name is Ahmad\\n");`,
        },
      },
      {
        slug: "syntax",
        title: { en: "C Syntax", ps: "د C سینټکس" },
        body: {
          en: `Syntax means the rules for writing valid C code. The line #include <stdio.h> gives your program access to input and output tools such as printf. The main function is where execution begins, and its statements sit between curly braces { }.

Most statements in C end with a semicolon (;). Forgetting it is the most common beginner error, and the compiler usually points to the next line, which can be confusing.

- Braces { } group statements into a block.
- // starts a comment that the compiler ignores.
- Tip: when you open a brace, immediately type its closing brace, then write inside.`,
          ps: `سینټکس یعنې د سم C کوډ لیکلو قواعد. کرښه #include <stdio.h> ستاسو پروګرام ته د انپټ او آوټپټ وسایل لکه printf ورکوي. main فنکشن هغه ځای دی چې پروګرام ترې پیلېږي او جملې یې د { } قوسونو ترمنځ وي.

په C کې ډېرې جملې په سېمي کولن (;) پای ته رسېږي. د دې هېرول تر ټولو عام تېروتنه ده او کمپایلر اکثره بلې کرښې ته اشاره کوي.

- { } قوسونه جملې په یوه بلاک کې راټولوي.
- // تبصره پیلوي چې کمپایلر یې له پامه غورځوي.
- لارښوونه: کله چې قوس پرانیزئ، سمدستي یې تړونکی قوس ولیکئ، بیا دننه کوډ ولیکئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    // This is a comment
    printf("Learning C step by step\\n");
    printf("Every statement ends with ;\\n");
    return 0;
}`,
        output: `Learning C step by step
Every statement ends with ;`,
        exercise: {
          en: "What happens if you remove the semicolon after the first printf?",
          ps: "که د لومړي printf وروسته سېمي کولن لرې کړئ، څه به وشي؟",
        },
        answer: {
          en: "The compiler reports an error because the statement is not finished.",
          ps: "کمپایلر به تېروتنه وښيي ځکه جمله نه ده بشپړه شوې.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables and Data Types", ps: "متغیرونه او د معلوماتو ډولونه" },
        body: {
          en: `A variable is a named place in memory where you store a value. In C you must declare the type of a variable before using it, for example int for whole numbers, double for decimal numbers, and char for a single character.

When printing, printf uses format specifiers that must match the type: %d for int, %f for double, and %c for char. A mismatch can print strange values.

- Give variables clear names like studentAge, not x1.
- A variable name cannot start with a digit.
- Tip: initialize a variable when you declare it, so it never holds a random value.`,
          ps: `متغیر په حافظه کې یو نومول شوی ځای دی چې ارزښت پکې ساتئ. په C کې باید له کارولو مخکې د متغیر ډول اعلان کړئ، لکه int د بشپړو شمېرو لپاره، double د اعشاري شمېرو لپاره او char د یوه توري لپاره.

د چاپ پر مهال printf د ډول سره سم نښې کاروي: %d د int لپاره، %f د double لپاره او %c د char لپاره. که نښه سمه نه وي، عجیب ارزښتونه چاپېدلی شي.

- متغیرونو ته روښانه نومونه ورکړئ لکه studentAge، نه x1.
- د متغیر نوم په شمېره نه شي پیلېدلی.
- لارښوونه: متغیر د اعلان پر مهال لومړنی ارزښت ورکړئ تر څو تصادفي ارزښت ونه لري.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int age = 20;
    double score = 87.5;
    char grade = 'B';

    printf("Age: %d\\n", age);
    printf("Score: %.1f\\n", score);
    printf("Grade: %c\\n", grade);
    return 0;
}`,
        output: `Age: 20
Score: 87.5
Grade: B`,
        exercise: {
          en: "Declare an int variable called lessons with the value 6 and print it.",
          ps: "یو int متغیر د lessons په نوم جوړ کړئ چې ارزښت یې 6 وي او چاپ یې کړئ.",
        },
        answer: {
          en: `int lessons = 6; then printf("%d\\n", lessons);`,
          ps: `int lessons = 6; بیا printf("%d\\n", lessons);`,
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions with if and else", ps: "شرطونه د if او else سره" },
        body: {
          en: `Conditions let a program make decisions. An if statement runs its block only when the condition inside the parentheses is true. If it is false, the else block runs instead. You can chain several checks with else if.

Comparison operators include == (equal), != (not equal), <, >, <= and >=. Be careful: a single = assigns a value, while == compares two values. Mixing them up is a classic C mistake.

- Combine conditions with && (and) and || (or).
- Tip: put the most common case first when you chain else if checks.`,
          ps: `شرطونه پروګرام ته د پرېکړې کولو وړتیا ورکوي. if جمله خپل بلاک یوازې هغه وخت چلوي چې په قوسونو کې شرط سم وي. که ناسم وي، else بلاک چلېږي. څو شرطونه د else if په واسطه سره نښلولای شئ.

د پرتلې نښې دا دي: == (برابر)، != (نه برابر)، <، >، <= او >=. پام کوئ: یوازې = ارزښت ورکوي، خو == دوه ارزښتونه پرتله کوي. د دې ګډول په C کې یوه مشهوره تېروتنه ده.

- شرطونه د && (او) او || (یا) په واسطه یوځای کړئ.
- لارښوونه: کله چې else if شرطونه نښلوئ، تر ټولو عام حالت لومړی کېږدئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int score = 72;

    if (score >= 90) {
        printf("Excellent\\n");
    } else if (score >= 50) {
        printf("Passed\\n");
    } else {
        printf("Try again\\n");
    }
    return 0;
}`,
        output: `Passed`,
        exercise: {
          en: "What does the program print if score is changed to 95?",
          ps: "که score په 95 بدل شي، پروګرام به څه چاپ کړي؟",
        },
        answer: {
          en: "It prints Excellent, because 95 >= 90 is true.",
          ps: "Excellent به چاپ کړي، ځکه 95 >= 90 سم دی.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops in C", ps: "په C کې لوپونه" },
        body: {
          en: `A loop repeats a block of code. The for loop is ideal when you know how many times to repeat: it has a start value, a condition, and an update step, all in one line. The while loop repeats as long as its condition stays true.

Every loop needs a way to finish. If the condition never becomes false, the program runs forever — this is called an infinite loop.

- Use break to leave a loop early.
- Use continue to skip to the next round.
- Tip: print the loop counter while testing, so you can see each round.`,
          ps: `لوپ د کوډ یو بلاک بیا بیا چلوي. for لوپ هغه وخت ښه دی چې پوهېږئ څو ځله تکرار پکار دی: پیل ارزښت، شرط او د بدلون ګام یې په یوه کرښه کې وي. while لوپ تر هغه چلېږي چې شرط یې سم وي.

هر لوپ باید د پای لاره ولري. که شرط هېڅکله ناسم نه شي، پروګرام به تل چلېږي — دې ته بې پایه لوپ وايي.

- د لوپ ژر پرېښودو لپاره break وکاروئ.
- بل پړاو ته د تګ لپاره continue وکاروئ.
- لارښوونه: د ازموینې پر مهال د لوپ شمېرونکی چاپ کړئ تر څو هر پړاو ووینئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 4; i++) {
        printf("Lesson %d\\n", i);
    }
    return 0;
}`,
        output: `Lesson 1
Lesson 2
Lesson 3
Lesson 4`,
        exercise: {
          en: "Change the loop so it prints Lesson 1 to Lesson 10.",
          ps: "لوپ بدل کړئ تر څو له Lesson 1 څخه تر Lesson 10 پورې چاپ کړي.",
        },
        answer: {
          en: "Change the condition to i <= 10.",
          ps: "شرط په i <= 10 بدل کړئ.",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions in C", ps: "په C کې فنکشنونه" },
        body: {
          en: `A function is a named block of code that does one job and can be reused many times. You define it once, then call it whenever you need it. Functions can receive inputs called parameters and can send back a result with return.

Breaking a program into small functions makes it easier to read, test, and fix. If a function is defined below main, declare its prototype above main so the compiler knows about it.

- The word before the function name is the return type.
- void means the function returns nothing.
- Tip: name functions with verbs, like calculateTotal or printReport.`,
          ps: `فنکشن د کوډ یو نومول شوی بلاک دی چې یو کار کوي او څو ځله کارېدلی شي. یو ځل یې تعریفوئ او هر وخت چې اړتیا وي، رابولئ یې. فنکشنونه دننه ارزښتونه اخیستلی شي چې پارامیټرونه ورته وايي او پایله د return په واسطه بېرته لېږلی شي.

پروګرام په کوچنیو فنکشنونو وېشل یې لوستل، ازموینه او سمول اسانوي. که فنکشن له main څخه لاندې تعریف شوی وي، پروټوټایپ یې له main څخه پورته اعلان کړئ تر څو کمپایلر یې وپېژني.

- د فنکشن له نوم مخکې کلمه یې د بېرته راګرځېدو ډول دی.
- void یعنې فنکشن هېڅ نه راګرځوي.
- لارښوونه: فنکشنونو ته د فعل نومونه ورکړئ، لکه calculateTotal یا printReport.`,
        },
        code: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int result = add(7, 5);
    printf("Sum: %d\\n", result);
    return 0;
}`,
        output: `Sum: 12`,
        exercise: {
          en: "Write a function multiply that returns the product of two int values.",
          ps: "یو فنکشن multiply ولیکئ چې د دوو int ارزښتونو ضرب بېرته راګرځوي.",
        },
        answer: {
          en: "int multiply(int a, int b) { return a * b; }",
          ps: "int multiply(int a, int b) { return a * b; }",
        },
      },
    ],
  },
  {
    slug: "cpp",
    name: "C++",
    tagline: {
      en: "Powerful and fast — C with classes, objects, and a rich standard library.",
      ps: "ځواکمنه او چټکه ژبه — C له کلاسونو، ابجیکټونو او بډای سټنډرډ لایبرېرۍ سره.",
    },
    color: "#00599c",
    category: "systems",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to C++", ps: "C++ ته پېژندنه" },
        body: {
          en: `C++ grew out of C and added classes and objects, so you can organize large programs around real things like students, bank accounts, or game characters. It is used in games, browsers, trading systems, and desktop software where performance matters.

Like C, C++ is compiled to machine code. It also has a large standard library with ready-made tools for text, lists, and files.

- C++ keeps almost all of C, so C knowledge still helps.
- Programs start from the main function.
- Tip: use modern C++ features like std::string instead of old C-style text handling.`,
          ps: `C++ له C څخه رامنځته شوه او کلاسونه او ابجیکټونه یې ورزیات کړل، نو لوی پروګرامونه د واقعي شیانو لکه زده کوونکو، بانکي حسابونو یا د لوبې کرکټرونو په شاوخوا تنظیمولای شئ. دا په لوبو، براوزرونو، سوداګریزو سیسټمونو او ډېسکټاپ سافټویر کې کارېږي چېرته چې چټکتیا مهمه وي.

د C په څېر C++ هم په ماشین کوډ کمپایل کېږي. لویه سټنډرډ لایبرېري هم لري چې د متن، لېسټونو او فایلونو لپاره چمتو وسایل لري.

- C++ تقریباً ټول C ساتي، نو د C پوهه لا هم ګټوره ده.
- پروګرامونه له main فنکشن څخه پیلېږي.
- لارښوونه: د زاړه C ډول متن پر ځای عصري وسایل لکه std::string وکاروئ.`,
        },
        code: `#include <iostream>

int main() {
    std::cout << "Welcome to ATAL CODE ACADEMY" << std::endl;
    return 0;
}`,
        output: `Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Add a second line that prints the name of your city.",
          ps: "دوهمه کرښه ورزیاته کړئ چې ستاسو د ښار نوم چاپ کړي.",
        },
        answer: {
          en: `Add: std::cout << "Kabul" << std::endl; before return 0;`,
          ps: `له return 0; مخکې ورزیاته کړئ: std::cout << "Kabul" << std::endl;`,
        },
      },
      {
        slug: "syntax",
        title: { en: "C++ Syntax", ps: "د C++ سینټکس" },
        body: {
          en: `The line #include <iostream> brings in tools for input and output. std::cout prints to the screen, and the << operator sends values to it. std::endl ends the line and moves to a new one.

Statements end with a semicolon, and blocks of code sit between curly braces. The std:: prefix shows that cout belongs to the standard library namespace.

- // starts a one-line comment.
- C++ is case-sensitive, like C.
- Tip: keep indentation consistent so nested blocks are easy to follow.`,
          ps: `کرښه #include <iostream> د انپټ او آوټپټ وسایل راوړي. std::cout په سکرین چاپ کوي او << نښه ارزښتونه ورلېږي. std::endl کرښه پای ته رسوي او نوې کرښې ته ځي.

جملې په سېمي کولن پای ته رسېږي او د کوډ بلاکونه د قوسونو ترمنځ وي. std:: مختاړی ښيي چې cout د سټنډرډ لایبرېرۍ پورې اړه لري.

- // د یوې کرښې تبصره پیلوي.
- C++ کې هم لوی او واړه توري توپیر لري.
- لارښوونه: انډېنټېشن یو شان وساتئ تر څو دننه بلاکونه په اسانۍ تعقیب شي.`,
        },
        code: `#include <iostream>

int main() {
    // Print two lines
    std::cout << "C++ is powerful" << std::endl;
    std::cout << "Practice makes it easy" << std::endl;
    return 0;
}`,
        output: `C++ is powerful
Practice makes it easy`,
        exercise: {
          en: "What does std::endl do in this program?",
          ps: "په دې پروګرام کې std::endl څه کوي؟",
        },
        answer: {
          en: "It ends the current line so the next output starts on a new line.",
          ps: "اوسنۍ کرښه پای ته رسوي تر څو راتلونکی آوټپټ په نوې کرښه پیل شي.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables and Types", ps: "متغیرونه او ډولونه" },
        body: {
          en: `Variables store values, and in C++ each variable has a type. Common types are int for whole numbers, double for decimals, bool for true or false, char for one character, and std::string for text.

You can also let the compiler guess the type with auto, but for learning it is clearer to write the type yourself. Once declared, a variable's type cannot change.

- Use const for values that must never change, like const double pi = 3.14159;
- Names may contain letters, digits, and underscores, but cannot start with a digit.
- Tip: choose names that explain the value, such as totalScore.`,
          ps: `متغیرونه ارزښتونه ساتي او په C++ کې هر متغیر یو ډول لري. عام ډولونه دا دي: int د بشپړو شمېرو لپاره، double د اعشاري لپاره، bool د سم یا ناسم لپاره، char د یوه توري لپاره او std::string د متن لپاره.

د auto په واسطه کمپایلر ته هم د ډول اټکل پرېښودلای شئ، خو د زده کړې لپاره ښه ده چې ډول پخپله ولیکئ. له اعلان وروسته د متغیر ډول نه بدلېږي.

- د هغو ارزښتونو لپاره const وکاروئ چې هېڅکله نه بدلېږي، لکه const double pi = 3.14159;
- نومونه توري، شمېرې او انډرسکور لرلای شي، خو په شمېره نه پیلېږي.
- لارښوونه: داسې نومونه وټاکئ چې ارزښت تشریح کړي، لکه totalScore.`,
        },
        code: `#include <iostream>
#include <string>

int main() {
    std::string name = "Maryam";
    int age = 19;
    double score = 92.5;
    bool passed = true;

    std::cout << name << " is " << age << std::endl;
    std::cout << "Score: " << score << std::endl;
    std::cout << "Passed: " << passed << std::endl;
    return 0;
}`,
        output: `Maryam is 19
Score: 92.5
Passed: 1`,
        exercise: {
          en: "Why does passed print as 1 instead of true?",
          ps: "ولې passed د true پر ځای 1 چاپېږي؟",
        },
        answer: {
          en: "By default cout prints bool values as 1 for true and 0 for false.",
          ps: "په عادي ډول cout د bool ارزښتونه د سم لپاره 1 او د ناسم لپاره 0 چاپوي.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions in C++", ps: "په C++ کې شرطونه" },
        body: {
          en: `An if statement checks a condition and runs its block only when the condition is true. else if lets you test more cases, and else catches everything that is left.

Comparisons use ==, !=, <, >, <= and >=. You can combine conditions with && for "and", || for "or", and ! for "not". For choosing between many fixed values, a switch statement can be cleaner than a long if chain.

- Always use braces for if blocks, even for one line.
- Tip: test your conditions with boundary values, like exactly 50 when the rule is >= 50.`,
          ps: `if جمله یو شرط ګوري او خپل بلاک یوازې هغه وخت چلوي چې شرط سم وي. else if نور حالتونه ازمويي او else پاتې ټول نیسي.

پرتلې د ==، !=، <، >، <= او >= په واسطه کېږي. شرطونه د && (او)، || (یا) او ! (نه) په واسطه یوځای کولای شئ. د ډېرو ټاکلو ارزښتونو ترمنځ انتخاب لپاره switch له اوږدې if لړۍ څخه پاک وي.

- د if بلاکونو لپاره تل قوسونه وکاروئ، که یوه کرښه هم وي.
- لارښوونه: شرطونه په سرحدي ارزښتونو وازمویئ، لکه سم 50 کله چې قاعده >= 50 وي.`,
        },
        code: `#include <iostream>

int main() {
    int temperature = 31;

    if (temperature >= 35) {
        std::cout << "Very hot" << std::endl;
    } else if (temperature >= 25) {
        std::cout << "Warm" << std::endl;
    } else {
        std::cout << "Cool" << std::endl;
    }
    return 0;
}`,
        output: `Warm`,
        exercise: {
          en: "What prints if temperature is 20?",
          ps: "که temperature 20 وي، څه به چاپ شي؟",
        },
        answer: {
          en: "Cool, because both earlier conditions are false.",
          ps: "Cool به چاپ شي، ځکه دواړه مخکني شرطونه ناسم دي.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops in C++", ps: "په C++ کې لوپونه" },
        body: {
          en: `Loops repeat code without copying it. A for loop suits a known number of rounds, a while loop repeats while a condition holds, and a range-based for loop walks through every item in a collection such as a vector.

Inside a loop, break exits immediately and continue jumps to the next round. Make sure something changes each round, otherwise the loop may never end.

- Start counting from 0 when working with indexes.
- Tip: name the loop variable meaningfully in range-based loops, like for (int score : scores).`,
          ps: `لوپونه کوډ بې له کاپي کولو تکراروي. for لوپ د معلومو پړاوونو لپاره ښه دی، while لوپ تر هغه چلېږي چې شرط سم وي، او رېنج for لوپ د یوه ټولګي لکه vector پر هر عنصر تېرېږي.

په لوپ کې break سمدستي وځي او continue بل پړاو ته ځي. ډاډ ترلاسه کړئ چې په هر پړاو کې څه بدلېږي، که نه لوپ ښايي هېڅکله پای ته ونه رسېږي.

- له انډېکسونو سره کار کولو کې شمېرنه له 0 څخه پیل کړئ.
- لارښوونه: په رېنج لوپ کې متغیر ته مانادار نوم ورکړئ، لکه for (int score : scores).`,
        },
        code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores = {80, 90, 70};
    int total = 0;

    for (int score : scores) {
        total += score;
    }
    std::cout << "Total: " << total << std::endl;
    return 0;
}`,
        output: `Total: 240`,
        exercise: {
          en: "Add a fourth score of 60 to the vector. What is the new total?",
          ps: "په vector کې څلورم score 60 ورزیات کړئ. نوی ټول به څومره وي؟",
        },
        answer: {
          en: "The total becomes 300.",
          ps: "ټول به 300 شي.",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions in C++", ps: "په C++ کې فنکشنونه" },
        body: {
          en: `A function packages a task under a name so you can call it many times. It declares a return type, a name, and parameters in parentheses. The return statement sends a value back to the caller.

C++ also supports default parameter values and function overloading — several functions with the same name but different parameters. For now, focus on writing small functions that do one clear job.

- void means no value is returned.
- Tip: if a function grows long, split it into smaller helper functions.`,
          ps: `فنکشن یو کار تر یوه نوم لاندې راټولوي تر څو یې څو ځله راوبولئ. دا د بېرته راګرځېدو ډول، نوم او په قوسونو کې پارامیټرونه اعلانوي. return جمله ارزښت بېرته رابلوونکي ته لېږي.

C++ د پارامیټرونو ډیفالټ ارزښتونه او فنکشن اوورلوډینګ هم لري — څو فنکشنونه په یوه نوم خو بېلابېل پارامیټرونه. اوس پر کوچنیو فنکشنونو تمرکز وکړئ چې یو روښانه کار کوي.

- void یعنې هېڅ ارزښت نه راګرځي.
- لارښوونه: که فنکشن اوږد شي، په کوچنیو مرستندویه فنکشنونو یې ووېشئ.`,
        },
        code: `#include <iostream>

double average(double a, double b) {
    return (a + b) / 2;
}

int main() {
    std::cout << "Average: " << average(80, 100) << std::endl;
    return 0;
}`,
        output: `Average: 90`,
        exercise: {
          en: "Call average with 60 and 80. What value is printed?",
          ps: "average د 60 او 80 سره راوبولئ. کوم ارزښت به چاپ شي؟",
        },
        answer: {
          en: "70, because (60 + 80) / 2 = 70.",
          ps: "70، ځکه (60 + 80) / 2 = 70 کېږي.",
        },
      },
    ],
  },
  {
    slug: "csharp",
    name: "C#",
    tagline: {
      en: "Microsoft's modern language for apps, games, and the web with .NET.",
      ps: "د مایکروسافټ عصري ژبه د اپونو، لوبو او وېب لپاره له .NET سره.",
    },
    color: "#68217a",
    category: "programming",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to C#", ps: "C# ته پېژندنه" },
        body: {
          en: `C# (pronounced "C sharp") is a modern, object-oriented language from Microsoft. With the .NET platform it builds Windows apps, web services, cloud systems, and games in the Unity engine.

C# code is compiled and then run by the .NET runtime, which also manages memory for you through garbage collection. That removes a whole class of errors that C and C++ programmers must handle manually.

- Everything in C# lives inside classes.
- Programs begin in the Main method.
- Tip: the free .NET SDK lets you create and run projects from the terminal.`,
          ps: `C# (سي شارپ ویل کېږي) د مایکروسافټ یوه عصري، ابجیکټ اورینټېډ ژبه ده. له .NET پلیټفارم سره د وینډوز اپونه، وېب خدمتونه، کلاوډ سیسټمونه او په Unity انجن کې لوبې جوړوي.

د C# کوډ کمپایل کېږي او بیا د .NET رنټایم له خوا چلېږي، چې حافظه هم درته اداره کوي. دا هغه تېروتنې کموي چې د C او C++ پروګرامران یې پخپله اداره کوي.

- په C# کې هر څه د کلاسونو دننه وي.
- پروګرامونه له Main میتود څخه پیلېږي.
- لارښوونه: وړیا .NET SDK درته اجازه درکوي چې پروژې له ټرمینل څخه جوړې او وچلوئ.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Welcome to ATAL CODE ACADEMY");
    }
}`,
        output: `Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Which line actually prints the message?",
          ps: "کومه کرښه په اصل کې پیغام چاپوي؟",
        },
        answer: {
          en: `Console.WriteLine("Welcome to ATAL CODE ACADEMY");`,
          ps: `Console.WriteLine("Welcome to ATAL CODE ACADEMY");`,
        },
      },
      {
        slug: "syntax",
        title: { en: "C# Syntax", ps: "د C# سینټکس" },
        body: {
          en: `A C# file usually starts with using directives that import namespaces, such as using System; which gives access to Console. Code is organized into classes, and methods inside classes contain the statements.

Statements end with a semicolon, and curly braces mark blocks. C# is case-sensitive: Console and console are not the same, and WriteLine must keep its capital W and L.

- // begins a comment.
- Modern C# also allows top-level statements without a class wrapper.
- Tip: let your editor format the code; consistent braces make nesting clear.`,
          ps: `د C# فایل معمولاً په using کرښو پیلېږي چې نېم سپېسونه راوړي، لکه using System; چې Console ته لاسرسی درکوي. کوډ په کلاسونو تنظیمېږي او د کلاسونو دننه میتودونه جملې لري.

جملې په سېمي کولن پای ته رسېږي او قوسونه بلاکونه ښيي. C# کې لوی او واړه توري توپیر لري: Console او console یو نه دي او WriteLine باید خپل لوی W او L وساتي.

- // تبصره پیلوي.
- عصري C# بې له کلاسه ټاپ لېول جملې هم مني.
- لارښوونه: اېډیټر ته اجازه ورکړئ کوډ فارمټ کړي؛ یو شان قوسونه دننه بلاکونه روښانه کوي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        // Two statements, two lines of output
        Console.WriteLine("C# is clear and modern");
        Console.WriteLine("Semicolons end statements");
    }
}`,
        output: `C# is clear and modern
Semicolons end statements`,
        exercise: {
          en: "What error appears if you write console.writeline in lowercase?",
          ps: "که console.writeline په واړو تورو ولیکئ، کومه تېروتنه به راشي؟",
        },
        answer: {
          en: "The compiler cannot find those names because C# is case-sensitive.",
          ps: "کمپایلر به هغه نومونه ونه مومي ځکه C# کې لوی او واړه توري توپیر لري.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables and Types", ps: "متغیرونه او ډولونه" },
        body: {
          en: `Variables hold values and have a declared type: int for whole numbers, double for decimals, bool for true/false, char for one character, and string for text. The var keyword lets the compiler infer the type from the first value.

String interpolation makes printing easy: put a $ before the quotes and place variables inside curly braces in the text.

- Use const for values that never change.
- Variable names usually start with a lowercase letter in C#.
- Tip: prefer string interpolation over joining text with + signs.`,
          ps: `متغیرونه ارزښتونه ساتي او اعلان شوی ډول لري: int د بشپړو شمېرو لپاره، double د اعشاري لپاره، bool د سم/ناسم لپاره، char د یوه توري لپاره او string د متن لپاره. var کلمه کمپایلر ته اجازه ورکوي چې ډول له لومړي ارزښت څخه وپېژني.

سټرینګ انټرپولېشن چاپ اسانوي: له کوټونو مخکې $ کېږدئ او متغیرونه په متن کې د قوسونو دننه ولیکئ.

- د نه بدلېدونکو ارزښتونو لپاره const وکاروئ.
- په C# کې د متغیر نومونه معمولاً په واړه توري پیلېږي.
- لارښوونه: د + په واسطه د متن نښلولو پر ځای سټرینګ انټرپولېشن غوره کړئ.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        string name = "Bilal";
        int lessons = 6;
        double score = 88.5;

        Console.WriteLine($"\${name} finished \${lessons} lessons");
        Console.WriteLine($"Score: \${score}");
    }
}`,
        output: `Bilal finished 6 lessons
Score: 88.5`,
        exercise: {
          en: "Rewrite the first print using string interpolation with $ and braces.",
          ps: "لومړی چاپ د $ او قوسونو په واسطه په سټرینګ انټرپولېشن بیا ولیکئ.",
        },
        answer: {
          en: `Console.WriteLine($"\${name} finished \${lessons} lessons");`,
          ps: `Console.WriteLine($"\${name} finished \${lessons} lessons");`,
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions in C#", ps: "په C# کې شرطونه" },
        body: {
          en: `if, else if, and else let a C# program choose a path based on a condition. The condition must be a bool value — unlike C, a number alone is not accepted as a condition.

Comparisons use ==, !=, <, >, <= and >=, and you combine them with && (and), || (or), and ! (not). A switch statement is a tidy option when one value has many possible cases.

- Keep braces around every if block for safety.
- Tip: check for null before using an object that might be empty.`,
          ps: `if، else if او else د C# پروګرام ته اجازه ورکوي چې د شرط پر بنسټ لاره وټاکي. شرط باید bool ارزښت وي — د C برعکس، یوازې شمېره د شرط په توګه نه منل کېږي.

پرتلې د ==، !=، <، >، <= او >= په واسطه کېږي او د && (او)، || (یا) او ! (نه) په واسطه یوځای کېږي. کله چې یو ارزښت ډېر ممکن حالتونه ولري، switch پاک انتخاب دی.

- د هر if بلاک شاوخوا قوسونه کېږدئ.
- لارښوونه: مخکې له دې چې هغه ابجیکټ وکاروئ چې ښايي خالي وي، null وګورئ.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        int age = 17;

        if (age >= 18)
        {
            Console.WriteLine("Adult");
        }
        else
        {
            Console.WriteLine("Student");
        }
    }
}`,
        output: `Student`,
        exercise: {
          en: "What prints when age is exactly 18?",
          ps: "کله چې age سم 18 وي، څه به چاپ شي؟",
        },
        answer: {
          en: "Adult, because >= includes 18 itself.",
          ps: "Adult به چاپ شي، ځکه >= پخپله 18 هم پکې شامل دی.",
        },
      },
      {
        slug: "loops",
        title: { en: "Loops in C#", ps: "په C# کې لوپونه" },
        body: {
          en: `C# offers for, while, do-while, and foreach loops. The foreach loop is especially handy: it visits every item in a list or array without you managing an index.

Use break to stop a loop early and continue to skip the rest of the current round. As always, make sure the loop can finish, or the program will hang.

- for suits counted rounds; foreach suits collections.
- Tip: prefer foreach when you do not need the position number.`,
          ps: `C# د for، while، do-while او foreach لوپونه لري. foreach په ځانګړي ډول ګټور دی: د لېسټ یا ارې پر هر عنصر تېرېږي بې له دې چې انډېکس اداره کړئ.

د لوپ ژر درولو لپاره break او د اوسني پړاو پاتې برخې پرېښودو لپاره continue وکاروئ. تل ډاډ ترلاسه کړئ چې لوپ پای ته رسېدلی شي، که نه پروګرام به ودرېږي.

- for د شمېرل شویو پړاوونو لپاره او foreach د ټولګو لپاره ښه دی.
- لارښوونه: کله چې د ځای شمېرې ته اړتیا نه لرئ، foreach غوره کړئ.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        string[] cities = { "Kabul", "Herat", "Kandahar" };

        foreach (string city in cities)
        {
            Console.WriteLine(city);
        }
    }
}`,
        output: `Kabul
Herat
Kandahar`,
        exercise: {
          en: "Add the city Mazar to the array. How many lines print now?",
          ps: "ښار Mazar ارې ته ورزیات کړئ. اوس به څو کرښې چاپ شي؟",
        },
        answer: {
          en: "Four lines print, one for each city.",
          ps: "څلور کرښې به چاپ شي، د هر ښار لپاره یوه.",
        },
      },
      {
        slug: "methods",
        title: { en: "Methods in C#", ps: "په C# کې میتودونه" },
        body: {
          en: `In C#, functions inside a class are called methods. A method has a return type, a name starting with a capital letter by convention, and parameters. static methods belong to the class itself, so Main can call them directly.

Methods keep code organized: each one should do a single, clear task. A method that returns nothing uses void.

- Parameters can have default values.
- Tip: give methods verb names like CalculateTotal or PrintReport.`,
          ps: `په C# کې د کلاس دننه فنکشنونو ته میتودونه وايي. میتود د بېرته راګرځېدو ډول، په لوی توري پیلېدونکی نوم او پارامیټرونه لري. static میتودونه پخپله کلاس پورې اړه لري، نو Main یې مستقیم رابللی شي.

میتودونه کوډ تنظیم ساتي: هر یو باید یو روښانه کار وکړي. هغه میتود چې هېڅ نه راګرځوي void کاروي.

- پارامیټرونه ډیفالټ ارزښتونه لرلای شي.
- لارښوونه: میتودونو ته د فعل نومونه ورکړئ لکه CalculateTotal یا PrintReport.`,
        },
        code: `using System;

class Program
{
    static int Square(int number)
    {
        return number * number;
    }

    static void Main()
    {
        Console.WriteLine("Square of 9: " + Square(9));
    }
}`,
        output: `Square of 9: 81`,
        exercise: {
          en: "What does Square(12) return?",
          ps: "Square(12) څه بېرته راګرځوي؟",
        },
        answer: {
          en: "144, because 12 * 12 = 144.",
          ps: "144، ځکه 12 * 12 = 144 کېږي.",
        },
      },
    ],
  },
  {
    slug: "php",
    name: "PHP",
    tagline: {
      en: "The server-side language behind millions of websites and WordPress.",
      ps: "د سرور اړخ ژبه چې د میلیونونو وېبسایټونو او WordPress تر شا ده.",
    },
    color: "#777bb4",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to PHP", ps: "PHP ته پېژندنه" },
        body: {
          en: `PHP is a scripting language that runs on the server. When a visitor opens a PHP page, the server executes the code and sends plain HTML to the browser, so visitors never see your PHP source.

PHP powers a huge share of the web, including WordPress. It is especially good at handling forms, sessions, and databases, which makes it a practical first server language.

- PHP code sits between <?php and ?> tags.
- Files usually end with the .php extension.
- Tip: you need a server or a local tool like XAMPP to run PHP — opening the file directly in a browser will not execute it.`,
          ps: `PHP یوه سکریپټینګ ژبه ده چې په سرور چلېږي. کله چې لیدونکی د PHP پاڼه پرانيزي، سرور کوډ چلوي او براوزر ته ساده HTML لېږي، نو لیدونکي ستاسو PHP کوډ نه ویني.

PHP د وېب لویه برخه چلوي، WordPress هم پکې شامل دی. دا په ځانګړي ډول د فارمونو، سېشنونو او ډېټابېسونو په اداره کولو کې ښه ده، نو د سرور لومړۍ ژبې په توګه عملي انتخاب دی.

- PHP کوډ د <?php او ?> ټګونو ترمنځ وي.
- فایلونه معمولاً په .php پای ته رسېږي.
- لارښوونه: د PHP چلولو لپاره سرور یا ځايي وسیلې لکه XAMPP ته اړتیا لرئ — فایل مستقیم په براوزر کې پرانستل یې نه چلوي.`,
        },
        code: `<?php
echo "Welcome to ATAL CODE ACADEMY";
?>`,
        output: `Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Which command prints text in PHP: echo or print-screen?",
          ps: "په PHP کې کوم کمانډ متن چاپوي: echo که print-screen؟",
        },
        answer: {
          en: "echo prints text to the page.",
          ps: "echo متن پاڼې ته چاپوي.",
        },
      },
      {
        slug: "variables",
        title: { en: "PHP Variables", ps: "د PHP متغیرونه" },
        body: {
          en: `In PHP every variable name starts with a dollar sign, like $name or $age. You do not declare a type; PHP works it out from the value you assign, and a variable can later hold a different type.

Variable names are case-sensitive, so $city and $City are two different variables. Inside double quotes, PHP replaces variable names with their values, which makes printing simple.

- Names can contain letters, numbers, and underscores, but cannot start with a number.
- Tip: use clear names like $studentName instead of $sn.`,
          ps: `په PHP کې د هر متغیر نوم په ډالر نښه پیلېږي، لکه $name یا $age. ډول نه اعلانوئ؛ PHP یې له ورکړل شوي ارزښت څخه پېژني او متغیر وروسته بل ډول هم نیولای شي.

د متغیر نومونو کې لوی او واړه توري توپیر لري، نو $city او $City دوه بېل متغیرونه دي. په دوه ګونو کوټونو کې PHP د متغیر نومونه په ارزښتونو بدلوي، چې چاپ اسانوي.

- نومونه توري، شمېرې او انډرسکور لرلای شي، خو په شمېره نه پیلېږي.
- لارښوونه: روښانه نومونه لکه $studentName وکاروئ، نه $sn.`,
        },
        code: `<?php
$name = "Fatima";
$age = 21;

echo "$name is $age years old";
?>`,
        output: `Fatima is 21 years old`,
        exercise: {
          en: "Create a variable $city with the value Herat and print it.",
          ps: "یو متغیر $city جوړ کړئ چې ارزښت یې Herat وي او چاپ یې کړئ.",
        },
        answer: {
          en: `$city = "Herat"; echo $city;`,
          ps: `$city = "Herat"; echo $city;`,
        },
      },
      {
        slug: "data-types",
        title: { en: "PHP Data Types", ps: "د PHP د معلوماتو ډولونه" },
        body: {
          en: `PHP values have types even though you do not declare them. The main ones are string (text), integer (whole numbers), float (decimals), boolean (true or false), array (a list of values), and null (no value).

The var_dump function shows a value together with its type, which is very helpful while learning and debugging. Arrays can be indexed by number or by name, like $student["name"].

- Join strings with the dot operator: "Hello " . $name
- Tip: use var_dump whenever output looks surprising.`,
          ps: `د PHP ارزښتونه ډولونه لري که څه هم تاسو یې نه اعلانوئ. اصلي ډولونه دا دي: string (متن)، integer (بشپړې شمېرې)، float (اعشاري)، boolean (سم یا ناسم)، array (د ارزښتونو لېسټ) او null (بې ارزښته).

var_dump فنکشن ارزښت له خپل ډول سره ښيي، چې د زده کړې او تېروتنو موندلو پر مهال ډېر ګټور دی. ارې په شمېره یا نوم انډېکس کېدلی شي، لکه $student["name"].

- سټرینګونه د ټکي نښې په واسطه ونښلوئ: "Hello " . $name
- لارښوونه: کله چې آوټپټ عجیب ښکاري، var_dump وکاروئ.`,
        },
        code: `<?php
$score = 95;
$passed = true;
$cities = ["Kabul", "Herat", "Balkh"];

var_dump($score);
echo $cities[1];
?>`,
        output: `int(95)
Herat`,
        exercise: {
          en: "What does $cities[0] contain?",
          ps: "$cities[0] څه لري؟",
        },
        answer: {
          en: "Kabul, because array counting starts at 0.",
          ps: "Kabul، ځکه د ارې شمېرنه له 0 څخه پیلېږي.",
        },
      },
      {
        slug: "conditions",
        title: { en: "PHP Conditions", ps: "د PHP شرطونه" },
        body: {
          en: `PHP uses if, elseif, and else to make decisions — note the spelling elseif as one word. Comparisons include == for equal value and === for equal value and same type, which is safer.

For example, "5" == 5 is true in PHP because the values match loosely, but "5" === 5 is false because one is a string and the other is an integer.

- Combine conditions with && and ||.
- Tip: prefer === when checking values that come from forms.`,
          ps: `PHP د پرېکړو لپاره if، elseif او else کاروي — پام وکړئ چې elseif یوه کلمه لیکل کېږي. پرتلې == د برابر ارزښت لپاره او === د برابر ارزښت او یوه ډول لپاره دي، چې خوندي دی.

د بېلګې په توګه "5" == 5 په PHP کې سم دی ځکه ارزښتونه سره برابر دي، خو "5" === 5 ناسم دی ځکه یو string دی او بل integer.

- شرطونه د && او || په واسطه یوځای کړئ.
- لارښوونه: کله چې له فارمونو راغلي ارزښتونه ګورئ، === غوره کړئ.`,
        },
        code: `<?php
$score = 64;

if ($score >= 90) {
    echo "Excellent";
} elseif ($score >= 50) {
    echo "Passed";
} else {
    echo "Try again";
}
?>`,
        output: `Passed`,
        exercise: {
          en: `Is 10 === "10" true or false in PHP?`,
          ps: `په PHP کې 10 === "10" سم دی که ناسم؟`,
        },
        answer: {
          en: "False, because the types differ: integer versus string.",
          ps: "ناسم دی، ځکه ډولونه توپیر لري: integer د string پر وړاندې.",
        },
      },
      {
        slug: "loops",
        title: { en: "PHP Loops", ps: "د PHP لوپونه" },
        body: {
          en: `Loops repeat work in PHP just like in other languages. The foreach loop is the most used one on the web because pages constantly walk through lists — products, posts, or students — and print each item.

A for loop fits counted rounds, and while repeats until its condition becomes false. Always make sure the condition can change, or the page will hang.

- foreach ($items as $item) reads naturally: for each item.
- Tip: when printing list items into HTML, wrap each one in a tag like <li>.`,
          ps: `لوپونه په PHP کې هم لکه نورو ژبو کار تکراروي. foreach تر ټولو ډېر کارېدونکی لوپ دی ځکه پاڼې تل پر لېسټونو تېرېږي — محصولات، لیکنې یا زده کوونکي — او هر عنصر چاپوي.

for لوپ د شمېرل شویو پړاوونو لپاره ښه دی او while تر هغه چلېږي چې شرط یې ناسم شي. تل ډاډ ترلاسه کړئ چې شرط بدلېدلی شي، که نه پاڼه به ودرېږي.

- foreach ($items as $item) په طبیعي ډول لوستل کېږي: د هر عنصر لپاره.
- لارښوونه: کله چې د لېسټ عناصر په HTML کې چاپوئ، هر یو په ټګ لکه <li> کې ونغاړئ.`,
        },
        code: `<?php
$subjects = ["Math", "English", "Computer"];

foreach ($subjects as $subject) {
    echo $subject . "\\n";
}
?>`,
        output: `Math
English
Computer`,
        exercise: {
          en: "Add Physics to the array. How many lines print?",
          ps: "Physics ارې ته ورزیات کړئ. څو کرښې به چاپ شي؟",
        },
        answer: {
          en: "Four lines, one per subject.",
          ps: "څلور کرښې، د هر مضمون لپاره یوه.",
        },
      },
      {
        slug: "functions",
        title: { en: "PHP Functions", ps: "د PHP فنکشنونه" },
        body: {
          en: `A PHP function groups reusable code under a name. You define it with the function keyword, list parameters in parentheses, and use return to send a value back. PHP also has thousands of built-in functions for strings, arrays, and dates.

Parameters can have default values, so callers may leave them out. Keep each function focused on one job and give it a clear name.

- Function names are not case-sensitive in PHP, but keep one style anyway.
- Tip: return values instead of echoing inside functions, so the result can be reused anywhere.`,
          ps: `د PHP فنکشن بیا کارېدونکی کوډ تر یوه نوم لاندې راټولوي. دا د function کلمې په واسطه تعریفوئ، پارامیټرونه په قوسونو کې لیکئ او ارزښت د return په واسطه بېرته لېږئ. PHP د سټرینګونو، ارېو او نېټو لپاره زرګونه چمتو فنکشنونه هم لري.

پارامیټرونه ډیفالټ ارزښتونه لرلای شي، نو رابلوونکي یې پرېښودلای شي. هر فنکشن په یوه کار متمرکز وساتئ او روښانه نوم ورکړئ.

- په PHP کې د فنکشن نومونو کې لوی او واړه توري توپیر نه لري، خو یو سټایل وساتئ.
- لارښوونه: د فنکشن دننه د echo پر ځای ارزښت بېرته راګرځوئ تر څو پایله هر چېرې وکارېږي.`,
        },
        code: `<?php
function greet($name) {
    return "Hello, " . $name . "!";
}

echo greet("Ahmad");
?>`,
        output: `Hello, Ahmad!`,
        exercise: {
          en: `What does greet("Sara") return?`,
          ps: `greet("Sara") څه بېرته راګرځوي؟`,
        },
        answer: {
          en: "Hello, Sara!",
          ps: "Hello, Sara!",
        },
      },
    ],
  },
  {
    slug: "sql",
    name: "SQL",
    tagline: {
      en: "Ask databases questions — store, find, and organize data with queries.",
      ps: "له ډېټابېسونو پوښتنې وکړئ — معلومات په کوېریو سره وساتئ، ومومئ او تنظیم کړئ.",
    },
    color: "#e38c00",
    category: "data",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to SQL", ps: "SQL ته پېژندنه" },
        body: {
          en: `SQL (Structured Query Language) is how you talk to relational databases such as MySQL, PostgreSQL, and SQLite. Data lives in tables made of rows and columns, much like a spreadsheet: each row is one record and each column is one kind of information.

Throughout these lessons we use one example table called students with columns id, name, city, and score. A query is a question you ask the database, and it answers with a result table.

- SQL keywords are usually written in uppercase, like SELECT.
- Statements end with a semicolon.
- Tip: think of the table first, then write the question.`,
          ps: `SQL (Structured Query Language) هغه ژبه ده چې له اړوندو ډېټابېسونو لکه MySQL، PostgreSQL او SQLite سره خبرې کوئ. معلومات په جدولونو کې وي چې له کرښو او کالمونو جوړ وي، لکه سپرېډشیټ: هره کرښه یو ریکارډ دی او هر کالم یو ډول معلومات دي.

په دې درسونو کې یو مثال جدول کاروو چې students نومېږي او کالمونه یې id، name، city او score دي. کوېري هغه پوښتنه ده چې له ډېټابېس څخه یې کوئ او ځواب یې یو جدول وي.

- د SQL کلمې معمولاً په لویو تورو لیکل کېږي، لکه SELECT.
- جملې په سېمي کولن پای ته رسېږي.
- لارښوونه: لومړی جدول په ذهن کې جوړ کړئ، بیا پوښتنه ولیکئ.`,
        },
        code: `CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    city VARCHAR(50),
    score INT
);`,
        output: `Table students created with columns: id, name, city, score`,
        exercise: {
          en: "In the students table, what does one row represent?",
          ps: "په students جدول کې یوه کرښه څه ښيي؟",
        },
        answer: {
          en: "One student, with their id, name, city, and score.",
          ps: "یو زده کوونکی، له خپل id، name، city او score سره.",
        },
      },
      {
        slug: "select",
        title: { en: "Selecting Data with SELECT", ps: "د SELECT په واسطه معلومات راوړل" },
        body: {
          en: `SELECT reads data from a table. You name the columns you want, then the table with FROM. Using * means "all columns", which is handy for exploring but wasteful in real applications.

You can also sort results with ORDER BY and limit how many rows come back with LIMIT. Assume students contains Ahmad from Kabul with 85, Sara from Herat with 92, and Omar from Kabul with 74.

- Column order in SELECT decides the output order.
- Tip: name the columns you need instead of using * in production code.`,
          ps: `SELECT له جدول څخه معلومات لولي. هغه کالمونه نوموئ چې غواړئ یې، بیا جدول د FROM په واسطه. * یعنې ټول کالمونه، چې د پلټنې لپاره ګټور دی خو په واقعي اپونو کې ضایع دی.

پایلې د ORDER BY په واسطه ترتیبولای شئ او د کرښو شمېر د LIMIT په واسطه محدودولای شئ. فرض کړئ students کې Ahmad له Kabul څخه 85، Sara له Herat څخه 92 او Omar له Kabul څخه 74 لري.

- په SELECT کې د کالمونو ترتیب د آوټپټ ترتیب ټاکي.
- لارښوونه: په واقعي کوډ کې د * پر ځای اړین کالمونه نوموئ.`,
        },
        code: `SELECT name, city, score
FROM students
ORDER BY score DESC;`,
        output: `name   | city  | score
-------+-------+------
Sara   | Herat | 92
Ahmad  | Kabul | 85
Omar   | Kabul | 74`,
        exercise: {
          en: "Write a query that shows only the name column from students.",
          ps: "یوه کوېري ولیکئ چې له students څخه یوازې name کالم وښيي.",
        },
        answer: {
          en: "SELECT name FROM students;",
          ps: "SELECT name FROM students;",
        },
      },
      {
        slug: "where",
        title: { en: "Filtering with WHERE", ps: "د WHERE په واسطه فلټر کول" },
        body: {
          en: `WHERE filters rows so only matching records come back. Conditions use =, <>, <, >, <= and >=, and you combine them with AND and OR. Text values go in single quotes.

With our students data — Ahmad (Kabul, 85), Sara (Herat, 92), Omar (Kabul, 74) — a WHERE city = 'Kabul' condition returns two rows. LIKE with % matches patterns, such as names starting with A.

- Use IS NULL to find empty values, not = NULL.
- Tip: test a WHERE condition with SELECT before using it in DELETE.`,
          ps: `WHERE کرښې فلټر کوي تر څو یوازې برابر ریکارډونه راشي. شرطونه =، <>، <، >، <= او >= کاروي او د AND او OR په واسطه یوځای کېږي. متني ارزښتونه په یو ګونو کوټونو کې وي.

زموږ د students معلوماتو سره — Ahmad (Kabul, 85)، Sara (Herat, 92)، Omar (Kabul, 74) — شرط WHERE city = 'Kabul' دوه کرښې راګرځوي. LIKE له % سره بېلګې مومي، لکه هغه نومونه چې په A پیلېږي.

- د خالي ارزښتونو لپاره IS NULL وکاروئ، نه = NULL.
- لارښوونه: مخکې له دې چې WHERE شرط په DELETE کې وکاروئ، په SELECT یې وازمویئ.`,
        },
        code: `SELECT name, score
FROM students
WHERE city = 'Kabul' AND score >= 80;`,
        output: `name  | score
------+------
Ahmad | 85`,
        exercise: {
          en: "Write a query for students whose score is below 80.",
          ps: "د هغو زده کوونکو لپاره کوېري ولیکئ چې score یې له 80 څخه کم وي.",
        },
        answer: {
          en: "SELECT name, score FROM students WHERE score < 80;",
          ps: "SELECT name, score FROM students WHERE score < 80;",
        },
      },
      {
        slug: "insert-update-delete",
        title: { en: "Insert, Update, and Delete", ps: "ورزیاتول، تازه کول او ړنګول" },
        body: {
          en: `INSERT INTO adds new rows, UPDATE changes existing rows, and DELETE removes rows. Together with SELECT these are the four everyday operations on data.

UPDATE and DELETE are dangerous without WHERE: they would affect every row in the table. Always check your condition first, and keep backups of important data.

- INSERT lists columns, then VALUES in the same order.
- Tip: run a SELECT with the same WHERE before an UPDATE or DELETE to preview affected rows.`,
          ps: `INSERT INTO نوې کرښې ورزیاتوي، UPDATE شته کرښې بدلوي او DELETE کرښې لرې کوي. له SELECT سره دا څلور ورځني عملیات دي پر معلوماتو.

UPDATE او DELETE بې له WHERE خطرناک دي: د جدول پر ټولو کرښو به اغېز وکړي. تل لومړی شرط وګورئ او د مهمو معلوماتو بیک اپ وساتئ.

- INSERT کالمونه لیکي، بیا VALUES په هماغه ترتیب.
- لارښوونه: له UPDATE یا DELETE مخکې په هماغه WHERE سره SELECT وچلوئ تر څو اغېزمنې کرښې ووینئ.`,
        },
        code: `INSERT INTO students (id, name, city, score)
VALUES (4, 'Laila', 'Balkh', 88);

UPDATE students
SET score = 90
WHERE name = 'Laila';

DELETE FROM students
WHERE id = 3;`,
        output: `1 row inserted (Laila, Balkh, 88)
1 row updated (Laila score is now 90)
1 row deleted (id 3)`,
        exercise: {
          en: "What happens if you run DELETE FROM students; with no WHERE?",
          ps: "که DELETE FROM students; بې له WHERE وچلوئ، څه به وشي؟",
        },
        answer: {
          en: "Every row in the students table is deleted.",
          ps: "د students جدول ټولې کرښې به ړنګې شي.",
        },
      },
      {
        slug: "join",
        title: { en: "Joining Tables with JOIN", ps: "د JOIN په واسطه جدولونه نښلول" },
        body: {
          en: `Real databases split data across tables to avoid repetition. A JOIN combines rows from two tables using a shared column. Imagine a second table courses (id, title) and enrollments linking students to courses — or simpler, each student row could carry a course_id.

An INNER JOIN returns only rows that match on both sides. LEFT JOIN keeps every row from the left table and fills missing matches with NULL.

- Qualify columns with the table name, like students.name.
- Tip: draw the two tables and the linking column before writing the JOIN.`,
          ps: `واقعي ډېټابېسونه معلومات په څو جدولونو وېشي تر څو تکرار کم شي. JOIN د دوو جدولونو کرښې د یوه ګډ کالم په واسطه یوځای کوي. تصور وکړئ دوهم جدول courses (id, title) دی او هر زده کوونکی course_id لري چې خپل کورس ته اشاره کوي.

INNER JOIN یوازې هغه کرښې راګرځوي چې په دواړو خواوو برابرې وي. LEFT JOIN د کیڼ جدول ټولې کرښې ساتي او ورک برابرونه په NULL ډکوي.

- کالمونه د جدول په نوم روښانه کړئ، لکه students.name.
- لارښوونه: له JOIN لیکلو مخکې دواړه جدولونه او نښلوونکی کالم رسم کړئ.`,
        },
        code: `SELECT students.name, courses.title
FROM students
INNER JOIN courses
    ON students.course_id = courses.id;`,
        output: `name  | title
------+--------
Ahmad | Java
Sara  | Python
Omar  | Java`,
        exercise: {
          en: "Which keyword pair links the two tables in the example?",
          ps: "په بېلګه کې کومې کلمې دواړه جدولونه سره نښلوي؟",
        },
        answer: {
          en: "ON students.course_id = courses.id states how rows match.",
          ps: "ON students.course_id = courses.id ښيي چې کرښې څنګه برابرېږي.",
        },
      },
      {
        slug: "group-by",
        title: { en: "Grouping with GROUP BY", ps: "د GROUP BY په واسطه ګروپ کول" },
        body: {
          en: `GROUP BY collects rows that share a value and lets you calculate one result per group with aggregate functions: COUNT, SUM, AVG, MIN, and MAX. For example, you can find the average score for each city.

HAVING filters groups after grouping, while WHERE filters rows before grouping. Remember our students: Ahmad (Kabul, 85), Sara (Herat, 92), Omar (Kabul, 74).

- Every selected column must be grouped or aggregated.
- Tip: use AS to give calculated columns friendly names, like AVG(score) AS average_score.`,
          ps: `GROUP BY هغه کرښې راټولوي چې یو ارزښت شریکوي او درته اجازه درکوي چې د هر ګروپ لپاره یوه پایله د COUNT، SUM، AVG، MIN او MAX په واسطه حساب کړئ. د بېلګې په توګه، د هر ښار اوسط score موندلای شئ.

HAVING له ګروپ کولو وروسته ګروپونه فلټر کوي، خو WHERE له ګروپ کولو مخکې کرښې فلټر کوي. زموږ زده کوونکي په یاد ولرئ: Ahmad (Kabul, 85)، Sara (Herat, 92)، Omar (Kabul, 74).

- هر ټاکل شوی کالم باید ګروپ شوی یا حساب شوی وي.
- لارښوونه: د AS په واسطه حساب شویو کالمونو ته ښه نومونه ورکړئ، لکه AVG(score) AS average_score.`,
        },
        code: `SELECT city, COUNT(*) AS students_count, AVG(score) AS average_score
FROM students
GROUP BY city;`,
        output: `city  | students_count | average_score
------+----------------+--------------
Kabul | 2              | 79.5
Herat | 1              | 92`,
        exercise: {
          en: "Write a query that counts all students in the table.",
          ps: "یوه کوېري ولیکئ چې په جدول کې ټول زده کوونکي وشمېري.",
        },
        answer: {
          en: "SELECT COUNT(*) FROM students;",
          ps: "SELECT COUNT(*) FROM students;",
        },
      },
    ],
  },
  {
    slug: "react",
    name: "React",
    tagline: {
      en: "Build interactive user interfaces from small, reusable components.",
      ps: "له کوچنیو، بیا کارېدونکو کمپوننټونو څخه تعاملي کارن انټرفېسونه جوړ کړئ.",
    },
    color: "#61dafb",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Introduction to React", ps: "React ته پېژندنه" },
        body: {
          en: `React is a JavaScript library for building user interfaces. Instead of updating the page by hand, you describe what the screen should look like for a given state, and React updates the real page efficiently when data changes.

React apps are made of components — small, reusable pieces of UI. You write them with JSX, a syntax that looks like HTML inside JavaScript.

- React is a library, not a full framework; tools like Next.js add routing and more.
- Component names start with a capital letter.
- Tip: learn modern JavaScript basics first — arrow functions, destructuring, and array methods like map.`,
          ps: `React د کارن انټرفېسونو جوړولو لپاره د JavaScript لایبرېري ده. د دې پر ځای چې پاڼه په لاس تازه کړئ، تاسو تشریح کوئ چې سکرین د یوه حالت لپاره څنګه ښکاره شي او کله چې معلومات بدل شي، React واقعي پاڼه په اغېزمن ډول تازه کوي.

د React اپونه له کمپوننټونو جوړ وي — د UI کوچنۍ، بیا کارېدونکې ټوټې. دا په JSX لیکئ، یو سینټکس چې په JavaScript کې د HTML په څېر ښکاري.

- React یوه لایبرېري ده، بشپړ فریم ورک نه دی؛ Next.js ورته روټینګ او نور څه ورزیاتوي.
- د کمپوننټ نومونه په لوی توري پیلېږي.
- لارښوونه: لومړی د عصري JavaScript بنسټونه زده کړئ — ارو فنکشنونه، ډیسټرکچرینګ او د ارې میتودونه لکه map.`,
        },
        code: `export default function App() {
  return <h1>Welcome to ATAL CODE ACADEMY</h1>;
}`,
        output: `The page shows a large heading: Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Change the heading text to the name of your favorite subject.",
          ps: "د سرلیک متن ستاسو د خوښې مضمون نوم ته بدل کړئ.",
        },
        answer: {
          en: "Replace the text between the h1 tags, for example: <h1>Mathematics</h1>",
          ps: "د h1 ټګونو ترمنځ متن بدل کړئ، د بېلګې په توګه: <h1>Mathematics</h1>",
        },
      },
      {
        slug: "components",
        title: { en: "Components", ps: "کمپوننټونه" },
        body: {
          en: `A component is a JavaScript function that returns JSX. You can reuse it many times and nest components inside each other, building a page from small pieces like a header, a card, and a footer.

JSX rules differ slightly from HTML: use className instead of class, close every tag, and return a single parent element — or a fragment <> </> when you do not want an extra wrapper.

- One component, one clear job.
- Tip: if a component grows too large, split part of it into a new component.`,
          ps: `کمپوننټ یو JavaScript فنکشن دی چې JSX بېرته راګرځوي. دا څو ځله کارولای شئ او کمپوننټونه یو د بل دننه کېښودلای شئ، پاڼه له کوچنیو ټوټو لکه سرلیک، کارډ او فوټر څخه جوړوئ.

د JSX قواعد له HTML څخه لږ توپیر لري: د class پر ځای className وکاروئ، هر ټګ وتړئ او یو اصلي عنصر بېرته راګرځوئ — یا فراګمنټ <> </> کله چې اضافي پوښ نه غواړئ.

- یو کمپوننټ، یو روښانه کار.
- لارښوونه: که کمپوننټ ډېر لوی شي، یوه برخه یې په نوي کمپوننټ ووېشئ.`,
        },
        code: `function CourseCard() {
  return (
    <div className="card">
      <h2>Java Basics</h2>
      <p>Learn programming step by step.</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <CourseCard />
      <CourseCard />
    </>
  );
}`,
        output: `Two identical cards render, each showing the heading "Java Basics" and the paragraph below it.`,
        exercise: {
          en: "How many cards render if you add one more <CourseCard /> line?",
          ps: "که یوه بله <CourseCard /> کرښه ورزیاته کړئ، څو کارډونه به ښکاره شي؟",
        },
        answer: {
          en: "Three cards render, because the component is reused three times.",
          ps: "درې کارډونه به ښکاره شي، ځکه کمپوننټ درې ځله کارول شوی دی.",
        },
      },
      {
        slug: "props",
        title: { en: "Props", ps: "پراپس (Props)" },
        body: {
          en: `Props are how a parent component passes data to a child. They look like HTML attributes, and the child receives them as a function argument. With destructuring you can pull out exactly the values you need.

Props are read-only: a child must never change its own props. If data needs to change, the parent keeps it in state and passes new values down.

- Pass text in quotes and numbers or variables in curly braces.
- Tip: give props clear names like title and score, not data1.`,
          ps: `پراپس هغه لاره ده چې پلار کمپوننټ ماشوم کمپوننټ ته معلومات لېږي. دا د HTML اټریبیوټونو په څېر ښکاري او ماشوم یې د فنکشن ارګومېنټ په توګه اخلي. په ډیسټرکچرینګ سره هماغه ارزښتونه راوباسئ چې اړتیا ورته لرئ.

پراپس یوازې د لوستلو لپاره دي: ماشوم باید خپل پراپس هېڅکله بدل نه کړي. که معلومات بدلېدو ته اړتیا ولري، پلار یې په سټېټ کې ساتي او نوي ارزښتونه لاندې لېږي.

- متن په کوټونو کې او شمېرې یا متغیرونه په قوسونو کې ولېږئ.
- لارښوونه: پراپس ته روښانه نومونه ورکړئ لکه title او score، نه data1.`,
        },
        code: `function StudentCard({ name, score }) {
  return (
    <p>
      {name} scored {score}
    </p>
  );
}

export default function App() {
  return (
    <>
      <StudentCard name="Ahmad" score={85} />
      <StudentCard name="Sara" score={92} />
    </>
  );
}`,
        output: `Ahmad scored 85
Sara scored 92`,
        exercise: {
          en: "Add a third student, Omar with a score of 74.",
          ps: "دریم زده کوونکی Omar ورزیات کړئ چې score یې 74 وي.",
        },
        answer: {
          en: `Add the line <StudentCard name="Omar" score={74} /> inside App.`,
          ps: `کرښه <StudentCard name="Omar" score={74} /> په App کې ورزیاته کړئ.`,
        },
      },
      {
        slug: "state",
        title: { en: "State with useState", ps: "سټېټ د useState سره" },
        body: {
          en: `State is data that a component remembers and can change over time, like a counter, typed text, or whether a menu is open. The useState hook gives you the current value and a setter function to update it.

When state changes, React re-renders the component with the new value. Never modify state directly — always call the setter so React knows to update the screen.

- Hooks like useState are called at the top level of the component.
- Tip: keep state as small as possible; derive other values during rendering.`,
          ps: `سټېټ هغه معلومات دي چې کمپوننټ یې په یاد ساتي او د وخت په تېرېدو بدلېدلی شي، لکه شمېرونکی، ټایپ شوی متن یا دا چې مینو پرانستې ده که نه. useState هوک تاسو ته اوسنی ارزښت او د تازه کولو فنکشن درکوي.

کله چې سټېټ بدل شي، React کمپوننټ له نوي ارزښت سره بیا ښيي. سټېټ هېڅکله مستقیم مه بدلوئ — تل سېټر راوبولئ تر څو React پوه شي چې سکرین تازه کړي.

- هوکونه لکه useState د کمپوننټ په سر کې رابلل کېږي.
- لارښوونه: سټېټ څومره چې کېږي کوچنی وساتئ؛ نور ارزښتونه د ښودلو پر مهال حساب کړئ.`,
        },
        code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Lessons finished: {count}</p>
      <button onClick={() => setCount(count + 1)}>Finish lesson</button>
    </div>
  );
}`,
        output: `The page shows "Lessons finished: 0" and a button. Each click increases the number by 1.`,
        exercise: {
          en: "What is the starting value of count in this component?",
          ps: "په دې کمپوننټ کې د count پیل ارزښت څه دی؟",
        },
        answer: {
          en: "0, because useState(0) sets the initial value.",
          ps: "0 دی، ځکه useState(0) لومړنی ارزښت ټاکي.",
        },
      },
      {
        slug: "events",
        title: { en: "Handling Events", ps: "ایوېنټونه اداره کول" },
        body: {
          en: `React handles user actions with props like onClick, onChange, and onSubmit. You pass a function, and React calls it when the event happens. Notice the camelCase names and that you pass the function itself, not its result.

Writing onClick={handleClick} is correct; onClick={handleClick()} would run the function immediately during rendering, which is a common beginner mistake. Use an arrow function when you need to pass an argument.

- Event handlers receive an event object with details about the action.
- Tip: name handlers handleClick, handleChange, and so on.`,
          ps: `React د کارن کړنې د onClick، onChange او onSubmit په څېر پراپس سره اداره کوي. تاسو یو فنکشن ورکوئ او React یې هغه وخت رابولي چې ایوېنټ وشي. پام وکړئ نومونه camelCase دي او تاسو پخپله فنکشن ورکوئ، نه یې پایله.

onClick={handleClick} سم دی؛ onClick={handleClick()} به فنکشن سمدستي د ښودلو پر مهال وچلوي، چې د پیل کوونکو عامه تېروتنه ده. کله چې ارګومېنټ لېږلو ته اړتیا لرئ، ارو فنکشن وکاروئ.

- ایوېنټ هېنډلرونه د ایوېنټ ابجیکټ اخلي چې د کړنې جزئیات لري.
- لارښوونه: هېنډلرونو ته handleClick، handleChange او داسې نومونه ورکړئ.`,
        },
        code: `import { useState } from "react";

export default function Greeting() {
  const [message, setMessage] = useState("Press the button");

  function handleClick() {
    setMessage("Hello from ATAL CODE ACADEMY");
  }

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleClick}>Say hello</button>
    </div>
  );
}`,
        output: `First the page shows "Press the button". After clicking, the text changes to "Hello from ATAL CODE ACADEMY".`,
        exercise: {
          en: "Why is onClick={handleClick()} a mistake here?",
          ps: "ولې onClick={handleClick()} دلته تېروتنه ده؟",
        },
        answer: {
          en: "It calls the function during rendering instead of waiting for the click.",
          ps: "دا فنکشن د ښودلو پر مهال چلوي، د کلیک انتظار نه کوي.",
        },
      },
      {
        slug: "lists",
        title: { en: "Rendering Lists", ps: "لېسټونه ښودل" },
        body: {
          en: `To render a list, map over an array and return JSX for each item. React needs a stable key prop on each item so it can tell items apart when the list changes.

Use a unique id from your data as the key whenever possible. Using the array index as key can cause wrong updates when items are added, removed, or reordered.

- map returns a new array of elements that React renders in order.
- Tip: filter or sort the data before mapping, not inside the JSX.`,
          ps: `د لېسټ ښودلو لپاره پر ارې map وکاروئ او د هر عنصر لپاره JSX بېرته راګرځوئ. React هر عنصر ته ثابت key پراپس ته اړتیا لري تر څو کله چې لېسټ بدل شي، عناصر سره بېل کړي.

هر وخت چې کېږي، له خپلو معلوماتو څخه ځانګړی id د key په توګه وکاروئ. د ارې انډېکس د key په توګه کارول هغه وخت ناسم تازه کول رامنځته کولی شي چې عناصر ورزیات، لرې یا بیا تنظیم شي.

- map د عناصرو نوې ارې راګرځوي چې React یې په ترتیب ښيي.
- لارښوونه: معلومات له map مخکې فلټر یا ترتیب کړئ، نه د JSX دننه.`,
        },
        code: `const lessons = [
  { id: 1, title: "Introduction" },
  { id: 2, title: "Components" },
  { id: 3, title: "Props" },
];

export default function LessonList() {
  return (
    <ul>
      {lessons.map((lesson) => (
        <li key={lesson.id}>{lesson.title}</li>
      ))}
    </ul>
  );
}`,
        output: `A bulleted list renders:
- Introduction
- Components
- Props`,
        exercise: {
          en: "Add a fourth lesson with id 4 and title State. What renders?",
          ps: "څلورم درس ورزیات کړئ چې id یې 4 او title یې State وي. څه به ښکاره شي؟",
        },
        answer: {
          en: "The list shows four items, with State as the last bullet.",
          ps: "لېسټ به څلور عناصر وښيي او State به وروستی وي.",
        },
      },
    ],
  },
];
