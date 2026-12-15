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
        slug: "comments",
        title: { en: "Comments in C", ps: "په C کې تبصرې" },
        body: {
          en: `Comments are notes inside your code that the compiler ignores completely. Use them to explain why you wrote something, not what the line obviously does. C supports single-line comments starting with // and multi-line comments wrapped in /* and */.

Good comments help future readers, including yourself after a few weeks. Keep them short and update them when the code changes, because a wrong comment is worse than none.

- // comments out the rest of one line.
- /* ... */ can span many lines.
- Tip: comment out a line temporarily while debugging instead of deleting it.`,
          ps: `تبصرې ستاسو په کوډ کې یادښتونه دي چې کمپایلر یې په بشپړ ډول له پامه غورځوي. دا د دې لپاره وکاروئ چې تشریح کړئ ولې مو څه لیکلي، نه دا چې کرښه څرګند څه کوي. C د // سره یوې کرښې تبصرې او د /* او */ ترمنځ څو کرښو تبصرې ملاتړ کوي.

ښې تبصرې راتلونکو لوستونکو سره مرسته کوي، تاسو پخپله هم له څو اونیو وروسته. لنډې یې وساتئ او کله چې کوډ بدل شي، تبصره هم تازه کړئ، ځکه ناسمه تبصره له نشتوالي څخه بده ده.

- // د یوې کرښې پاتې برخه تبصره کوي.
- /* ... */ څو کرښې نیولی شي.
- لارښوونه: د ډیبګ پر مهال کرښه د ړنګولو پر ځای په لنډمهاله توګه تبصره کړئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    // Print a greeting for the student
    printf("Hello, student!\\n");
    /* This block is a longer note.
       It can continue on the next line. */
    printf("Keep practicing.\\n");
    return 0;
}`,
        output: `Hello, student!
Keep practicing.`,
        exercise: {
          en: "What symbol starts a single-line comment in C?",
          ps: "په C کې کومه نښه د یوې کرښې تبصره پیلوي؟",
        },
        answer: {
          en: "Two slashes: //",
          ps: "دوه سلېشونه: //",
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
        slug: "data-types",
        title: { en: "Data Types in Detail", ps: "د معلوماتو ډولونه په تفصیل سره" },
        body: {
          en: `Every value in C has a type that decides how much memory it uses and what operations make sense. The basic types are int for whole numbers, float and double for decimal numbers, and char for a single character. Modifiers such as long and unsigned adjust the range: unsigned int can never be negative, so it can hold larger positive values.

Choosing the right type matters. Storing a price in an int loses the decimal part, and storing a huge count in a small type can overflow and wrap around to a wrong value.

- Use double instead of float when precision matters.
- sizeof(type) tells you how many bytes a type uses on your system.`,
          ps: `په C کې هر ارزښت یو ډول لري چې ټاکي څومره حافظه کاروي او کوم عملیات پرې سم دي. بنسټیز ډولونه int د بشپړو شمېرو لپاره، float او double د اعشاري شمېرو لپاره او char د یوه توري لپاره دي. بدلونکي لکه long او unsigned حد بدلوي: unsigned int هېڅکله منفي کېدلی نه شي، نو لوی مثبت ارزښتونه ساتلی شي.

د سم ډول ټاکل مهم دي. که بیه په int کې وساتئ، اعشاري برخه یې له لاسه ورکوئ، او که لویه شمېره په کوچني ډول کې وساتئ، له حد څخه اوړي او ناسم ارزښت ورکوي.

- کله چې دقت مهم وي، د float پر ځای double وکاروئ.
- sizeof(type) درته ښيي چې یو ډول ستاسو په سیسټم کې څو بایټه کاروي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int students = 45;
    double average = 82.75;
    char grade = 'A';
    unsigned int views = 120000;

    printf("Students: %d\\n", students);
    printf("Average: %.2f\\n", average);
    printf("Grade: %c\\n", grade);
    printf("Views: %u\\n", views);
    return 0;
}`,
        output: `Students: 45
Average: 82.75
Grade: A
Views: 120000`,
        exercise: {
          en: "Which type is best for storing a temperature like 36.6?",
          ps: "د 36.6 په څېر تودوخې ساتلو لپاره کوم ډول غوره دی؟",
        },
        answer: {
          en: "double (or float), because it keeps the decimal part.",
          ps: "double (یا float)، ځکه اعشاري برخه ساتي.",
        },
      },
      {
        slug: "constants",
        title: { en: "Constants with const", ps: "ثابتونه د const سره" },
        body: {
          en: `A constant is a value that must not change while the program runs, such as the number of days in a week. Marking a variable with const tells the compiler to reject any later attempt to assign a new value to it, catching mistakes early.

By convention, constant names are often written in uppercase letters so readers notice them quickly. Constants also make code easier to update: change the value in one place instead of hunting for the same number everywhere.`,
          ps: `ثابت هغه ارزښت دی چې د پروګرام د چلېدو پر مهال باید بدل نه شي، لکه په اونۍ کې د ورځو شمېر. متغیر په const نښه کول کمپایلر ته وايي چې وروسته د نوي ارزښت ورکولو هره هڅه رد کړي، نو تېروتنې ژر نیول کېږي.

د دود له مخې، د ثابتونو نومونه اکثره په لویو تورو لیکل کېږي تر څو لوستونکي یې ژر وویني. ثابتونه کوډ تازه کول هم اسانوي: ارزښت په یوه ځای کې بدل کړئ، نه دا چې هماغه شمېره هر ځای ولټوئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    const int DAYS_IN_WEEK = 7;
    const double TAX_RATE = 0.05;
    double price = 200.0;

    printf("Days in a week: %d\\n", DAYS_IN_WEEK);
    printf("Tax: %.2f\\n", price * TAX_RATE);
    return 0;
}`,
        output: `Days in a week: 7
Tax: 10.00`,
        exercise: {
          en: "What error appears if you later write DAYS_IN_WEEK = 8; ?",
          ps: "که وروسته DAYS_IN_WEEK = 8; ولیکئ، کومه تېروتنه به راشي؟",
        },
        answer: {
          en: "The compiler refuses, because a const value cannot be changed.",
          ps: "کمپایلر به یې رد کړي، ځکه د const ارزښت بدلېدلی نه شي.",
        },
      },
      {
        slug: "type-conversion",
        title: { en: "Type Conversion", ps: "د ډول بدلول" },
        body: {
          en: `Sometimes C converts a value from one type to another automatically, for example when you add an int to a double the int becomes a double first. This is called implicit conversion and usually moves toward the larger type so nothing is lost.

You can also convert explicitly with a cast, writing the target type in parentheses before the value. A classic case is division: 7 / 2 gives 3 because both are integers, but (double)7 / 2 gives 3.5. Casting to a smaller type can lose data, so do it deliberately.`,
          ps: `کله ناکله C ارزښت له یوه ډول څخه بل ته پخپله بدلوي، د بېلګې په توګه کله چې int له double سره جمع کوئ، int لومړی په double بدلېږي. دې ته ضمني بدلول وايي او معمولاً لوی ډول ته ځي تر څو څه له لاسه ورنه کړي.

تاسو په ښکاره ډول هم بدلولی شئ: هدف ډول له ارزښت مخکې په قوسونو کې ولیکئ. یوه مشهوره بېلګه وېش دی: 7 / 2 ځواب 3 ورکوي ځکه دواړه بشپړې شمېرې دي، خو (double)7 / 2 ځواب 3.5 ورکوي. کوچني ډول ته بدلول معلومات له لاسه ورکولی شي، نو په پام سره یې وکړئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int total = 7;
    int count = 2;

    printf("Integer division: %d\\n", total / count);
    printf("Real division: %.1f\\n", (double)total / count);
    return 0;
}`,
        output: `Integer division: 3
Real division: 3.5`,
        exercise: {
          en: "What is the value of (int)9.8 in C?",
          ps: "په C کې د (int)9.8 ارزښت څه دی؟",
        },
        answer: {
          en: "9 — the decimal part is cut off, not rounded.",
          ps: "9 — اعشاري برخه پرې کېږي، ګردېږي نه.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي (آپریټرونه)" },
        body: {
          en: `Operators are symbols that perform actions on values. Arithmetic operators +, -, *, / and % do math, where % gives the remainder of a division. Assignment operators like += add and store in one step, and ++ increases a value by one.

Comparison operators such as ==, !=, < and > produce true (1) or false (0) in C. Logical operators && (and), || (or) and ! (not) combine conditions. Remember that = assigns while == compares.

- 10 % 3 is 1, because 3 fits into 10 three times with 1 left over.
- Operator precedence decides order: * and / happen before + and -.`,
          ps: `عمل کوونکي هغه نښې دي چې پر ارزښتونو عمل کوي. حسابي عمل کوونکي +، -، *، / او % ریاضي کوي، چې % د وېش پاتې برخه ورکوي. د ورکولو عمل کوونکي لکه += په یوه ګام کې جمع کوي او ساتي، او ++ ارزښت یو زیاتوي.

د پرتلې عمل کوونکي لکه ==، !=، < او > په C کې سم (1) یا ناسم (0) ورکوي. منطقي عمل کوونکي && (او)، || (یا) او ! (نه) شرطونه یوځای کوي. په یاد ولرئ چې = ارزښت ورکوي خو == پرتله کوي.

- 10 % 3 ځواب 1 دی، ځکه 3 په 10 کې درې ځله ځایېږي او 1 پاتې کېږي.
- د عمل کوونکو لومړیتوب ترتیب ټاکي: * او / له + او - مخکې کېږي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int a = 10, b = 3;
    printf("Sum: %d\\n", a + b);
    printf("Remainder: %d\\n", a % b);
    a += 5;
    printf("a after += 5: %d\\n", a);
    printf("a > b: %d\\n", a > b);
    return 0;
}`,
        output: `Sum: 13
Remainder: 1
a after += 5: 15
a > b: 1`,
        exercise: {
          en: "What does 17 % 5 evaluate to?",
          ps: "17 % 5 څه ځواب ورکوي؟",
        },
        answer: {
          en: "2, because 5 fits into 17 three times with 2 left over.",
          ps: "2، ځکه 5 په 17 کې درې ځله ځایېږي او 2 پاتې کېږي.",
        },
      },
      {
        slug: "user-input",
        title: { en: "User Input with scanf", ps: "د scanf په واسطه د کارن انپټ" },
        body: {
          en: `printf sends output to the screen, and scanf reads input from the keyboard. You give scanf a format specifier such as %d and the address of the variable using &, so it knows where to store what the user types.

Always check what the user entered before trusting it. If the user types letters where a number is expected, scanf fails and the variable keeps its old value, so real programs validate input carefully.

- &age means the address of the variable age.
- Tip: print a clear prompt before reading, so the user knows what to type.`,
          ps: `printf سکرین ته آوټپټ لېږي او scanf له کیبورډ څخه انپټ لولي. scanf ته یوه نښه لکه %d او د & په واسطه د متغیر پته ورکوئ، تر څو پوه شي چې د کارن ټایپ شوی ارزښت چېرته وساتي.

تل وګورئ چې کارن څه داخل کړي، مخکې له دې چې باور پرې وکړئ. که کارن د شمېرې پر ځای توري ټایپ کړي، scanf ناکامېږي او متغیر خپل زوړ ارزښت ساتي، نو واقعي پروګرامونه انپټ په پام سره ګوري.

- &age یعنې د age متغیر پته.
- لارښوونه: له لوستلو مخکې روښانه پیغام چاپ کړئ تر څو کارن پوه شي څه ټایپ کړي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int age;
    printf("Enter your age: ");
    scanf("%d", &age);
    printf("Next year you will be %d\\n", age + 1);
    return 0;
}`,
        output: `Enter your age: 20
Next year you will be 21`,
        exercise: {
          en: "Why does scanf need & before the variable name?",
          ps: "scanf ولې د متغیر له نوم مخکې & ته اړتیا لري؟",
        },
        answer: {
          en: "It needs the variable's address so it can store the input there.",
          ps: "د متغیر پتې ته اړتیا لري تر څو انپټ هلته وساتي.",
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
        slug: "switch",
        title: { en: "The switch Statement", ps: "د switch جمله" },
        body: {
          en: `When one value must be compared against many fixed options, switch is clearer than a long chain of else if. The program jumps to the case that matches, runs its statements, and break stops it from falling through into the next case.

The default case runs when nothing matches, similar to a final else. Forgetting break is a common bug: execution continues into the following cases until it finds a break or the end.`,
          ps: `کله چې یو ارزښت له ډېرو ټاکلو انتخابونو سره پرتله کول وي، switch د else if له اوږدې لړۍ څخه روښانه دی. پروګرام برابر case ته ځي، جملې یې چلوي او break یې له بل case ته له لوېدو څخه دروي.

default هغه وخت چلېږي چې هېڅ برابر نه شي، لکه وروستی else. د break هېرول یوه عامه تېروتنه ده: چلېدل بلونو caseونو ته دوام کوي تر څو break یا پای ومومي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int day = 3;
    switch (day) {
        case 1: printf("Saturday\\n"); break;
        case 2: printf("Sunday\\n"); break;
        case 3: printf("Monday\\n"); break;
        default: printf("Another day\\n");
    }
    return 0;
}`,
        output: `Monday`,
        exercise: {
          en: "What prints if day is 9?",
          ps: "که day 9 وي، څه به چاپ شي؟",
        },
        answer: {
          en: "Another day, from the default case.",
          ps: "Another day، له default څخه.",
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
        slug: "break-continue",
        title: { en: "break and continue", ps: "break او continue" },
        body: {
          en: `Inside a loop, break exits the loop immediately, while continue skips the rest of the current round and moves to the next one. Together they let you react to special values without restructuring the whole loop.

Use them sparingly and clearly. A loop with many hidden exits is hard to follow, so prefer a clear condition when you can, and use break for cases like finding the item you were searching for.`,
          ps: `په لوپ کې break سمدستي له لوپ څخه وځي، خو continue د اوسني پړاو پاتې برخه پرېږدي او بل پړاو ته ځي. دواړه درته اجازه درکوي چې له ټول لوپ بدلولو پرته ځانګړو ارزښتونو ته ځواب ورکړئ.

دا په لږ او روښانه ډول وکاروئ. هغه لوپ چې ډېر پټ وتل لري، تعقیبول یې ګران دي، نو چې کولای شئ روښانه شرط وکاروئ او break د هغو حالاتو لپاره وساتئ لکه د لټول شوي شي موندل.`,
        },
        code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 6; i++) {
        if (i == 3) continue;   // skip 3
        if (i == 6) break;      // stop before 6
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
        output: `1 2 4 5`,
        exercise: {
          en: "What would print if the break line were removed?",
          ps: "که د break کرښه لرې شي، څه به چاپ شي؟",
        },
        answer: {
          en: "1 2 4 5 6 — only 3 is skipped.",
          ps: "1 2 4 5 6 — یوازې 3 پرېښودل کېږي.",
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
      {
        slug: "parameters",
        title: { en: "Function Parameters", ps: "د فنکشن پارامیټرونه" },
        body: {
          en: `Parameters are the inputs listed in a function's definition, and arguments are the actual values you pass when calling it. In C, arguments are passed by value: the function receives a copy, so changing a parameter inside does not change the caller's variable.

If a function must modify the caller's data, pass a pointer to it instead, as scanf does. Keeping parameters few and well named makes functions easy to reuse and test.`,
          ps: `پارامیټرونه هغه دننه ارزښتونه دي چې د فنکشن په تعریف کې لیکل کېږي او ارګومېنټونه هغه واقعي ارزښتونه دي چې د رابللو پر مهال یې ورکوئ. په C کې ارګومېنټونه په ارزښت تېرېږي: فنکشن یوه کاپي ترلاسه کوي، نو دننه د پارامیټر بدلول د رابلونکي متغیر نه بدلوي.

که فنکشن باید د رابلونکي معلومات بدل کړي، پر ځای یې پواینټر ورکړئ، لکه scanf چې کوي. لږ او ښه نومول شوي پارامیټرونه فنکشنونه بیا کارول او ازمېل اسانوي.`,
        },
        code: `#include <stdio.h>

void greet(char name[], int lessons) {
    printf("Hello %s, you finished %d lessons\\n", name, lessons);
}

int main(void) {
    greet("Sara", 12);
    greet("Omar", 5);
    return 0;
}`,
        output: `Hello Sara, you finished 12 lessons
Hello Omar, you finished 5 lessons`,
        exercise: {
          en: "In greet(\"Sara\", 12), which values are the arguments?",
          ps: "په greet(\"Sara\", 12) کې کوم ارزښتونه ارګومېنټونه دي؟",
        },
        answer: {
          en: "\"Sara\" and 12.",
          ps: "\"Sara\" او 12.",
        },
      },
      {
        slug: "recursion",
        title: { en: "Recursion", ps: "رېکرژن (ځان رابلل)" },
        body: {
          en: `Recursion is when a function calls itself with a smaller version of the problem. Every recursive function needs a base case that stops the calls, otherwise it calls itself forever and crashes when memory for calls runs out.

Factorial is the classic example: 5! equals 5 times 4!, down to 1! which is 1. Recursion fits problems that are naturally self-similar, like walking folders inside folders, but a simple loop is often clearer for counting.`,
          ps: `رېکرژن هغه دی چې فنکشن ځان د ستونزې په کوچنۍ بڼه رابولي. هر رېکرسیو فنکشن یو بنسټیز حالت ته اړتیا لري چې رابلل ودروي، که نه نو تل به ځان رابولي او کله چې د رابللو حافظه ختمه شي، پروګرام به ودرېږي.

فکټوریل یې مشهوره بېلګه ده: 5! یعنې 5 ضرب 4!، تر 1! پورې چې 1 دی. رېکرژن هغو ستونزو ته ښه دی چې په طبیعي ډول ځان ته ورته وي، لکه په فولډرونو کې دننه فولډرونه، خو د شمېرلو لپاره ساده لوپ اکثره روښانه وي.`,
        },
        code: `#include <stdio.h>

int factorial(int n) {
    if (n <= 1) return 1;          // base case
    return n * factorial(n - 1);   // smaller problem
}

int main(void) {
    printf("5! = %d\\n", factorial(5));
    return 0;
}`,
        output: `5! = 120`,
        exercise: {
          en: "What is factorial(4)?",
          ps: "factorial(4) څو دی؟",
        },
        answer: {
          en: "24, because 4 * 3 * 2 * 1 = 24.",
          ps: "24، ځکه 4 * 3 * 2 * 1 = 24 کېږي.",
        },
      },
      {
        slug: "scope",
        title: { en: "Variable Scope", ps: "د متغیر ساحه (سکوپ)" },
        body: {
          en: `Scope decides where a variable can be used. A variable declared inside a block { } exists only there; this is local scope. A variable declared outside all functions has global scope and is visible everywhere in the file.

Prefer local variables: they cannot be changed accidentally by distant code, and each function can use its own names without clashing. Use globals rarely, mainly for true shared constants.`,
          ps: `ساحه ټاکي چې متغیر چېرته کارېدلی شي. هغه متغیر چې د { } بلاک دننه اعلان شي، یوازې هلته شته؛ دې ته ځایي ساحه وايي. هغه متغیر چې له ټولو فنکشنونو بهر اعلان شي، عمومي ساحه لري او په ټول فایل کې لیدل کېږي.

ځایي متغیرونه غوره کړئ: لرې کوډ یې په ناڅاپي ډول بدلولی نه شي او هر فنکشن خپل نومونه بې له ټکر کارولی شي. عمومي متغیرونه لږ وکاروئ، په ځانګړي ډول د واقعي ګډو ثابتونو لپاره.`,
        },
        code: `#include <stdio.h>

int totalLessons = 30;   // global

int main(void) {
    int finished = 12;   // local to main
    printf("Finished %d of %d lessons\\n", finished, totalLessons);
    return 0;
}`,
        output: `Finished 12 of 30 lessons`,
        exercise: {
          en: "Can another function use the variable finished?",
          ps: "ایا بل فنکشن finished متغیر کارولی شي؟",
        },
        answer: {
          en: "No. It is local to main and exists only inside main.",
          ps: "نه. دا د main ځایي متغیر دی او یوازې د main دننه شته.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "ارې ګانې" },
        body: {
          en: `An array stores many values of the same type under one name, like the scores of a whole class. You reach each element by its index, and counting starts at 0, so the first element is scores[0] and the last of five elements is scores[4].

C does not check your index for you. Reading past the end of an array reads unrelated memory and can crash the program or produce nonsense, so always keep indexes inside the size.`,
          ps: `ارې ډېر ارزښتونه چې یو ډول وي، تر یوه نوم لاندې ساتي، لکه د ټول ټولګي نمرې. هر عنصر ته یې په انډېکس رسېږئ او شمېرل له 0 څخه پیلېږي، نو لومړی عنصر scores[0] دی او د پنځو عناصرو وروستی scores[4] دی.

C ستاسو انډېکس نه ګوري. له ارې څخه بهر لوستل بې اړیکې حافظه لولي او پروګرام درولی یا بې مانا پایله ورکولی شي، نو تل انډېکسونه د اندازې دننه وساتئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int scores[4] = {85, 92, 74, 88};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += scores[i];
    }
    printf("First: %d\\n", scores[0]);
    printf("Sum: %d\\n", sum);
    return 0;
}`,
        output: `First: 85
Sum: 339`,
        exercise: {
          en: "What is scores[2] in the example?",
          ps: "په بېلګه کې scores[2] څو دی؟",
        },
        answer: {
          en: "74, the third element.",
          ps: "74، درېیم عنصر.",
        },
      },
      {
        slug: "multidimensional-arrays",
        title: { en: "Multidimensional Arrays", ps: "څو بعدي ارې ګانې" },
        body: {
          en: `A two-dimensional array is like a table with rows and columns, useful for seating plans, game boards, and marks for several subjects. You declare it with two sizes, such as int marks[2][3] for 2 rows and 3 columns.

Nested loops visit every cell: the outer loop walks rows and the inner loop walks columns. Keep the order consistent so you do not mix up rows and columns.`,
          ps: `دوه بعدي ارې د جدول په څېر ده چې کرښې او کالمونه لري، د ناستې پلان، لوبې تختې او د څو مضمونونو نمرو لپاره ګټوره ده. دا په دوو اندازو اعلانوئ، لکه int marks[2][3] د 2 کرښو او 3 کالمونو لپاره.

دننه لوپونه هرې خانې ته ځي: بهرنی لوپ کرښې او دننی لوپ کالمونه ګرځي. ترتیب ثابت وساتئ تر څو کرښې او کالمونه سره ګډ نه کړئ.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int marks[2][3] = {{80, 90, 70}, {60, 75, 85}};
    for (int row = 0; row < 2; row++) {
        for (int col = 0; col < 3; col++) {
            printf("%d ", marks[row][col]);
        }
        printf("\\n");
    }
    return 0;
}`,
        output: `80 90 70
60 75 85`,
        exercise: {
          en: "What is marks[1][0]?",
          ps: "marks[1][0] څو دی؟",
        },
        answer: {
          en: "60, the first value of the second row.",
          ps: "60، د دوهمې کرښې لومړی ارزښت.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "سټرېنګونه (متنونه)" },
        body: {
          en: `C has no separate string type. A string is an array of char ending with a special zero character '\\\\0' that marks the end. When you write char name[] = \\"Ahmad\\";, the compiler adds that terminator for you, so the array holds six characters, not five.

Print strings with %s. If the terminator is missing, printf keeps reading memory past your text until it happens to find a zero byte, which prints garbage or crashes.`,
          ps: `C جلا سټرېنګ ډول نه لري. سټرېنګ د char ارې ده چې په ځانګړي صفر توري '\\\\0' پای ته رسېږي او پای ښيي. کله چې char name[] = \\"Ahmad\\"; ولیکئ، کمپایلر دا پای نښه پخپله ورزیاتوي، نو ارې شپږ توري لري، نه پنځه.

سټرېنګونه په %s چاپ کړئ. که پای نښه نه وي، printf له متن څخه ورهاخوا حافظه لولي تر څو صفر بایټ ومومي، چې بې مانا متن چاپوي یا پروګرام دروي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    char city[] = "Kabul";
    printf("City: %s\\n", city);
    printf("First letter: %c\\n", city[0]);
    city[0] = 'k';
    printf("Changed: %s\\n", city);
    return 0;
}`,
        output: `City: Kabul
First letter: K
Changed: kabul`,
        exercise: {
          en: "How many characters are stored for \"Kabul\" including the terminator?",
          ps: "د \"Kabul\" لپاره له پای نښې سره څو توري ساتل کېږي؟",
        },
        answer: {
          en: "6: five letters plus '\\0'.",
          ps: "6: پنځه توري او '\\0'.",
        },
      },
      {
        slug: "string-functions",
        title: { en: "String Functions", ps: "د سټرېنګ فنکشنونه" },
        body: {
          en: `The <string.h> library gives ready-made tools for text: strlen counts characters, strcpy copies one string into another, strcat joins strings, and strcmp compares them, returning 0 when they are equal.

These functions trust that the destination array is big enough. Copying a long string into a small array overflows memory, a serious security bug, so always size your buffers generously and check lengths.`,
          ps: `د <string.h> لایبرېري د متن لپاره چمتو وسایل درکوي: strlen توري شمېري، strcpy یو سټرېنګ بل ته کاپي کوي، strcat سټرېنګونه نښلوي او strcmp یې پرتله کوي، چې د برابرۍ پر مهال 0 راګرځوي.

دا فنکشنونه باور کوي چې هدف ارې کافي لویه ده. اوږد سټرېنګ په کوچنۍ ارې کې کاپي کول حافظه له حد څخه اړوي، چې جدي امنیتي تېروتنه ده، نو تل خپلې ارې ګانې لویې وټاکئ او اوږدوالی وګورئ.`,
        },
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char first[] = "ATAL";
    char full[30];
    strcpy(full, first);
    strcat(full, " CODE ACADEMY");
    printf("%s\\n", full);
    printf("Length: %zu\\n", strlen(full));
    return 0;
}`,
        output: `ATAL CODE ACADEMY
Length: 17`,
        exercise: {
          en: "What does strcmp(\"cat\", \"cat\") return?",
          ps: "strcmp(\"cat\", \"cat\") څه راګرځوي؟",
        },
        answer: {
          en: "0, because the strings are equal.",
          ps: "0، ځکه سټرېنګونه برابر دي.",
        },
      },
      {
        slug: "pointers",
        title: { en: "Pointers", ps: "پواینټرونه" },
        body: {
          en: `A pointer stores the memory address of another variable instead of a plain value. You declare it with *, get an address with &, and read or change the value at that address by dereferencing with * again.

Pointers are why C is powerful: functions can modify caller's data, large data can be shared without copying, and memory can be managed by hand. They are also why C demands care, because a wrong address corrupts memory silently.`,
          ps: `پواینټر د بل متغیر د حافظې پته ساتي، نه ساده ارزښت. دا په * اعلانوئ، پته په & اخلئ او په هغه پته ارزښت بیا په * سره لولئ یا بدلوئ.

پواینټرونه د C د ځواک لامل دي: فنکشنونه د رابلونکي معلومات بدلولی شي، لوی معلومات بې له کاپي شریکېدلی شي او حافظه په لاس اداره کېدلی شي. همدا د پام لامل هم دي، ځکه ناسمه پته حافظه په چوپتیا خرابوي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int score = 85;
    int *p = &score;
    printf("Value: %d\\n", *p);
    *p = 90;
    printf("Score now: %d\\n", score);
    return 0;
}`,
        output: `Value: 85
Score now: 90`,
        exercise: {
          en: "In the example, what does &score mean?",
          ps: "په بېلګه کې &score څه مانا لري؟",
        },
        answer: {
          en: "The memory address where score is stored.",
          ps: "هغه د حافظې پته چې score پکې ساتل شوی.",
        },
      },
      {
        slug: "pointers-and-arrays",
        title: { en: "Pointers and Arrays", ps: "پواینټرونه او ارې ګانې" },
        body: {
          en: `Arrays and pointers are closely related in C. The name of an array acts like a pointer to its first element, so scores[2] and *(scores + 2) mean the same thing. Adding 1 to a pointer moves it by one element, not one byte, because the compiler knows the element size.

This is why functions that receive arrays actually receive a pointer, and must also be told how many elements there are. The size information does not travel with the pointer.`,
          ps: `ارې ګانې او پواینټرونه په C کې نږدې اړیکه لري. د ارې نوم د لومړي عنصر د پواینټر په څېر چلند کوي، نو scores[2] او *(scores + 2) یوه مانا لري. پواینټر ته 1 ورزیاتول یې یو عنصر مخکې وړي، نه یو بایټ، ځکه کمپایلر د عنصر اندازه پېژني.

همدا لامل دی چې هغه فنکشنونه چې ارې اخلي، په واقعیت کې پواینټر اخلي او باید ورته وویل شي چې څو عناصر دي. د اندازې معلومات له پواینټر سره نه ځي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    int scores[4] = {85, 92, 74, 88};
    int *p = scores;
    printf("First: %d\\n", *p);
    printf("Third: %d\\n", *(p + 2));
    printf("Same as index: %d\\n", scores[2]);
    return 0;
}`,
        output: `First: 85
Third: 74
Same as index: 74`,
        exercise: {
          en: "What does *(p + 1) give in the example?",
          ps: "په بېلګه کې *(p + 1) څه ورکوي؟",
        },
        answer: {
          en: "92, the second element.",
          ps: "92، دوهم عنصر.",
        },
      },
      {
        slug: "structures",
        title: { en: "Structures (struct)", ps: "سټرکچرونه (struct)" },
        body: {
          en: `A struct groups related values of different types into one unit, like a student with a name, age, and score. You define the shape once with struct, then create variables of that type and reach members with the dot operator.

Structs are the foundation for organizing real data in C and the ancestor of classes in C++. An array of structs can hold a whole class list, each element one complete student.`,
          ps: `struct اړوند ارزښتونه چې بېلابېل ډولونه لري، په یوه واحد کې راټولوي، لکه زده کوونکی له نوم، عمر او نمرې سره. بڼه یې یو ځل په struct تعریفوئ، بیا د همدې ډول متغیرونه جوړوئ او غړو ته یې په ټکي رسېږئ.

سټرکچرونه په C کې د واقعي معلوماتو تنظیم بنسټ دي او په C++ کې د کلاسونو نیکه دي. د سټرکچرونو ارې د ټول ټولګي لېسټ ساتلی شي، هر عنصر یو بشپړ زده کوونکی.`,
        },
        code: `#include <stdio.h>
#include <string.h>

struct Student {
    char name[30];
    int age;
    double score;
};

int main(void) {
    struct Student s;
    strcpy(s.name, "Ahmad");
    s.age = 20;
    s.score = 87.5;
    printf("%s, age %d, score %.1f\\n", s.name, s.age, s.score);
    return 0;
}`,
        output: `Ahmad, age 20, score 87.5`,
        exercise: {
          en: "Which operator accesses a struct member?",
          ps: "کوم عمل کوونکی د struct غړي ته رسېږي؟",
        },
        answer: {
          en: "The dot operator, as in s.age.",
          ps: "ټکی، لکه په s.age کې.",
        },
      },
      {
        slug: "enums",
        title: { en: "Enums", ps: "اینمونه (enum)" },
        body: {
          en: `An enum creates a type with a fixed set of named values, such as the days of a week or the status of an order. Behind the scenes the values are integers starting at 0, but in code you use readable names instead of mystery numbers.

Enums make switch statements clearer and prevent invalid values from being used by accident. You can also assign specific numbers when the values must match an external system.`,
          ps: `enum یو ډول جوړوي چې ټاکلې نومول شوې ارزښتونه لري، لکه د اونۍ ورځې یا د امر حالت. تر شا ارزښتونه بشپړې شمېرې دي چې له 0 پیلېږي، خو په کوډ کې د پټو شمېرو پر ځای لوستل کېدونکي نومونه کاروئ.

اینمونه switch روښانه کوي او مخنیوی کوي چې ناسم ارزښتونه په ناڅاپي ډول وکارېږي. تاسو ځانګړې شمېرې هم ورکولی شئ کله چې ارزښتونه باید له بهرني سیسټم سره برابر وي.`,
        },
        code: `#include <stdio.h>

enum Level { BEGINNER, INTERMEDIATE, ADVANCED };

int main(void) {
    enum Level myLevel = INTERMEDIATE;
    printf("Level number: %d\\n", myLevel);
    if (myLevel == INTERMEDIATE) {
        printf("Keep going, you are in the middle.\\n");
    }
    return 0;
}`,
        output: `Level number: 1
Keep going, you are in the middle.`,
        exercise: {
          en: "What number does ADVANCED have in the example?",
          ps: "په بېلګه کې ADVANCED کومه شمېره لري؟",
        },
        answer: {
          en: "2, because counting starts at 0.",
          ps: "2، ځکه شمېرل له 0 پیلېږي.",
        },
      },
      {
        slug: "memory-management",
        title: { en: "Memory Management", ps: "د حافظې اداره کول" },
        body: {
          en: `Normal variables live on the stack and disappear when their function returns. When you need memory whose size is known only while the program runs, request it from the heap with malloc and release it with free when you are done.

Forgetting to free causes a memory leak; freeing twice or using freed memory crashes or corrupts the program. Always check that malloc did not return NULL before using the memory.`,
          ps: `عادي متغیرونه په سټک کې وي او کله چې فنکشن یې بېرته راشي، ورکېږي. کله چې داسې حافظې ته اړتیا لرئ چې اندازه یې یوازې د چلېدو پر مهال معلومېږي، له هیپ څخه یې په malloc وغواړئ او کله چې خلاص شئ، په free یې خوشې کړئ.

د free هېرول د حافظې لیک لامل کېږي؛ دوه ځله خوشې کول یا خوشې شوې حافظه کارول پروګرام دروي یا خرابوي. تل وګورئ چې malloc NULL نه وي راګرځولی، مخکې له دې چې حافظه وکاروئ.`,
        },
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 3;
    int *scores = malloc(n * sizeof(int));
    if (scores == NULL) return 1;
    scores[0] = 85; scores[1] = 92; scores[2] = 74;
    printf("Second score: %d\\n", scores[1]);
    free(scores);
    return 0;
}`,
        output: `Second score: 92`,
        exercise: {
          en: "Which function releases memory obtained with malloc?",
          ps: "کوم فنکشن هغه حافظه خوشې کوي چې په malloc اخیستل شوې؟",
        },
        answer: {
          en: "free(), called once with the same pointer.",
          ps: "free()، یو ځل له هماغه پواینټر سره.",
        },
      },
      {
        slug: "file-handling",
        title: { en: "File Handling", ps: "د فایلونو اداره کول" },
        body: {
          en: `Programs often need to save data after they close. In C you open a file with fopen, write with fprintf or read with fscanf, and close it with fclose. The mode decides the direction: \\"w\\" writes and replaces, \\"a\\" appends, and \\"r\\" reads.

Always check whether fopen returned NULL, which means the file could not be opened, perhaps because it does not exist or permission is missing. Closing files flushes buffered data to disk.`,
          ps: `پروګرامونه اکثره اړتیا لري چې له تړل کېدو وروسته معلومات وساتي. په C کې فایل په fopen پرانیزئ، په fprintf لیکئ یا په fscanf لولئ او په fclose یې تړئ. حالت لوری ټاکي: \\"w\\" لیکي او بدلوي، \\"a\\" ورزیاتوي او \\"r\\" لولي.

تل وګورئ چې fopen NULL راګرځولی که نه، چې مانا یې فایل نه شو پرانستل کېدلی، ښايي ځکه چې نشته یا اجازه نشته. فایلونه تړل ساتل شوي معلومات ډیسک ته لېږي.`,
        },
        code: `#include <stdio.h>

int main(void) {
    FILE *f = fopen("notes.txt", "w");
    if (f == NULL) {
        printf("Could not open file\\n");
        return 1;
    }
    fprintf(f, "Lesson 1 finished\\n");
    fclose(f);
    printf("Saved to notes.txt\\n");
    return 0;
}`,
        output: `Saved to notes.txt`,
        exercise: {
          en: "Which mode opens a file for reading?",
          ps: "کوم حالت فایل د لوستلو لپاره پرانيزي؟",
        },
        answer: {
          en: "\"r\" — and fopen returns NULL if the file is missing.",
          ps: "\"r\" — او که فایل نه وي، fopen NULL راګرځوي.",
        },
      },
      {
        slug: "preprocessor",
        title: { en: "The Preprocessor", ps: "پري پروسېسر" },
        body: {
          en: `Before compilation, the preprocessor handles lines starting with #. #include inserts the contents of a header file, and #define creates a macro: a name that is replaced by text wherever it appears.

Macros are simple text replacement, not variables, so wrap expressions in parentheses to avoid surprises. Modern C prefers const variables and real functions where possible, reserving macros for constants and conditional compilation.`,
          ps: `له کمپایل مخکې، پري پروسېسر هغه کرښې اداره کوي چې په # پیلېږي. #include د هیډر فایل منځپانګه دننه کوي او #define ماکرو جوړوي: یو نوم چې هر چېرته راشي، په متن بدلېږي.

ماکروګانې ساده متن بدلول دي، متغیرونه نه دي، نو عبارتونه په قوسونو کې ونیسئ تر څو له حیرانتیا مخنیوی وشي. عصري C چې کولای شي const متغیرونه او واقعي فنکشنونه غوره ګڼي او ماکروګانې د ثابتونو او شرطي کمپایل لپاره ساتي.`,
        },
        code: `#include <stdio.h>
#define MAX_SCORE 100
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("Max score: %d\\n", MAX_SCORE);
    printf("Square of 6: %d\\n", SQUARE(6));
    return 0;
}`,
        output: `Max score: 100
Square of 6: 36`,
        exercise: {
          en: "When are #define macros replaced?",
          ps: "#define ماکروګانې کله بدلېږي؟",
        },
        answer: {
          en: "Before compilation, by the preprocessor.",
          ps: "له کمپایل مخکې، د پري پروسېسر په واسطه.",
        },
      },
      {
        slug: "math-functions",
        title: { en: "Math Functions", ps: "د ریاضي فنکشنونه" },
        body: {
          en: `The <math.h> library provides functions such as sqrt for square root, pow for powers, fabs for absolute value, and ceil and floor for rounding up or down. They work with double values and return double results.

On some Linux systems you must link the math library explicitly with -lm when compiling. Remember that these functions expect angles in radians, not degrees, for sin and cos.`,
          ps: `د <math.h> لایبرېري فنکشنونه درکوي لکه sqrt د مربع ریښې لپاره، pow د توان لپاره، fabs د مطلق ارزښت لپاره او ceil او floor د پورته یا ښکته ګردولو لپاره. دا له double ارزښتونو سره کار کوي او double پایلې راګرځوي.

په ځینو لینکس سیسټمونو کې باید د کمپایل پر مهال د ریاضي لایبرېري په ښکاره ډول په -lm سره ونښلوئ. په یاد ولرئ چې دا فنکشنونه د sin او cos لپاره زاویې په رېډین کې غواړي، نه په درجو کې.`,
        },
        code: `#include <stdio.h>
#include <math.h>

int main(void) {
    printf("sqrt(81) = %.0f\\n", sqrt(81));
    printf("2^10 = %.0f\\n", pow(2, 10));
    printf("ceil(4.2) = %.0f\\n", ceil(4.2));
    return 0;
}`,
        output: `sqrt(81) = 9
2^10 = 1024
ceil(4.2) = 5`,
        exercise: {
          en: "What does floor(4.9) return?",
          ps: "floor(4.9) څه راګرځوي؟",
        },
        answer: {
          en: "4.0 — it rounds down.",
          ps: "4.0 — ښکته ګردوي.",
        },
      },
      {
        slug: "project",
        title: { en: "Mini Project: Grade Calculator", ps: "کوچنۍ پروژه: د نمرو حسابوونکی" },
        body: {
          en: `This project combines arrays, loops, functions, and conditions into a small grade calculator. It stores five scores, computes the average with a function, and prints a message based on the result.

Try extending it yourself: read the scores with scanf, find the highest score, or count how many scores are above the average. Building small complete programs like this is how the separate lessons become real skill.`,
          ps: `دا پروژه ارې ګانې، لوپونه، فنکشنونه او شرطونه په یوه کوچني د نمرو حسابوونکي کې یوځای کوي. پنځه نمرې ساتي، اوسط یې په فنکشن حسابوي او د پایلې پر بنسټ پیغام چاپوي.

پخپله یې پراخه کړئ: نمرې په scanf ولولئ، تر ټولو لوړه نمره ومومئ یا وشمېرئ چې څو نمرې له اوسط څخه لوړې دي. د داسې کوچنیو بشپړو پروګرامونو جوړول هغه لاره ده چې جلا درسونه په واقعي مهارت بدلوي.`,
        },
        code: `#include <stdio.h>

double average(int scores[], int count) {
    int sum = 0;
    for (int i = 0; i < count; i++) sum += scores[i];
    return (double)sum / count;
}

int main(void) {
    int scores[5] = {85, 92, 74, 88, 66};
    double avg = average(scores, 5);
    printf("Average: %.1f\\n", avg);
    if (avg >= 80) printf("Great work!\\n");
    else printf("Keep practicing.\\n");
    return 0;
}`,
        output: `Average: 81.0
Great work!`,
        exercise: {
          en: "How could you also print the highest score?",
          ps: "څنګه تر ټولو لوړه نمره هم چاپولی شئ؟",
        },
        answer: {
          en: "Loop through the array keeping the largest value seen so far, starting from scores[0].",
          ps: "په ارې کې وګرځئ او تر ټولو لوی لیدل شوی ارزښت وساتئ، له scores[0] څخه پیل وکړئ.",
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
        slug: "comments",
        title: { en: "Comments in C++", ps: "په C++ کې تبصرې" },
        body: {
          en: `Comments explain your thinking to human readers and are ignored by the compiler. C++ supports // for a single line and /* ... */ for a block covering several lines, just like C.

Write comments about why a decision was made, not a translation of obvious code. A short note above a tricky calculation saves the next reader from reverse-engineering your intent.`,
          ps: `تبصرې ستاسو فکر انساني لوستونکو ته تشریح کوي او کمپایلر یې له پامه غورځوي. C++ د یوې کرښې لپاره // او د څو کرښو لپاره /* ... */ ملاتړ کوي، لکه C.

تبصرې د دې په اړه ولیکئ چې پرېکړه ولې شوې، نه د څرګند کوډ ژباړه. د یوه سخت حساب پورته لنډ یادښت بل لوستونکی ستاسو د موخې له اټکل کولو څخه ژغوري.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    // Greet the new student
    cout << "Welcome to C++" << endl;
    /* The next line is a reminder
       for the whole class. */
    cout << "Practice every day" << endl;
    return 0;
}`,
        output: `Welcome to C++
Practice every day`,
        exercise: {
          en: "Which comment style can cover several lines?",
          ps: "کوم ډول تبصره څو کرښې نیولی شي؟",
        },
        answer: {
          en: "The block comment: /* ... */",
          ps: "بلاک تبصره: /* ... */",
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
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: `C++ is strongly typed: every variable declares what kind of value it holds. Common types are int for whole numbers, double for decimals, char for one character, bool for true or false, and string for text from the standard library.

Choosing a fitting type prevents silent errors, such as storing a decimal average in an int and losing the fraction. The bool type is especially useful for flags like isPassed.`,
          ps: `C++ قوي ډولونه لري: هر متغیر اعلانوي چې کوم ډول ارزښت ساتي. عام ډولونه int د بشپړو شمېرو لپاره، double د اعشاري لپاره، char د یوه توري لپاره، bool د سم یا ناسم لپاره او string له سټنډرډ لایبرېرۍ څخه د متن لپاره دي.

د مناسب ډول ټاکل له چوپو تېروتنو مخنیوی کوي، لکه اعشاري اوسط په int کې ساتل او برخه یې له لاسه ورکول. bool ډول په ځانګړي ډول د isPassed په څېر نښو لپاره ګټور دی.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 20;
    double score = 87.5;
    bool passed = true;
    string name = "Ahmad";
    cout << name << ", age " << age << endl;
    cout << "Score: " << score << endl;
    cout << "Passed: " << passed << endl;
    return 0;
}`,
        output: `Ahmad, age 20
Score: 87.5
Passed: 1`,
        exercise: {
          en: "Why does true print as 1?",
          ps: "ولې true د 1 په توګه چاپېږي؟",
        },
        answer: {
          en: "By default cout prints bool values as 1 and 0; use boolalpha to print true/false.",
          ps: "په عادي ډول cout د bool ارزښتونه 1 او 0 چاپوي؛ د true/false لپاره boolalpha وکاروئ.",
        },
      },
      {
        slug: "constants",
        title: { en: "Constants", ps: "ثابتونه" },
        body: {
          en: `Mark a variable const when its value must never change after initialization, such as a maximum score or a tax rate. The compiler then stops any accidental assignment, turning a silent bug into a clear error message.

Constants also document intent: a named MAX_STUDENTS explains itself better than the bare number 40 scattered through the code, and changing it later means editing one line.`,
          ps: `متغیر هغه وخت const نښه کړئ چې ارزښت یې له لومړني ورکولو وروسته هېڅکله بدل نه شي، لکه تر ټولو لوړه نمره یا د مالیې کچه. کمپایلر بیا هر ناڅاپي ورکول دروي او چوپه تېروتنه په روښانه پیغام بدلوي.

ثابتونه موخه هم روښانوي: نومول شوی MAX_STUDENTS ځان تر هغه 40 شمېرې ښه تشریح کوي چې په کوډ کې خپره وي، او وروسته یې بدلول یعنې یوه کرښه سمول.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    const int MAX_SCORE = 100;
    int score = 85;
    cout << "Score: " << score << " / " << MAX_SCORE << endl;
    cout << "Points left: " << MAX_SCORE - score << endl;
    return 0;
}`,
        output: `Score: 85 / 100
Points left: 15`,
        exercise: {
          en: "What happens if you assign MAX_SCORE = 90; later?",
          ps: "که وروسته MAX_SCORE = 90; ورکړئ، څه به وشي؟",
        },
        answer: {
          en: "A compile error, because const values cannot change.",
          ps: "د کمپایل تېروتنه، ځکه د const ارزښتونه بدلېدلی نه شي.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: `Operators perform actions on values. Arithmetic operators + - * / % do math, comparison operators == != < > <= >= compare, and logical operators && || ! combine true/false conditions.

Assignment shortcuts like += and ++ update a variable in place. Remember the difference between = (assign) and == (compare); writing if (x = 5) assigns 5 and is almost always a bug, and many compilers warn about it.`,
          ps: `عمل کوونکي پر ارزښتونو عمل کوي. حسابي عمل کوونکي + - * / % ریاضي کوي، د پرتلې عمل کوونکي == != < > <= >= پرتله کوي او منطقي عمل کوونکي && || ! سم/ناسم شرطونه یوځای کوي.

لنډې لارې لکه += او ++ متغیر په ځای کې تازه کوي. د = (ورکول) او == (پرتلې) توپیر په یاد ولرئ؛ if (x = 5) لیکل 5 ورکوي او نږدې تل تېروتنه وي، ډېر کمپایلرونه یې په اړه خبرداری ورکوي.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    int a = 17, b = 5;
    cout << "Sum: " << a + b << endl;
    cout << "Remainder: " << a % b << endl;
    cout << "a greater than b: " << (a > b) << endl;
    a++;
    cout << "a after ++: " << a << endl;
    return 0;
}`,
        output: `Sum: 22
Remainder: 2
a greater than b: 1
a after ++: 18`,
        exercise: {
          en: "What is 20 % 6?",
          ps: "20 % 6 څو دی؟",
        },
        answer: {
          en: "2.",
          ps: "2.",
        },
      },
      {
        slug: "user-input",
        title: { en: "User Input with cin", ps: "د cin په واسطه انپټ" },
        body: {
          en: `cout prints output and cin reads input from the keyboard. The >> operator extracts a value into a variable, skipping spaces, so reading a full name with spaces needs getline instead.

Programs should not blindly trust input. Check ranges, for example that an age is not negative, before using the value in calculations.`,
          ps: `cout آوټپټ چاپوي او cin له کیبورډ څخه انپټ لولي. >> عمل کوونکی ارزښت متغیر ته راوړي او تشې پرېږدي، نو د تشو سره بشپړ نوم لوستل getline ته اړتیا لري.

پروګرامونه باید په ړانده ډول پر انپټ باور ونه کړي. حدود وګورئ، د بېلګې په توګه عمر منفي نه وي، مخکې له دې چې ارزښت په حسابونو کې وکاروئ.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int lessons;
    cout << "Your name: ";
    cin >> name;
    cout << "Lessons finished: ";
    cin >> lessons;
    cout << name << " finished " << lessons << " lessons" << endl;
    return 0;
}`,
        output: `Your name: Sara
Lessons finished: 12
Sara finished 12 lessons`,
        exercise: {
          en: "Which function reads a whole line including spaces?",
          ps: "کوم فنکشن ټوله کرښه له تشو سره لولي؟",
        },
        answer: {
          en: "getline(cin, name)",
          ps: "getline(cin, name)",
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
        slug: "switch",
        title: { en: "The switch Statement", ps: "د switch جمله" },
        body: {
          en: `switch compares one integer or character value against a list of case labels. When a case matches, its statements run until break leaves the switch; without break, execution falls through into the next case.

Use switch when options are fixed values like menu choices or grades. For ranges, such as score >= 90, an if-else chain is the right tool instead.`,
          ps: `switch یو بشپړ یا توري ارزښت د case نښو له لېسټ سره پرتله کوي. کله چې case برابر شي، جملې یې تر break پورې چلېږي چې له switch څخه وځي؛ بې له break، چلېدل بل case ته لوېږي.

switch هغه وخت وکاروئ چې انتخابونه ټاکلي ارزښتونه وي لکه د مینو انتخابونه یا درجې. د حدودو لپاره، لکه score >= 90، if-else لړۍ سم وسیله ده.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    char grade = 'B';
    switch (grade) {
        case 'A': cout << "Excellent" << endl; break;
        case 'B': cout << "Very good" << endl; break;
        case 'C': cout << "Good" << endl; break;
        default: cout << "Keep working" << endl;
    }
    return 0;
}`,
        output: `Very good`,
        exercise: {
          en: "What prints when grade is 'A' but its break is removed?",
          ps: "کله چې grade 'A' وي خو break یې لرې شي، څه به چاپ شي؟",
        },
        answer: {
          en: "Excellent and then Very good, because execution falls through.",
          ps: "Excellent او بیا Very good، ځکه چلېدل بل case ته لوېږي.",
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
        slug: "break-continue",
        title: { en: "break and continue", ps: "break او continue" },
        body: {
          en: `break leaves a loop immediately, and continue jumps to the next round, skipping the rest of the current one. They are handy for stopping a search once the target is found, or skipping values you do not want to process.

Keep loop exits visible and few. If readers must hunt for hidden breaks, the loop logic becomes hard to trust.`,
          ps: `break سمدستي له لوپ څخه وځي او continue بل پړاو ته ځي، د اوسني پاتې برخه پرېږدي. دا د لټون درولو لپاره ګټور دي کله چې هدف وموندل شي، یا د هغو ارزښتونو پرېښودو لپاره چې نه یې غواړئ پروسس کړئ.

د لوپ وتل ښکاره او لږ وساتئ. که لوستونکي باید پټ breakونه ولټوي، د لوپ منطق باور کول ګرانېږي.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 8; i++) {
        if (i % 2 == 0) continue;  // skip even numbers
        if (i > 5) break;          // stop after 5
        cout << i << " ";
    }
    cout << endl;
    return 0;
}`,
        output: `1 3 5`,
        exercise: {
          en: "Which numbers are skipped by continue here?",
          ps: "دلته continue کومې شمېرې پرېږدي؟",
        },
        answer: {
          en: "The even numbers 2, 4, 6, 8 (though break stops the loop at 7).",
          ps: "جفتې شمېرې 2، 4، 6، 8 (که څه هم break لوپ په 7 دروي).",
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
      {
        slug: "parameters",
        title: { en: "Function Parameters", ps: "د فنکشن پارامیټرونه" },
        body: {
          en: `Parameters receive values when a function is called. By default C++ passes by value, meaning the function works on a copy. Add & to pass by reference when the function should modify the original or when copying a large object would be wasteful.

A const reference, such as const string&, is the best of both: no copy is made, yet the function promises not to change the argument.`,
          ps: `پارامیټرونه هغه وخت ارزښتونه ترلاسه کوي چې فنکشن راوبلل شي. په عادي ډول C++ په ارزښت تېروي، یعنې فنکشن پر کاپي کار کوي. & ورزیات کړئ چې په ریفرنس تېر شي کله چې فنکشن باید اصلي بدل کړي یا د لوی ابجیکټ کاپي کول ضایع وي.

const ریفرنس، لکه const string&، د دواړو غوره دی: کاپي نه جوړېږي، خو فنکشن ژمنه کوي چې ارګومېنټ به نه بدلوي.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

void addBonus(int &score) {
    score += 5;
}

void show(const string &name) {
    cout << "Student: " << name << endl;
}

int main() {
    int score = 80;
    addBonus(score);
    show("Ahmad");
    cout << "Score: " << score << endl;
    return 0;
}`,
        output: `Student: Ahmad
Score: 85`,
        exercise: {
          en: "Why did score change after addBonus?",
          ps: "ولې له addBonus وروسته score بدل شو؟",
        },
        answer: {
          en: "It was passed by reference (int &), so the function modified the original.",
          ps: "دا په ریفرنس (int &) تېر شو، نو فنکشن اصلي بدل کړ.",
        },
      },
      {
        slug: "function-overloading",
        title: { en: "Function Overloading", ps: "د فنکشن اوورلوډینګ" },
        body: {
          en: `Overloading lets several functions share one name as long as their parameter lists differ in type or count. The compiler picks the version that matches your arguments, so add can work for both int and double values.

Overloading keeps related operations under one clear name. Only the parameters matter for choosing; changing just the return type is not enough to create an overload.`,
          ps: `اوورلوډینګ څو فنکشنونو ته اجازه ورکوي چې یو نوم شریک کړي، تر څو چې د پارامیټرونو لېسټ یې په ډول یا شمېر کې توپیر ولري. کمپایلر هغه بڼه ټاکي چې ستاسو له ارګومېنټونو سره برابره وي، نو add د int او double دواړو لپاره کار کولی شي.

اوورلوډینګ اړوند عملیات تر یوه روښانه نوم لاندې ساتي. د ټاکلو لپاره یوازې پارامیټرونه مهم دي؛ یوازې د بېرته راګرځېدو ډول بدلول د اوورلوډ جوړولو لپاره کافي نه دي.`,
        },
        code: `#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

int main() {
    cout << add(3, 4) << endl;
    cout << add(2.5, 1.5) << endl;
    return 0;
}`,
        output: `7
4`,
        exercise: {
          en: "Can two functions differ only by return type?",
          ps: "ایا دوه فنکشنونه یوازې په بېرته راګرځېدو ډول کې توپیر لرلی شي؟",
        },
        answer: {
          en: "No. Their parameter lists must differ.",
          ps: "نه. د پارامیټرونو لېسټونه یې باید توپیر ولري.",
        },
      },
      {
        slug: "recursion",
        title: { en: "Recursion", ps: "رېکرژن" },
        body: {
          en: `A recursive function calls itself on a smaller input until a base case stops it. Counting down, factorial, and exploring tree-like data are natural fits.

Each call uses stack memory, so very deep recursion can overflow the stack. When a simple loop expresses the same idea clearly, prefer the loop.`,
          ps: `رېکرسیو فنکشن ځان په کوچني انپټ رابولي تر څو بنسټیز حالت یې ودروي. ښکته شمېرل، فکټوریل او د ونې په څېر معلوماتو پلټل ورته طبیعي دي.

هر رابلل د سټک حافظه کاروي، نو ډېر ژور رېکرژن سټک له حد څخه اړولی شي. کله چې ساده لوپ هماغه فکر په روښانه ډول ښيي، لوپ غوره کړئ.`,
        },
        code: `#include <iostream>
using namespace std;

int sumTo(int n) {
    if (n <= 0) return 0;
    return n + sumTo(n - 1);
}

int main() {
    cout << "Sum 1..5 = " << sumTo(5) << endl;
    return 0;
}`,
        output: `Sum 1..5 = 15`,
        exercise: {
          en: "What is sumTo(3)?",
          ps: "sumTo(3) څو دی؟",
        },
        answer: {
          en: "6, because 3 + 2 + 1 = 6.",
          ps: "6، ځکه 3 + 2 + 1 = 6 کېږي.",
        },
      },
      {
        slug: "references",
        title: { en: "References", ps: "ریفرنسونه" },
        body: {
          en: `A reference is another name for an existing variable, created with &. After int &r = score;, using r is exactly like using score; changing one changes the other because they are the same memory.

Unlike pointers, a reference must be initialized when declared and cannot be reseated to a different variable. That makes references the safer choice when you simply need an alias.`,
          ps: `ریفرنس د شته متغیر بل نوم دی چې په & جوړېږي. له int &r = score; وروسته، r کارول بالکل د score په څېر دي؛ د یوه بدلول بل هم بدلوي ځکه هماغه حافظه ده.

د پواینټرونو برعکس، ریفرنس باید د اعلان پر مهال لومړنی ارزښت واخلي او بل متغیر ته نه شي اړول کېدلی. همدا ریفرنس هغه وخت خوندي انتخاب کوي چې یوازې بل نوم ته اړتیا لرئ.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    int score = 70;
    int &ref = score;
    ref += 15;
    cout << "Score: " << score << endl;
    cout << "Ref: " << ref << endl;
    return 0;
}`,
        output: `Score: 85
Ref: 85`,
        exercise: {
          en: "Can a reference be left uninitialized and assigned later?",
          ps: "ایا ریفرنس بې له لومړني ارزښت پرېښودل کېدلی او وروسته ورکول کېدلی شي؟",
        },
        answer: {
          en: "No. It must refer to a variable from the moment it is declared.",
          ps: "نه. باید له اعلان څخه یوه متغیر ته اشاره وکړي.",
        },
      },
      {
        slug: "pointers",
        title: { en: "Pointers", ps: "پواینټرونه" },
        body: {
          en: `A pointer holds the address of a variable. & gives the address, * dereferences the pointer to reach the value, and nullptr represents a pointer that points to nothing.

Pointers enable dynamic memory and data structures like linked lists, but a dangling or null pointer dereference crashes the program. Modern C++ prefers references and smart pointers where possible; raw pointers still matter for understanding how memory works.`,
          ps: `پواینټر د متغیر پته ساتي. & پته درکوي، * پواینټر پرانيزي چې ارزښت ته ورسېږئ او nullptr هغه پواینټر ښيي چې هېڅ ته اشاره نه کوي.

پواینټرونه متحرکه حافظه او د لینک شوي لېسټ په څېر جوړښتونه ممکن کوي، خو د ځړېدلي یا null پواینټر پرانستل پروګرام دروي. عصري C++ چې کولای شي ریفرنسونه او هوښیار پواینټرونه غوره ګڼي؛ خام پواینټرونه بیا هم د حافظې پوهېدو لپاره مهم دي.`,
        },
        code: `#include <iostream>
using namespace std;

int main() {
    int score = 92;
    int *p = &score;
    cout << "Value: " << *p << endl;
    *p = 95;
    cout << "Score now: " << score << endl;
    return 0;
}`,
        output: `Value: 92
Score now: 95`,
        exercise: {
          en: "What value should a pointer hold when it points to nothing?",
          ps: "پواینټر چې هېڅ ته اشاره نه کوي، کوم ارزښت باید ولري؟",
        },
        answer: {
          en: "nullptr.",
          ps: "nullptr.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "ارې ګانې" },
        body: {
          en: `An array holds a fixed number of elements of one type, indexed from 0. In modern C++, std::array knows its own size and works well with range-based for loops, while C-style arrays decay to pointers and forget their length.

For collections whose size changes while running, prefer std::vector, which you will meet in a later lesson. Arrays remain ideal for fixed data like the days of a week.`,
          ps: `ارې د یوه ډول ټاکلی شمېر عناصر ساتي چې له 0 څخه انډېکس کېږي. په عصري C++ کې std::array خپله اندازه پېژني او له رینج پر بنسټ for لوپونو سره ښه کار کوي، خو د C ډول ارې ګانې په پواینټر بدلېږي او اوږدوالی یې هېرېږي.

د هغو ټولګو لپاره چې اندازه یې د چلېدو پر مهال بدلېږي، std::vector غوره کړئ چې په وروستي درس کې به یې ووینئ. ارې ګانې د ټاکلو معلوماتو لپاره غوره پاتې کېږي لکه د اونۍ ورځې.`,
        },
        code: `#include <iostream>
#include <array>
using namespace std;

int main() {
    array<int, 4> scores = {85, 92, 74, 88};
    int sum = 0;
    for (int s : scores) sum += s;
    cout << "Count: " << scores.size() << endl;
    cout << "Sum: " << sum << endl;
    return 0;
}`,
        output: `Count: 4
Sum: 339`,
        exercise: {
          en: "What is the index of the last element in a 4-element array?",
          ps: "د 4 عناصرو ارې د وروستي عنصر انډېکس څو دی؟",
        },
        answer: {
          en: "3, because indexing starts at 0.",
          ps: "3، ځکه انډېکس له 0 پیلېږي.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "سټرېنګونه" },
        body: {
          en: `std::string stores text and manages its own memory, so you can join strings with +, compare them with ==, and ask for length() without worrying about buffers or terminators.

Indexing with [] reaches single characters, and functions like find and substr search and slice. When reading a whole line with spaces, use getline; cin >> stops at the first space.`,
          ps: `std::string متن ساتي او خپله حافظه اداره کوي، نو سټرېنګونه په + نښلولی شئ، په == یې پرتله کولی شئ او length() ترې غوښتلی شئ بې له دې چې د بفر یا پای نښې اندېښنه وکړئ.

په [] انډېکس کول یو توري ته رسېږي او find او substr فنکشنونه لټوي او پرې کوي. کله چې ټوله کرښه له تشو سره لولئ، getline وکاروئ؛ cin >> په لومړۍ تشه درېږي.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "ATAL";
    string full = first + " CODE ACADEMY";
    cout << full << endl;
    cout << "Length: " << full.length() << endl;
    cout << "First letter: " << full[0] << endl;
    return 0;
}`,
        output: `ATAL CODE ACADEMY
Length: 17
First letter: A`,
        exercise: {
          en: "How do you join two std::string values?",
          ps: "دوه std::string ارزښتونه څنګه نښلوئ؟",
        },
        answer: {
          en: "With the + operator.",
          ps: "د + عمل کوونکي په واسطه.",
        },
      },
      {
        slug: "classes-objects",
        title: { en: "Classes and Objects", ps: "کلاسونه او ابجیکټونه" },
        body: {
          en: `A class is a blueprint describing data (member variables) and behavior (member functions). An object is a concrete instance created from that blueprint, with its own values.

Modeling a Student class with name and score keeps related data and actions together, instead of scattering loose variables across the program. This organization is the heart of object-oriented programming.`,
          ps: `کلاس یو نقشه ده چې معلومات (غړي متغیرونه) او چلند (غړي فنکشنونه) تشریح کوي. ابجیکټ هغه واقعي بېلګه ده چې له همدې نقشې جوړېږي او خپل ارزښتونه لري.

د Student کلاس له نوم او نمرې سره اړوند معلومات او عملونه یوځای ساتي، د دې پر ځای چې خپاره متغیرونه په ټول پروګرام کې وي. دا تنظیم د ابجیکټ پر بنسټ پروګرامینګ زړه دی.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    int score;
    void show() {
        cout << name << " scored " << score << endl;
    }
};

int main() {
    Student s;
    s.name = "Sara";
    s.score = 92;
    s.show();
    return 0;
}`,
        output: `Sara scored 92`,
        exercise: {
          en: "In the example, which is the class and which is the object?",
          ps: "په بېلګه کې کوم کلاس دی او کوم ابجیکټ؟",
        },
        answer: {
          en: "Student is the class; s is the object.",
          ps: "Student کلاس دی؛ s ابجیکټ دی.",
        },
      },
      {
        slug: "constructors",
        title: { en: "Constructors", ps: "کنسټرکټرونه" },
        body: {
          en: `A constructor is a special member function with the same name as the class and no return type. It runs automatically when an object is created, so every object starts in a valid state with its data initialized.

An initializer list after a colon sets members directly and is the preferred style. You can overload constructors to offer different ways of creating objects, such as with or without a starting score.`,
          ps: `کنسټرکټر یو ځانګړی غړی فنکشن دی چې د کلاس هماغه نوم لري او بېرته راګرځېدو ډول نه لري. دا په خپلکار ډول هغه وخت چلېږي چې ابجیکټ جوړ شي، نو هر ابجیکټ په سم حالت کې پیلېږي او معلومات یې لومړني ارزښتونه لري.

له کولون وروسته لومړنی لېسټ غړي په مستقیم ډول ټاکي او غوره بڼه ده. کنسټرکټرونه اوورلوډ کولی شئ تر څو د ابجیکټ جوړولو بېلابېلې لارې وړاندې کړئ، لکه له پیل نمرې سره یا بې له هغې.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    int score;
    Student(string n, int s) : name(n), score(s) {}
    void show() { cout << name << ": " << score << endl; }
};

int main() {
    Student a("Ahmad", 85);
    Student b("Laila", 90);
    a.show();
    b.show();
    return 0;
}`,
        output: `Ahmad: 85
Laila: 90`,
        exercise: {
          en: "When does a constructor run?",
          ps: "کنسټرکټر کله چلېږي؟",
        },
        answer: {
          en: "Automatically, when the object is created.",
          ps: "په خپلکار ډول، کله چې ابجیکټ جوړ شي.",
        },
      },
      {
        slug: "encapsulation",
        title: { en: "Encapsulation", ps: "انکپسولېشن (پټول)" },
        body: {
          en: `Encapsulation hides an object's internal data behind private access and exposes controlled public functions, called getters and setters. The class can then validate changes, for example rejecting a score below 0 or above 100.

This protects the object's rules in one place. Outside code cannot put the object into an impossible state, and the internal representation can change later without breaking callers.`,
          ps: `انکپسولېشن د ابجیکټ دننه معلومات د private لاسرسي تر شا پټوي او کنټرول شوي public فنکشنونه وړاندې کوي چې ګېټرونه او سېټرونه ورته وايي. کلاس بیا بدلونونه ګورلی شي، د بېلګې په توګه له 0 کمه یا له 100 لوړه نمره ردوي.

دا د ابجیکټ قواعد په یوه ځای کې ساتي. بهرنی کوډ ابجیکټ په ناشوني حالت کې اچولی نه شي او دننه بڼه وروسته بدلېدلی شي بې له دې چې رابلونکي مات شي.`,
        },
        code: `#include <iostream>
using namespace std;

class Student {
private:
    int score = 0;
public:
    void setScore(int s) {
        if (s >= 0 && s <= 100) score = s;
    }
    int getScore() { return score; }
};

int main() {
    Student s;
    s.setScore(88);
    s.setScore(150);   // rejected
    cout << "Score: " << s.getScore() << endl;
    return 0;
}`,
        output: `Score: 88`,
        exercise: {
          en: "Why was 150 rejected in the example?",
          ps: "ولې په بېلګه کې 150 رد شو؟",
        },
        answer: {
          en: "The setter only accepts scores from 0 to 100.",
          ps: "سېټر یوازې له 0 څخه تر 100 پورې نمرې مني.",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث (انهرېټنس)" },
        body: {
          en: `Inheritance lets a new class reuse and extend an existing one. The derived class gains the base class members and can add its own, modeling an is-a relationship: a Teacher is a Person, so Teacher can inherit name from Person.

Use public inheritance for is-a relationships. Prefer composition (has-a) when the relationship is merely that one object contains another, such as a Course having Students.`,
          ps: `میراث نوي کلاس ته اجازه ورکوي چې شته کلاس بیا وکاروي او پراخه یې کړي. اخیستل شوی کلاس د بنسټ کلاس غړي ترلاسه کوي او خپل ورزیاتولی شي، د is-a اړیکه ښيي: ښوونکی یو شخص دی، نو Teacher له Person څخه نوم په میراث اخیستلی شي.

د is-a اړیکو لپاره public میراث وکاروئ. کله چې اړیکه یوازې دا وي چې یو ابجیکټ بل لري، لکه کورس زده کوونکي لري، کمپوزېشن (has-a) غوره کړئ.`,
        },
        code: `#include <iostream>
#include <string>
using namespace std;

class Person {
public:
    string name;
    void greet() { cout << "Hello, I am " << name << endl; }
};

class Teacher : public Person {
public:
    string subject;
};

int main() {
    Teacher t;
    t.name = "Ustad Karim";
    t.subject = "Java";
    t.greet();
    cout << "Subject: " << t.subject << endl;
    return 0;
}`,
        output: `Hello, I am Ustad Karim
Subject: Java`,
        exercise: {
          en: "Which members does Teacher inherit from Person?",
          ps: "Teacher له Person څخه کوم غړي په میراث اخلي؟",
        },
        answer: {
          en: "name and greet().",
          ps: "name او greet().",
        },
      },
      {
        slug: "polymorphism",
        title: { en: "Polymorphism", ps: "پولیمورفیزم" },
        body: {
          en: `Polymorphism means one interface, many behaviors. When a base class declares a virtual function, each derived class can override it, and calling through a base pointer runs the version belonging to the actual object.

This lets you store different shapes, animals, or payment methods in one collection and treat them uniformly. Mark overrides with the override keyword so the compiler checks your spelling and signature.`,
          ps: `پولیمورفیزم یعنې یو انټرفېس، ډېر چلندونه. کله چې بنسټ کلاس virtual فنکشن اعلان کړي، هر اخیستل شوی کلاس یې اووررایډ کولی شي او د بنسټ پواینټر له لارې رابلل د واقعي ابجیکټ بڼه چلوي.

دا درته اجازه درکوي چې بېلابېل شکلونه، ژوي یا د تادیې لارې په یوه ټولګه کې وساتئ او یو شان چلند ورسره وکړئ. اووررایډونه په override کلمې نښه کړئ تر څو کمپایلر ستاسو لیک او لاسلیک وګوري.`,
        },
        code: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual void draw() { cout << "Drawing a shape" << endl; }
    virtual ~Shape() = default;
};

class Circle : public Shape {
public:
    void draw() override { cout << "Drawing a circle" << endl; }
};

int main() {
    Shape* s = new Circle();
    s->draw();
    delete s;
    return 0;
}`,
        output: `Drawing a circle`,
        exercise: {
          en: "Why did draw() print the Circle version?",
          ps: "ولې draw() د Circle بڼه چاپ کړه؟",
        },
        answer: {
          en: "draw is virtual, so the actual object's version runs.",
          ps: "draw virtual دی، نو د واقعي ابجیکټ بڼه چلېږي.",
        },
      },
      {
        slug: "templates",
        title: { en: "Templates", ps: "ټمپلېټونه" },
        body: {
          en: `Templates let you write code once for many types. A function template such as maximum<T> works for int, double, or string, and the compiler generates the needed version for each type you use.

Templates are the foundation of the standard library containers and algorithms. Error messages from templates can be long, so read the first line carefully to find the real problem.`,
          ps: `ټمپلېټونه درته اجازه درکوي چې کوډ یو ځل د ډېرو ډولونو لپاره ولیکئ. فنکشن ټمپلېټ لکه maximum<T> د int، double یا string لپاره کار کوي او کمپایلر هر هغه ډول لپاره اړینه بڼه جوړوي چې تاسو یې کاروئ.

ټمپلېټونه د سټنډرډ لایبرېرۍ د کانټېنرونو او الګورېتمونو بنسټ دي. د ټمپلېټونو تېروتنې پیغامونه اوږده کېدلی شي، نو لومړۍ کرښه په پام سره ولولئ تر څو واقعي ستونزه ومومئ.`,
        },
        code: `#include <iostream>
using namespace std;

template <typename T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << maximum(7, 12) << endl;
    cout << maximum(2.5, 1.5) << endl;
    return 0;
}`,
        output: `12
2.5`,
        exercise: {
          en: "How many maximum functions did you write, and how many did the compiler generate?",
          ps: "څو maximum فنکشنونه مو ولیکل او کمپایلر څو جوړ کړل؟",
        },
        answer: {
          en: "You wrote one template; the compiler generated int and double versions.",
          ps: "تاسو یو ټمپلېټ ولیکه؛ کمپایلر د int او double بڼې جوړې کړې.",
        },
      },
      {
        slug: "vectors",
        title: { en: "STL Vectors", ps: "د STL وېکټرونه" },
        body: {
          en: `std::vector is a dynamic array from the Standard Template Library. It grows automatically when you push_back new elements, knows its size, and manages its own memory, removing most manual array dangers.

Vectors are the default choice for a list of items in C++. Access elements with [] when the index is known safe, or at() when you want bounds checking that throws an exception.`,
          ps: `std::vector د سټنډرډ ټمپلېټ لایبرېرۍ متحرکه ارې ده. کله چې په push_back نوي عناصر ورزیات کړئ، پخپله لویېږي، خپله اندازه پېژني او خپله حافظه اداره کوي، د لاسي ارې ډېر خطرونه لرې کوي.

وېکټرونه په C++ کې د توکو لېسټ لپاره عادي انتخاب دي. کله چې انډېکس خوندي معلوم وي، عناصرو ته په [] ورسېږئ، یا at() وکاروئ کله چې د حد ګورل غواړئ چې استثنا غورځوي.`,
        },
        code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> lessons = {"Intro", "Variables"};
    lessons.push_back("Loops");
    cout << "Count: " << lessons.size() << endl;
    for (const string &l : lessons) cout << "- " << l << endl;
    return 0;
}`,
        output: `Count: 3
- Intro
- Variables
- Loops`,
        exercise: {
          en: "Which method adds an element to the end of a vector?",
          ps: "کوم میتود د وېکټر پای ته عنصر ورزیاتوي؟",
        },
        answer: {
          en: "push_back().",
          ps: "push_back().",
        },
      },
      {
        slug: "maps",
        title: { en: "STL Maps", ps: "د STL مېپونه" },
        body: {
          en: `std::map stores key-value pairs sorted by key, like a dictionary from a student's name to their score. Looking up a key is fast, and each key appears at most once.

Use count or find to test whether a key exists before reading it, because map[key] silently creates a default entry for a missing key. For unsorted storage with similar lookup, unordered_map is the alternative.`,
          ps: `std::map د کیلي-ارزښت جوړې د کیلي په ترتیب ساتي، لکه قاموس د زده کوونکي له نوم څخه نمرې ته. د کیلي لټول چټک دي او هره کیلي تر ټولو یو ځل راځي.

له لوستلو مخکې په count یا find وګورئ چې کیلي شته که نه، ځکه map[key] د ورکې کیلي لپاره په چوپتیا عادي ننوت جوړوي. د بې ترتیبه ساتلو لپاره چې ورته لټول لري، unordered_map بدیل دی.`,
        },
        code: `#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> scores;
    scores["Ahmad"] = 85;
    scores["Sara"] = 92;
    for (const auto &pair : scores) {
        cout << pair.first << ": " << pair.second << endl;
    }
    return 0;
}`,
        output: `Ahmad: 85
Sara: 92`,
        exercise: {
          en: "In a map<string,int>, what are the key and value types?",
          ps: "په map<string,int> کې د کیلي او ارزښت ډولونه څه دي؟",
        },
        answer: {
          en: "Keys are strings, values are ints.",
          ps: "کیلي ګانې سټرېنګونه دي، ارزښتونه int دي.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې" },
        body: {
          en: `Exceptions handle errors that a function cannot fix locally. Code that might fail goes in a try block; throw raises an exception, and a matching catch block handles it, keeping error handling separate from normal logic.

Throw meaningful types, ideally derived from std::exception, and catch by const reference. Exceptions are for exceptional situations, not for ordinary control flow like ending a loop.`,
          ps: `استثناوې هغه تېروتنې اداره کوي چې فنکشن یې په ځایي ډول سمولی نه شي. هغه کوډ چې ناکامېدلی شي، په try بلاک کې ځي؛ throw استثنا پورته کوي او برابر catch بلاک یې اداره کوي، د تېروتنې اداره کول له عادي منطق څخه جلا ساتي.

مانا لرونکي ډولونه وغورځوئ، غوره ده چې له std::exception څخه اخیستل شوي وي، او په const ریفرنس یې ونیسئ. استثناوې د استثنايي حالاتو لپاره دي، نه د عادي کنټرول لپاره لکه لوپ ختمول.`,
        },
        code: `#include <iostream>
#include <stdexcept>
using namespace std;

double divide(double a, double b) {
    if (b == 0) throw runtime_error("Division by zero");
    return a / b;
}

int main() {
    try {
        cout << divide(10, 0) << endl;
    } catch (const exception &e) {
        cout << "Error: " << e.what() << endl;
    }
    return 0;
}`,
        output: `Error: Division by zero`,
        exercise: {
          en: "Which keyword raises an exception?",
          ps: "کومه کلمه استثنا پورته کوي؟",
        },
        answer: {
          en: "throw.",
          ps: "throw.",
        },
      },
      {
        slug: "file-handling",
        title: { en: "File Handling", ps: "د فایلونو اداره کول" },
        body: {
          en: `The <fstream> library reads and writes files with streams that feel like cin and cout. ofstream writes, ifstream reads, and checking is_open() tells you whether the file was opened successfully.

Files close automatically when the stream object goes out of scope, thanks to destructors. This RAII pattern — resource cleanup tied to object lifetime — is a central C++ idea.`,
          ps: `د <fstream> لایبرېري فایلونه په سټریمونه لولي او لیکي چې د cin او cout په څېر احساسېږي. ofstream لیکي، ifstream لولي او is_open() ګورل درته وايي چې فایل په بریالیتوب پرانستل شوی که نه.

فایلونه په خپلکار ډول تړل کېږي کله چې سټریم ابجیکټ له ساحې وځي، د ډیسټرکټرونو په برکت. دا RAII بېلګه — د سرچینې پاکول د ابجیکټ له ژوند سره تړلي — د C++ مرکزي فکر دی.`,
        },
        code: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream out("progress.txt");
    if (!out.is_open()) {
        cout << "Could not open file" << endl;
        return 1;
    }
    out << "Finished 12 lessons" << endl;
    out.close();
    cout << "Saved progress.txt" << endl;
    return 0;
}`,
        output: `Saved progress.txt`,
        exercise: {
          en: "Which class writes to a file?",
          ps: "کوم کلاس فایل ته لیکي؟",
        },
        answer: {
          en: "ofstream from <fstream>.",
          ps: "ofstream له <fstream> څخه.",
        },
      },
      {
        slug: "project",
        title: { en: "Mini Project: Student Manager", ps: "کوچنۍ پروژه: د زده کوونکو اداره کوونکی" },
        body: {
          en: `This project combines a class, a vector, and a loop into a tiny student manager. Students are stored as objects in a vector, and the program prints each one plus the class average.

Extend it by adding a method to find the top student, reading names with cin, or saving the list to a file with ofstream. Small complete programs turn separate concepts into working skill.`,
          ps: `دا پروژه کلاس، وېکټر او لوپ په یوه کوچني د زده کوونکو اداره کوونکي کې یوځای کوي. زده کوونکي د ابجیکټونو په توګه په وېکټر کې ساتل کېږي او پروګرام هر یو او د ټولګي اوسط چاپوي.

دا پراخه کړئ: میتود ورزیات کړئ چې تر ټولو ښه زده کوونکی ومومي، نومونه په cin ولولئ یا لېسټ په ofstream فایل ته وساتئ. کوچني بشپړ پروګرامونه جلا مفکورې په کاري مهارت بدلوي.`,
        },
        code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Student {
public:
    string name;
    int score;
    Student(string n, int s) : name(n), score(s) {}
};

int main() {
    vector<Student> students = {Student("Ahmad", 85), Student("Sara", 92), Student("Omar", 74)};
    int sum = 0;
    for (const Student &s : students) {
        cout << s.name << ": " << s.score << endl;
        sum += s.score;
    }
    cout << "Average: " << (double)sum / students.size() << endl;
    return 0;
}`,
        output: `Ahmad: 85
Sara: 92
Omar: 74
Average: 83.6667`,
        exercise: {
          en: "How would you add a fourth student?",
          ps: "څلورم زده کوونکی څنګه ورزیاتوئ؟",
        },
        answer: {
          en: "students.push_back(Student(\"Laila\", 88));",
          ps: "students.push_back(Student(\"Laila\", 88));",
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
        slug: "comments",
        title: { en: "Comments in C#", ps: "په C# کې تبصرې" },
        body: {
          en: `Comments are notes for readers that the compiler ignores. Use // for one line and /* ... */ for several lines. C# also has XML documentation comments starting with ///, which tools turn into help text for your methods.

Comment the reason behind a decision, not the obvious action of a line. A note explaining why a discount is capped helps more than one saying the code subtracts a number.`,
          ps: `تبصرې د لوستونکو لپاره یادښتونه دي چې کمپایلر یې له پامه غورځوي. د یوې کرښې لپاره // او د څو کرښو لپاره /* ... */ وکاروئ. C# د /// سره پیلېدونکې XML اسناد تبصرې هم لري چې وسایل یې ستاسو د میتودونو لپاره په مرستندویه متن بدلوي.

د پرېکړې تر شا لامل تبصره کړئ، نه د کرښې څرګند عمل. هغه یادښت چې تشریح کوي تخفیف ولې محدود دی، تر هغه ډېر ګټور دی چې وايي کوډ شمېره کموي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        // Greet the student by name
        Console.WriteLine("Welcome to C#");
        /* A longer note can
           span two lines. */
        Console.WriteLine("Practice daily");
    }
}`,
        output: `Welcome to C#
Practice daily`,
        exercise: {
          en: "Which comment style creates documentation for tools?",
          ps: "کوم ډول تبصره د وسایلو لپاره اسناد جوړوي؟",
        },
        answer: {
          en: "XML comments starting with ///",
          ps: "XML تبصرې چې په /// پیلېږي",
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
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: `C# variables have types that describe their values: int for whole numbers, double and decimal for fractional numbers, bool for true/false, char for one character, and string for text. Use decimal for money, where exact decimal representation matters.

The var keyword lets the compiler infer the type from the assigned value, but the variable is still strongly typed. var is convenient when the type is obvious from the right-hand side.`,
          ps: `د C# متغیرونه ډولونه لري چې ارزښتونه یې تشریح کوي: int د بشپړو شمېرو لپاره، double او decimal د برخو شمېرو لپاره، bool د سم/ناسم لپاره، char د یوه توري لپاره او string د متن لپاره. د پیسو لپاره decimal وکاروئ، چېرته چې کره اعشاري ښودنه مهمه ده.

var کلمه کمپایلر ته اجازه ورکوي چې ډول له ورکړل شوي ارزښت څخه اټکل کړي، خو متغیر بیا هم قوي ډول لري. var هغه وخت اسانه دی چې ډول له ښي اړخ څخه څرګند وي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        int age = 20;
        double score = 87.5;
        bool passed = true;
        string name = "Ahmad";
        Console.WriteLine(name + ", age " + age);
        Console.WriteLine("Score: " + score);
        Console.WriteLine("Passed: " + passed);
    }
}`,
        output: `Ahmad, age 20
Score: 87.5
Passed: True`,
        exercise: {
          en: "Which type should you use for money in C#?",
          ps: "په C# کې د پیسو لپاره کوم ډول وکاروئ؟",
        },
        answer: {
          en: "decimal, because it represents decimal values exactly.",
          ps: "decimal، ځکه اعشاري ارزښتونه په کره ډول ښيي.",
        },
      },
      {
        slug: "casting",
        title: { en: "Type Casting", ps: "د ډول بدلول" },
        body: {
          en: `Casting converts a value from one type to another. Widening conversions, like int to double, happen automatically because nothing is lost. Narrowing conversions, like double to int, need an explicit cast in parentheses because the fraction is cut off.

The Convert class and Parse methods turn text into numbers, for example int.Parse(\\"42\\"). When input might be invalid, int.TryParse reports success instead of throwing an exception.`,
          ps: `بدلول ارزښت له یوه ډول څخه بل ته اړوي. پراخېدونکي بدلونونه، لکه int په double، پخپله کېږي ځکه څه له لاسه نه ورکوي. تنګېدونکي بدلونونه، لکه double په int، په قوسونو کې ښکاره بدلولو ته اړتیا لري ځکه برخه پرې کېږي.

Convert کلاس او Parse میتودونه متن په شمېرو بدلوي، د بېلګې په توګه int.Parse(\\"42\\"). کله چې انپټ ناسم کېدلی شي، int.TryParse د استثنا غورځولو پر ځای بریا راپور ورکوي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        double average = 87.9;
        int whole = (int)average;
        string text = "42";
        int number = int.Parse(text);
        Console.WriteLine("Whole part: " + whole);
        Console.WriteLine("Parsed: " + (number + 8));
    }
}`,
        output: `Whole part: 87
Parsed: 50`,
        exercise: {
          en: "What does (int)9.99 give?",
          ps: "(int)9.99 څه ورکوي؟",
        },
        answer: {
          en: "9 — casting truncates, it does not round.",
          ps: "9 — بدلول پرې کوي، ګردوي نه.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: `Operators act on values: arithmetic + - * / %, comparison == != < > <= >=, and logical && || ! for combining conditions. The % operator gives the remainder, useful for checking even and odd numbers.

Assignment shortcuts like += and ++ update variables in place. The conditional operator condition ? a : b picks one of two values in a single expression.`,
          ps: `عمل کوونکي پر ارزښتونو عمل کوي: حسابي + - * / %، پرتله == != < > <= >= او منطقي && || ! د شرطونو یوځای کولو لپاره. % عمل کوونکی پاتې برخه ورکوي، د جفتو او طاقو شمېرو ګورلو لپاره ګټور دی.

لنډې لارې لکه += او ++ متغیرونه په ځای کې تازه کوي. شرطي عمل کوونکی condition ? a : b په یوه عبارت کې له دوو ارزښتونو یو ټاکي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        int a = 17, b = 5;
        Console.WriteLine("Sum: " + (a + b));
        Console.WriteLine("Remainder: " + (a % b));
        string result = a > b ? "a is bigger" : "b is bigger";
        Console.WriteLine(result);
    }
}`,
        output: `Sum: 22
Remainder: 2
a is bigger`,
        exercise: {
          en: "What does 10 % 2 tell you about 10?",
          ps: "10 % 2 د 10 په اړه څه درته وايي؟",
        },
        answer: {
          en: "The remainder is 0, so 10 is even.",
          ps: "پاتې برخه 0 ده، نو 10 جفت دی.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "سټرېنګونه" },
        body: {
          en: `A string stores text and is immutable: methods like ToUpper, Replace, and Substring return new strings instead of changing the original. Length tells you the character count, and indexing with [] reads single characters.

Useful checks include Contains, StartsWith, and string.IsNullOrWhiteSpace for validating input. For building large text in a loop, StringBuilder avoids creating many temporary strings.`,
          ps: `سټرېنګ متن ساتي او نه بدلېږي: میتودونه لکه ToUpper، Replace او Substring نوي سټرېنګونه راګرځوي، اصلي نه بدلوي. Length د تورو شمېر درته وايي او په [] انډېکس کول یو توري لولي.

ګټور ګورل Contains، StartsWith او د انپټ ګورلو لپاره string.IsNullOrWhiteSpace شامل دي. په لوپ کې د لوی متن جوړولو لپاره StringBuilder د ډېرو لنډمهالو سټرېنګونو جوړولو مخنیوی کوي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        string academy = "ATAL Code Academy";
        Console.WriteLine(academy.ToUpper());
        Console.WriteLine("Length: " + academy.Length);
        Console.WriteLine("Contains Code: " + academy.Contains("Code"));
    }
}`,
        output: `ATAL CODE ACADEMY
Length: 17
Contains Code: True`,
        exercise: {
          en: "Does ToUpper change the original string?",
          ps: "ایا ToUpper اصلي سټرېنګ بدلوي؟",
        },
        answer: {
          en: "No. Strings are immutable; it returns a new string.",
          ps: "نه. سټرېنګونه نه بدلېږي؛ نوی سټرېنګ راګرځوي.",
        },
      },
      {
        slug: "string-interpolation",
        title: { en: "String Interpolation", ps: "د سټرېنګ دننه ارزښتونه" },
        body: {
          en: `String interpolation builds text by placing expressions inside braces in a string that starts with $. It reads far more clearly than joining pieces with +, especially when several values are involved.

Inside the braces you can also format values, for example {price:F2} shows two decimal places. Interpolation works with any expression, including method calls.`,
          ps: `د سټرېنګ دننه ارزښتونه متن جوړوي چې عبارتونه په هغو قوسونو کې ږدي چې په $ پیلېدونکي سټرېنګ کې وي. دا تر ټوټو نښلولو په + ډېر روښانه لوستل کېږي، په ځانګړي ډول کله چې څو ارزښتونه وي.

د قوسونو دننه ارزښتونه بڼه هم ورکولی شئ، د بېلګې په توګه {price:F2} دوه اعشاري ځایونه ښيي. دا له هر عبارت سره کار کوي، د میتود رابلل هم پکې شامل دي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        string name = "Sara";
        int lessons = 12;
        double price = 49.5;
        Console.WriteLine($"{name} finished {lessons} lessons");
        Console.WriteLine($"Price: {price:F2}");
    }
}`,
        output: `Sara finished 12 lessons
Price: 49.50`,
        exercise: {
          en: "What symbol must come before the opening quote for interpolation?",
          ps: "د دننه ارزښتونو لپاره کومه نښه باید له پرانستونکي کوټ مخکې راشي؟",
        },
        answer: {
          en: "The dollar sign: $\"...\"",
          ps: "ډالر نښه: $\"...\"",
        },
      },
      {
        slug: "user-input",
        title: { en: "User Input", ps: "د کارن انپټ" },
        body: {
          en: `Console.ReadLine reads a line of text typed by the user and returns it as a string. To use it as a number, parse it — and prefer int.TryParse, which lets you show a friendly message when the input is not a valid number instead of crashing.

Always validate input before trusting it. Real users type empty lines, letters, and negative numbers where you least expect them.`,
          ps: `Console.ReadLine د کارن ټایپ شوې کرښه لولي او د سټرېنګ په توګه یې راګرځوي. د شمېرې په توګه کارولو لپاره یې بدل کړئ — او int.TryParse غوره کړئ، چې درته اجازه درکوي کله چې انپټ سمه شمېره نه وي، دوستانه پیغام وښيئ د دې پر ځای چې پروګرام ودرېږي.

تل له باور مخکې انپټ وګورئ. واقعي کارن خالي کرښې، توري او منفي شمېرې هلته ټایپ کوي چې تاسو یې لږ تمه لرئ.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        Console.Write("Enter your age: ");
        string input = Console.ReadLine();
        if (int.TryParse(input, out int age))
            Console.WriteLine($"Next year: {age + 1}");
        else
            Console.WriteLine("Please enter a number");
    }
}`,
        output: `Enter your age: 20
Next year: 21`,
        exercise: {
          en: "What type does Console.ReadLine always return?",
          ps: "Console.ReadLine تل کوم ډول راګرځوي؟",
        },
        answer: {
          en: "string (or null at end of input), even if the user types digits.",
          ps: "string (یا د انپټ په پای کې null)، که څه هم کارن شمېرې ټایپ کړي.",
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
        slug: "switch",
        title: { en: "The switch Statement", ps: "د switch جمله" },
        body: {
          en: `switch chooses a branch based on one value matching case labels. Each case ends with break (or return), and default handles values that match nothing. Modern C# also offers switch expressions that return a value directly.

Use switch for fixed choices like menu options or grade letters. For ranges and complex conditions, if-else remains clearer.`,
          ps: `switch د یوه ارزښت پر بنسټ څانګه ټاکي چې له case نښو سره برابر شي. هر case په break (یا return) پای ته رسېږي او default هغه ارزښتونه اداره کوي چې هېڅ سره برابر نه شي. عصري C# د switch عبارتونه هم وړاندې کوي چې ارزښت په مستقیم ډول راګرځوي.

switch د ټاکلو انتخابونو لپاره وکاروئ لکه د مینو انتخابونه یا د درجې توري. د حدودو او پېچلو شرطونو لپاره if-else روښانه پاتې کېږي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        int day = 3;
        switch (day)
        {
            case 1: Console.WriteLine("Saturday"); break;
            case 2: Console.WriteLine("Sunday"); break;
            case 3: Console.WriteLine("Monday"); break;
            default: Console.WriteLine("Another day"); break;
        }
    }
}`,
        output: `Monday`,
        exercise: {
          en: "What runs when no case matches?",
          ps: "کله چې هېڅ case برابر نه شي، څه چلېږي؟",
        },
        answer: {
          en: "The default case.",
          ps: "default case.",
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
        slug: "break-continue",
        title: { en: "break and continue", ps: "break او continue" },
        body: {
          en: `Inside loops, break exits immediately and continue skips to the next iteration. They help you stop searching once you found what you need, or skip items that should not be processed.

Use them where they make intent obvious. Deeply nested loops with scattered breaks become hard to reason about; extracting a method with return often reads better.`,
          ps: `په لوپونو کې break سمدستي وځي او continue بل پړاو ته ځي. دا مرسته کوي چې لټون ودروئ کله چې اړین شی مو وموند، یا هغه توکي پرېږدئ چې باید پروسس نه شي.

دا هلته وکاروئ چې موخه روښانه کوي. ژور دننه لوپونه له خپرو breakونو سره فکر کول ګرانوي؛ میتود راوېستل له return سره اکثره ښه لوستل کېږي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 8; i++)
        {
            if (i % 2 == 0) continue;
            if (i > 5) break;
            Console.Write(i + " ");
        }
        Console.WriteLine();
    }
}`,
        output: `1 3 5`,
        exercise: {
          en: "Which keyword skips only the current iteration?",
          ps: "کومه کلمه یوازې اوسنی پړاو پرېږدي؟",
        },
        answer: {
          en: "continue.",
          ps: "continue.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "ارې ګانې" },
        body: {
          en: `An array stores a fixed number of elements of one type, indexed from 0. Length reports the count, and foreach visits every element without index bookkeeping.

Arrays cannot grow after creation; when the count changes while running, use a List instead. Accessing an index outside the array throws IndexOutOfRangeException.`,
          ps: `ارې د یوه ډول ټاکلی شمېر عناصر ساتي چې له 0 انډېکس کېږي. Length شمېر راپور ورکوي او foreach هر عنصر ته ځي بې له انډېکس حساب څخه.

ارې ګانې له جوړېدو وروسته لویېدلی نه شي؛ کله چې شمېر د چلېدو پر مهال بدلېږي، پر ځای یې List وکاروئ. له ارې بهر انډېکس ته رسېدل IndexOutOfRangeException غورځوي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        int[] scores = { 85, 92, 74, 88 };
        int sum = 0;
        foreach (int s in scores) sum += s;
        Console.WriteLine("Count: " + scores.Length);
        Console.WriteLine("Sum: " + sum);
    }
}`,
        output: `Count: 4
Sum: 339`,
        exercise: {
          en: "What is scores[0] in the example?",
          ps: "په بېلګه کې scores[0] څو دی؟",
        },
        answer: {
          en: "85, the first element.",
          ps: "85، لومړی عنصر.",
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
      {
        slug: "method-parameters",
        title: { en: "Method Parameters", ps: "د میتود پارامیټرونه" },
        body: {
          en: `Parameters define the inputs a method accepts. Optional parameters have default values, so callers may omit them; named arguments let you pass values by parameter name, improving readability when several same-typed values are involved.

By default arguments pass by value. The ref and out keywords pass by reference: ref requires an initialized variable, while out is for methods that produce an additional result, like TryParse.`,
          ps: `پارامیټرونه هغه دننه ارزښتونه تعریفوي چې میتود یې مني. اختیاري پارامیټرونه عادي ارزښتونه لري، نو رابلونکي یې پرېښودلی شي؛ نومول شوي ارګومېنټونه درته اجازه درکوي چې ارزښتونه د پارامیټر په نوم ورکړئ، چې لوستل ښه کوي کله چې څو یو ډول ارزښتونه وي.

په عادي ډول ارګومېنټونه په ارزښت تېرېږي. ref او out کلمې په ریفرنس تېروي: ref لومړنی ارزښت لرونکی متغیر غواړي، خو out د هغو میتودونو لپاره دی چې اضافي پایله ورکوي، لکه TryParse.`,
        },
        code: `using System;

class Program
{
    static void Greet(string name, string greeting = "Hello")
    {
        Console.WriteLine($"{greeting}, {name}!");
    }

    static void Main()
    {
        Greet("Ahmad");
        Greet("Sara", "Welcome");
        Greet(greeting: "Hi", name: "Omar");
    }
}`,
        output: `Hello, Ahmad!
Welcome, Sara!
Hi, Omar!`,
        exercise: {
          en: "What is the default value of greeting?",
          ps: "د greeting عادي ارزښت څه دی؟",
        },
        answer: {
          en: "\"Hello\"",
          ps: "\"Hello\"",
        },
      },
      {
        slug: "classes-objects",
        title: { en: "Classes and Objects", ps: "کلاسونه او ابجیکټونه" },
        body: {
          en: `A class defines fields and methods; an object is an instance created with new. Each object carries its own field values, so two Student objects can hold different names and scores while sharing the same behavior.

Classes model real things in your program. Keep each class focused on one responsibility so it stays easy to understand and change.`,
          ps: `کلاس فیلډونه او میتودونه تعریفوي؛ ابجیکټ هغه بېلګه ده چې په new جوړېږي. هر ابجیکټ خپل فیلډ ارزښتونه لري، نو دوه Student ابجیکټونه بېلابېل نومونه او نمرې ساتلی شي خو هماغه چلند شریکوي.

کلاسونه ستاسو په پروګرام کې واقعي شیان ښيي. هر کلاس پر یوه مسؤلیت متمرکز وساتئ تر څو پوهېدل او بدلول یې اسانه پاتې شي.`,
        },
        code: `using System;

class Student
{
    public string Name;
    public int Score;
    public void Show() => Console.WriteLine($"{Name}: {Score}");
}

class Program
{
    static void Main()
    {
        Student s = new Student();
        s.Name = "Sara";
        s.Score = 92;
        s.Show();
    }
}`,
        output: `Sara: 92`,
        exercise: {
          en: "Which keyword creates an object?",
          ps: "کومه کلمه ابجیکټ جوړوي؟",
        },
        answer: {
          en: "new.",
          ps: "new.",
        },
      },
      {
        slug: "constructors",
        title: { en: "Constructors", ps: "کنسټرکټرونه" },
        body: {
          en: `A constructor runs when an object is created and initializes its fields. It has the class name and no return type. Requiring name and score in the constructor guarantees no Student exists in a half-empty state.

You can overload constructors for different creation styles, and one constructor can call another with this(...) to avoid repeating initialization code.`,
          ps: `کنسټرکټر هغه وخت چلېږي چې ابجیکټ جوړ شي او فیلډونه یې لومړني ارزښتونه اخلي. دا د کلاس نوم لري او بېرته راګرځېدو ډول نه لري. په کنسټرکټر کې نوم او نمره غوښتل ډاډ ورکوي چې هېڅ Student په نیم خالي حالت کې نشته.

کنسټرکټرونه د جوړولو بېلابېلو بڼو لپاره اوورلوډ کولی شئ او یو کنسټرکټر بل په this(...) رابولي تر څو د لومړني ارزښت کوډ تکرار نه شي.`,
        },
        code: `using System;

class Student
{
    public string Name;
    public int Score;
    public Student(string name, int score)
    {
        Name = name;
        Score = score;
    }
    public void Show() => Console.WriteLine($"{Name}: {Score}");
}

class Program
{
    static void Main()
    {
        Student a = new Student("Ahmad", 85);
        Student b = new Student("Laila", 90);
        a.Show();
        b.Show();
    }
}`,
        output: `Ahmad: 85
Laila: 90`,
        exercise: {
          en: "Does a constructor have a return type?",
          ps: "ایا کنسټرکټر بېرته راګرځېدو ډول لري؟",
        },
        answer: {
          en: "No, not even void.",
          ps: "نه، void هم نه.",
        },
      },
      {
        slug: "properties",
        title: { en: "Properties", ps: "پراپرټي ګانې" },
        body: {
          en: `Properties look like fields from outside but run get and set accessors, letting the class validate values. An auto-property such as public string Name { get; set; } creates a hidden backing field for you.

Use properties instead of public fields: you can add validation or computed logic later without changing calling code. A get-only property can be set in the constructor and then never changed.`,
          ps: `پراپرټي ګانې له بهر څخه د فیلډونو په څېر ښکاري خو get او set چلوي، کلاس ته اجازه ورکوي چې ارزښتونه وګوري. خپلکار پراپرټي لکه public string Name { get; set; } درته پټ ملاتړی فیلډ جوړوي.

د public فیلډونو پر ځای پراپرټي ګانې وکاروئ: وروسته ګورل یا حسابي منطق ورزیاتولی شئ بې له دې چې رابلونکی کوډ بدل کړئ. یوازې get پراپرټي په کنسټرکټر کې ټاکل کېدلی شي او بیا هېڅکله نه بدلېږي.`,
        },
        code: `using System;

class Student
{
    private int score;
    public int Score
    {
        get => score;
        set => score = (value >= 0 && value <= 100) ? value : score;
    }
}

class Program
{
    static void Main()
    {
        Student s = new Student();
        s.Score = 88;
        s.Score = 150;
        Console.WriteLine("Score: " + s.Score);
    }
}`,
        output: `Score: 88`,
        exercise: {
          en: "In a setter, which keyword holds the incoming value?",
          ps: "په سېټر کې کومه کلمه راتلونکی ارزښت ساتي؟",
        },
        answer: {
          en: "value.",
          ps: "value.",
        },
      },
      {
        slug: "access-modifiers",
        title: { en: "Access Modifiers", ps: "د لاسرسي بدلونکي" },
        body: {
          en: `Access modifiers control who can see a member: public is visible everywhere, private only inside the class, protected inside the class and its subclasses, and internal within the same assembly.

Start with the most restrictive access that works, usually private fields with public properties. Widening access later is easy; narrowing it after others depend on it breaks code.`,
          ps: `د لاسرسي بدلونکي کنټرولوي چې څوک غړی لیدلی شي: public هر چېرته لیدل کېږي، private یوازې د کلاس دننه، protected د کلاس او فرعي کلاسونو دننه او internal په هماغه اسمبلۍ کې.

له تر ټولو محدود لاسرسي څخه پیل وکړئ چې کار کوي، معمولاً private فیلډونه له public پراپرټي ګانو سره. وروسته لاسرسی پراخول اسانه دي؛ تنګول یې وروسته له دې چې نور پرې تکیه وکړي، کوډ ماتوي.`,
        },
        code: `using System;

class Account
{
    private double balance = 100;
    public double Balance => balance;
    public void Deposit(double amount)
    {
        if (amount > 0) balance += amount;
    }
}

class Program
{
    static void Main()
    {
        Account a = new Account();
        a.Deposit(50);
        Console.WriteLine("Balance: " + a.Balance);
    }
}`,
        output: `Balance: 150`,
        exercise: {
          en: "Can Main set a.balance directly?",
          ps: "ایا Main په مستقیم ډول a.balance ټاکلی شي؟",
        },
        answer: {
          en: "No, balance is private; use Deposit instead.",
          ps: "نه، balance private دی؛ پر ځای یې Deposit وکاروئ.",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث" },
        body: {
          en: `Inheritance creates a subclass that reuses a base class and adds or changes behavior. A Teacher inherits Name from Person and adds Subject, modeling an is-a relationship with the colon syntax.

C# allows inheriting from only one base class, but a class can implement many interfaces. Favor composition when the relationship is has-a rather than is-a.`,
          ps: `میراث فرعي کلاس جوړوي چې بنسټ کلاس بیا کاروي او چلند ورزیاتوي یا بدلوي. Teacher له Person څخه Name په میراث اخلي او Subject ورزیاتوي، د کولون په بڼه is-a اړیکه ښيي.

C# یوازې له یوه بنسټ کلاس څخه میراث ته اجازه ورکوي، خو کلاس ډېر انټرفېسونه پلي کولی شي. کله چې اړیکه has-a وي نه is-a، کمپوزېشن غوره کړئ.`,
        },
        code: `using System;

class Person
{
    public string Name;
    public void Greet() => Console.WriteLine("Hello, I am " + Name);
}

class Teacher : Person
{
    public string Subject;
}

class Program
{
    static void Main()
    {
        Teacher t = new Teacher { Name = "Ustad Karim", Subject = "Java" };
        t.Greet();
        Console.WriteLine("Subject: " + t.Subject);
    }
}`,
        output: `Hello, I am Ustad Karim
Subject: Java`,
        exercise: {
          en: "How many base classes can a C# class inherit from?",
          ps: "د C# کلاس له څو بنسټ کلاسونو میراث اخیستلی شي؟",
        },
        answer: {
          en: "Exactly one.",
          ps: "یوازې یو.",
        },
      },
      {
        slug: "polymorphism",
        title: { en: "Polymorphism", ps: "پولیمورفیزم" },
        body: {
          en: `With virtual methods in a base class and override in subclasses, the same call behaves differently depending on the actual object. A list of Shape objects can draw circles and squares through one Draw method.

Abstract classes define a contract with abstract methods that subclasses must implement, and cannot be instantiated themselves. Polymorphism keeps calling code simple while behavior varies.`,
          ps: `په بنسټ کلاس کې virtual میتودونو او په فرعي کلاسونو کې override سره، هماغه رابلل د واقعي ابجیکټ پر بنسټ بېلابېل چلند کوي. د Shape ابجیکټونو لېسټ د یوه Draw میتود له لارې دایرې او مربع ګانې رسمولی شي.

ابسټرکټ کلاسونه تړون تعریفوي له ابسټرکټ میتودونو سره چې فرعي کلاسونه یې باید پلي کړي او پخپله جوړېدلی نه شي. پولیمورفیزم رابلونکی کوډ ساده ساتي خو چلند بدلېږي.`,
        },
        code: `using System;

abstract class Shape
{
    public abstract void Draw();
}

class Circle : Shape
{
    public override void Draw() => Console.WriteLine("Drawing a circle");
}

class Square : Shape
{
    public override void Draw() => Console.WriteLine("Drawing a square");
}

class Program
{
    static void Main()
    {
        Shape[] shapes = { new Circle(), new Square() };
        foreach (Shape s in shapes) s.Draw();
    }
}`,
        output: `Drawing a circle
Drawing a square`,
        exercise: {
          en: "Can you create an object directly from an abstract class?",
          ps: "ایا له ابسټرکټ کلاس څخه په مستقیم ډول ابجیکټ جوړولی شئ؟",
        },
        answer: {
          en: "No. You create objects of its subclasses.",
          ps: "نه. د فرعي کلاسونو ابجیکټونه جوړوئ.",
        },
      },
      {
        slug: "interfaces",
        title: { en: "Interfaces", ps: "انټرفېسونه" },
        body: {
          en: `An interface is a contract listing methods a class promises to implement, without providing the implementation. Any class implementing IDrawable can be drawn, whatever its family tree, which makes interfaces flexible for unrelated types.

Program against interfaces when possible: code that accepts IDrawable works with future classes you have not written yet. Interface names conventionally start with I.`,
          ps: `انټرفېس یو تړون دی چې هغه میتودونه لیکي چې کلاس یې ژمنه کوي پلي به یې کړي، بې له دې چې پلي کول ورکړي. هر کلاس چې IDrawable پلي کوي، رسمېدلی شي، هر څه چې یې کورنۍ وي، چې انټرفېسونه د بې اړیکې ډولونو لپاره انعطاف منونکي کوي.

چې کولای شئ، د انټرفېسونو پر بنسټ پروګرام وکړئ: هغه کوډ چې IDrawable مني، له راتلونکو کلاسونو سره هم کار کوي چې لا مو نه دي لیکلي. د انټرفېس نومونه په دودیز ډول په I پیلېږي.`,
        },
        code: `using System;

interface IDrawable
{
    void Draw();
}

class Badge : IDrawable
{
    public void Draw() => Console.WriteLine("Drawing a badge");
}

class Program
{
    static void Main()
    {
        IDrawable item = new Badge();
        item.Draw();
    }
}`,
        output: `Drawing a badge`,
        exercise: {
          en: "Does an interface provide method bodies?",
          ps: "ایا انټرفېس د میتود بدنونه ورکوي؟",
        },
        answer: {
          en: "Traditionally no; implementing classes provide them (default interface methods exist but are uncommon).",
          ps: "په دودیز ډول نه؛ پلي کوونکي کلاسونه یې ورکوي (عادي انټرفېس میتودونه شته خو عام نه دي).",
        },
      },
      {
        slug: "enums",
        title: { en: "Enums", ps: "اینمونه" },
        body: {
          en: `An enum defines a set of named constant values, such as order statuses or difficulty levels. Using Level.Advanced instead of the bare number 2 makes code self-explanatory and prevents invalid values.

Underneath, enum values are integers starting at 0, and you can assign explicit numbers when they must match stored data. Enums pair naturally with switch statements.`,
          ps: `enum د نومول شویو ثابتونو ټولګه تعریفوي، لکه د امر حالتونه یا د سختۍ کچې. د 2 شمېرې پر ځای Level.Advanced کارول کوډ ځان تشریح کوونکی کوي او ناسم ارزښتونه مخنیوی کوي.

تر لاندې، د enum ارزښتونه بشپړې شمېرې دي چې له 0 پیلېږي او تاسو ښکاره شمېرې ورکولی شئ کله چې باید له ساتل شویو معلوماتو سره برابرې وي. اینمونه په طبیعي ډول له switch سره جوړه کېږي.`,
        },
        code: `using System;

enum Level { Beginner, Intermediate, Advanced }

class Program
{
    static void Main()
    {
        Level myLevel = Level.Intermediate;
        Console.WriteLine("Level: " + myLevel);
        Console.WriteLine("Number: " + (int)myLevel);
    }
}`,
        output: `Level: Intermediate
Number: 1`,
        exercise: {
          en: "What number is Level.Advanced?",
          ps: "Level.Advanced کومه شمېره ده؟",
        },
        answer: {
          en: "2.",
          ps: "2.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې" },
        body: {
          en: `Exceptions report errors that normal flow cannot handle. Code that may fail sits in try, catch handles specific exception types, and finally runs cleanup whether or not an error occurred.

Catch specific exceptions rather than the general Exception where you can, and never swallow errors silently with an empty catch. For expected failures like bad user input, TryParse-style methods are often better than exceptions.`,
          ps: `استثناوې هغه تېروتنې راپور ورکوي چې عادي بهیر یې اداره کولی نه شي. هغه کوډ چې ناکامېدلی شي په try کې وي، catch ځانګړي استثنا ډولونه اداره کوي او finally پاکول چلوي که تېروتنه شوې وي یا نه.

چې کولای شئ ځانګړې استثناوې ونیسئ نه عمومي Exception، او هېڅکله تېروتنې په خالي catch کې په چوپتیا مه تېروئ. د تمه شویو ناکامیو لپاره لکه ناسم انپټ، TryParse ډول میتودونه اکثره تر استثناوو غوره دي.`,
        },
        code: `using System;

class Program
{
    static void Main()
    {
        try
        {
            int result = 10 / int.Parse("0");
            Console.WriteLine(result);
        }
        catch (DivideByZeroException)
        {
            Console.WriteLine("Cannot divide by zero");
        }
        finally
        {
            Console.WriteLine("Done");
        }
    }
}`,
        output: `Cannot divide by zero
Done`,
        exercise: {
          en: "When does the finally block run?",
          ps: "finally بلاک کله چلېږي؟",
        },
        answer: {
          en: "Always, whether an exception occurred or not.",
          ps: "تل، که استثنا شوې وي یا نه.",
        },
      },
      {
        slug: "collections",
        title: { en: "Collections: List and Dictionary", ps: "ټولګې: List او Dictionary" },
        body: {
          en: `List<T> is a growable list: Add appends, Count reports size, and indexing works like arrays. Dictionary<TKey,TValue> maps keys to values, such as student names to scores, with fast lookup by key.

Generic collections are type-safe: a List<int> cannot accidentally hold a string. Choose List for ordered items and Dictionary for lookup by a unique key.`,
          ps: `List<T> لویېدونکی لېسټ دی: Add ورزیاتوي، Count اندازه راپور ورکوي او انډېکس کول د ارې په څېر کار کوي. Dictionary<TKey,TValue> کیلي ګانې ارزښتونو ته اړوي، لکه د زده کوونکو نومونه نمرو ته، په کیلي چټک لټول سره.

عمومي ټولګې ډول خوندي دي: List<int> په ناڅاپي ډول سټرېنګ ساتلی نه شي. د ترتیب شویو توکو لپاره List او د ځانګړې کیلي لټولو لپاره Dictionary وټاکئ.`,
        },
        code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> lessons = new List<string> { "Intro", "Variables" };
        lessons.Add("Loops");
        Dictionary<string, int> scores = new Dictionary<string, int>();
        scores["Sara"] = 92;
        Console.WriteLine("Lessons: " + lessons.Count);
        Console.WriteLine("Sara: " + scores["Sara"]);
    }
}`,
        output: `Lessons: 3
Sara: 92`,
        exercise: {
          en: "Which collection looks values up by a unique key?",
          ps: "کومه ټولګه ارزښتونه په ځانګړې کیلي لټوي؟",
        },
        answer: {
          en: "Dictionary<TKey, TValue>.",
          ps: "Dictionary<TKey, TValue>.",
        },
      },
      {
        slug: "linq-basics",
        title: { en: "LINQ Basics", ps: "د LINQ بنسټونه" },
        body: {
          en: `LINQ lets you query collections with readable operations: Where filters, Select transforms, OrderBy sorts, and aggregates like Average, Max, and Count summarize. You write what you want instead of manual loops.

LINQ queries are lazy: they run when you iterate or call a method like ToList or Average. Add using System.Linq; at the top to enable these extension methods.`,
          ps: `LINQ درته اجازه درکوي چې ټولګې په لوستل کېدونکو عملیاتو وپوښتئ: Where فلټر کوي، Select بدلوي، OrderBy ترتیبوي او راټولونکي لکه Average، Max او Count لنډیز ورکوي. تاسو هغه څه لیکئ چې غواړئ، نه لاسي لوپونه.

د LINQ کوېرۍ سستې دي: هغه وخت چلېږي چې تاسو وګرځئ یا میتود لکه ToList یا Average راوبولئ. پورته using System.Linq; ورزیات کړئ تر څو دا میتودونه فعال شي.`,
        },
        code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> scores = new List<int> { 85, 92, 74, 88 };
        var passed = scores.Where(s => s >= 80).OrderByDescending(s => s);
        Console.WriteLine("Passed: " + string.Join(", ", passed));
        Console.WriteLine("Average: " + scores.Average());
    }
}`,
        output: `Passed: 92, 88, 85
Average: 84.75`,
        exercise: {
          en: "Which LINQ method filters a collection?",
          ps: "کوم LINQ میتود ټولګه فلټر کوي؟",
        },
        answer: {
          en: "Where, with a condition lambda.",
          ps: "Where، له شرطي لامبډا سره.",
        },
      },
      {
        slug: "file-handling",
        title: { en: "File Handling", ps: "د فایلونو اداره کول" },
        body: {
          en: `The File class offers simple one-line operations: WriteAllText saves text, ReadAllText loads it, and AppendAllText adds to the end. For large files, stream with StreamReader and StreamWriter inside using blocks so files close reliably.

Wrap file work in try-catch for IOException, because disks fill up, files go missing, and permissions deny access in the real world.`,
          ps: `File کلاس ساده یوې کرښې عملیات وړاندې کوي: WriteAllText متن ساتي، ReadAllText یې راوړي او AppendAllText پای ته ورزیاتوي. د لویو فایلونو لپاره، StreamReader او StreamWriter په using بلاکونو کې وکاروئ تر څو فایلونه په باوري ډول وتړل شي.

د فایل کار په try-catch کې ونیسئ د IOException لپاره، ځکه په واقعي نړۍ کې ډیسکونه ډکېږي، فایلونه ورکېږي او اجازې لاسرسی ردوي.`,
        },
        code: `using System;
using System.IO;

class Program
{
    static void Main()
    {
        File.WriteAllText("progress.txt", "Finished 12 lessons");
        string text = File.ReadAllText("progress.txt");
        Console.WriteLine(text);
    }
}`,
        output: `Finished 12 lessons`,
        exercise: {
          en: "Which method reads a whole text file into a string?",
          ps: "کوم میتود ټول متني فایل په سټرېنګ کې لولي؟",
        },
        answer: {
          en: "File.ReadAllText.",
          ps: "File.ReadAllText.",
        },
      },
      {
        slug: "async-await",
        title: { en: "Async and Await", ps: "Async او Await" },
        body: {
          en: `Async methods let your program wait for slow work — network calls, file access, database queries — without blocking the thread, so a user interface stays responsive. Mark the method async, return Task or Task<T>, and await the slow operation.

Avoid async void except for event handlers, because exceptions inside it cannot be caught by callers. Name async methods with the Async suffix by convention.`,
          ps: `Async میتودونه ستاسو پروګرام ته اجازه درکوي چې ورو کار ته انتظار وکړي — شبکې رابلل، فایل ته لاسرسی، ډېټابېس کوېرۍ — بې له دې چې تار بند کړي، نو کارن انټرفېس ځواب ورکوونکی پاتې کېږي. میتود async نښه کړئ، Task یا Task<T> راګرځوئ او ورو عملیات await کړئ.

له async void څخه ډډه وکړئ پرته له ایونټ اداره کوونکو، ځکه دننه استثناوې یې رابلونکي نیولی نه شي. Async میتودونو ته په دودیز ډول Async وروستاړی ورکړئ.`,
        },
        code: `using System;
using System.Threading.Tasks;

class Program
{
    static async Task<string> LoadMessageAsync()
    {
        await Task.Delay(100);
        return "Lessons loaded";
    }

    static async Task Main()
    {
        string message = await LoadMessageAsync();
        Console.WriteLine(message);
    }
}`,
        output: `Lessons loaded`,
        exercise: {
          en: "What should an async method that returns a string declare as its return type?",
          ps: "هغه async میتود چې سټرېنګ راګرځوي، بېرته راګرځېدو ډول یې څه اعلان کړي؟",
        },
        answer: {
          en: "Task<string>.",
          ps: "Task<string>.",
        },
      },
      {
        slug: "project",
        title: { en: "Mini Project: Grade Book", ps: "کوچنۍ پروژه: د نمرو کتاب" },
        body: {
          en: `This project combines a class, a List, properties, and LINQ into a small grade book. It stores students, prints each score, and reports the average and the top score.

Extend it with console input for adding students, saving to a file, or grouping students by grade letter. Combining small pieces into a working whole is where real programming skill grows.`,
          ps: `دا پروژه کلاس، List، پراپرټي ګانې او LINQ په یوه کوچني د نمرو کتاب کې یوځای کوي. زده کوونکي ساتي، هره نمره چاپوي او اوسط او تر ټولو لوړه نمره راپور ورکوي.

دا پراخه کړئ: د زده کوونکو ورزیاتولو لپاره کنسول انپټ، فایل ته ساتل یا زده کوونکي د درجې په توري ګروپ کول. کوچنۍ ټوټې په کاري ټول کې یوځای کول هغه ځای دی چې واقعي پروګرامینګ مهارت وده کوي.`,
        },
        code: `using System;
using System.Collections.Generic;
using System.Linq;

class Student
{
    public string Name { get; set; }
    public int Score { get; set; }
}

class Program
{
    static void Main()
    {
        List<Student> students = new List<Student>
        {
            new Student { Name = "Ahmad", Score = 85 },
            new Student { Name = "Sara", Score = 92 },
            new Student { Name = "Omar", Score = 74 }
        };
        foreach (Student s in students)
            Console.WriteLine($"{s.Name}: {s.Score}");
        Console.WriteLine("Average: " + students.Average(s => s.Score).ToString("F1"));
        Console.WriteLine("Top: " + students.Max(s => s.Score));
    }
}`,
        output: `Ahmad: 85
Sara: 92
Omar: 74
Average: 83.7
Top: 92`,
        exercise: {
          en: "How would you count students scoring at least 80?",
          ps: "څنګه هغه زده کوونکي شمېرئ چې لږ تر لږه 80 نمرې لري؟",
        },
        answer: {
          en: "students.Count(s => s.Score >= 80)",
          ps: "students.Count(s => s.Score >= 80)",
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
        slug: "syntax",
        title: { en: "PHP Syntax", ps: "د PHP سینټکس" },
        body: {
          en: `PHP code lives between <?php and ?> tags and can be mixed into HTML. Statements end with semicolons, variables start with $, and keywords like echo and function are case-insensitive, though variable names are case-sensitive.

When the server runs a PHP file, only the output reaches the browser; the PHP source itself stays hidden. That is why PHP is called a server-side language.`,
          ps: `د PHP کوډ د <?php او ?> ټګونو ترمنځ وي او په HTML کې ګډېدلی شي. جملې په سېمي کولن پای ته رسېږي، متغیرونه په $ پیلېږي او کلمې لکه echo او function لویو وړو تورو ته حساس نه دي، خو د متغیر نومونه حساس دي.

کله چې سرور د PHP فایل چلوي، یوازې آوټپټ براوزر ته رسېږي؛ پخپله PHP کوډ پټ پاتې کېږي. همدا لامل دی چې PHP ته د سرور اړخ ژبه وايي.`,
        },
        code: `<!DOCTYPE html>
<html>
<body>
<h1><?php echo "Welcome to ATAL CODE ACADEMY"; ?></h1>
<?php
$name = "Ahmad";
echo "<p>Hello, $name</p>";
?>
</body>
</html>`,
        output: `The browser shows a heading: Welcome to ATAL CODE ACADEMY
Below it: Hello, Ahmad`,
        exercise: {
          en: "Which tags wrap PHP code?",
          ps: "کوم ټګونه د PHP کوډ چاپېروي؟",
        },
        answer: {
          en: "<?php ... ?>",
          ps: "<?php ... ?>",
        },
      },
      {
        slug: "comments",
        title: { en: "Comments in PHP", ps: "په PHP کې تبصرې" },
        body: {
          en: `Comments explain code to readers and are ignored when PHP runs. Use // or # for a single line and /* ... */ for a block of several lines.

Because PHP code never reaches the browser, comments are safe for internal notes — but never write passwords or secrets in comments or anywhere in code; keep secrets in environment configuration.`,
          ps: `تبصرې کوډ لوستونکو ته تشریح کوي او کله چې PHP چلېږي، له پامه غورځول کېږي. د یوې کرښې لپاره // یا # او د څو کرښو لپاره /* ... */ وکاروئ.

ځکه د PHP کوډ هېڅکله براوزر ته نه رسېږي، تبصرې د دننه یادښتونو لپاره خوندي دي — خو هېڅکله پاسورډونه یا رازونه په تبصرو یا کوډ کې مه لیکئ؛ رازونه په چاپېریال تنظیماتو کې وساتئ.`,
        },
        code: `<?php
// Print a greeting
echo "Hello, student<br>";
# This style also works
/* A longer explanation
   can span lines. */
echo "Keep practicing";
?>`,
        output: `Hello, student
Keep practicing`,
        exercise: {
          en: "Name two ways to start a single-line comment in PHP.",
          ps: "په PHP کې د یوې کرښې تبصرې پیلولو دوې لارې ووایئ.",
        },
        answer: {
          en: "// and #",
          ps: "// او #",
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
        slug: "echo-print",
        title: { en: "echo and print", ps: "echo او print" },
        body: {
          en: `echo and print both send output to the page. echo can take several comma-separated values and is slightly faster; print takes one value and returns 1, so it can be used inside expressions.

Double-quoted strings expand variables inside them, while single-quoted strings print the dollar sign literally. Choosing the right quotes prevents many small surprises.`,
          ps: `echo او print دواړه پاڼې ته آوټپټ لېږي. echo څو ارزښتونه په کاما جلا اخیستلی شي او لږ چټک دی؛ print یو ارزښت اخلي او 1 راګرځوي، نو په عبارتونو کې کارېدلی شي.

دوه ګوني کوټ سټرېنګونه دننه متغیرونه پراخوي، خو یو ګوني کوټ سټرېنګونه ډالر نښه په هماغه بڼه چاپوي. د سمو کوټونو ټاکل له ډېرو کوچنیو حیرانتیاوو مخنیوی کوي.`,
        },
        code: `<?php
$name = "Sara";
echo "Hello, $name<br>";
echo 'Hello, $name<br>';
print "Lessons finished: 12";
?>`,
        output: `Hello, Sara
Hello, $name
Lessons finished: 12`,
        exercise: {
          en: "Why did the second line print $name literally?",
          ps: "ولې دوهمې کرښې $name په هماغه بڼه چاپ کړ؟",
        },
        answer: {
          en: "Single quotes do not expand variables; double quotes do.",
          ps: "یو ګوني کوټونه متغیرونه نه پراخوي؛ دوه ګوني یې پراخوي.",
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
        slug: "strings",
        title: { en: "Strings", ps: "سټرېنګونه" },
        body: {
          en: `Strings hold text in single or double quotes. Join them with the dot operator ., and read a string's length with strlen. Note that strlen counts bytes, so multibyte text such as Pashto needs mb_strlen for a true character count.

Heredoc syntax with <<<TEXT is handy for long multi-line text. Escape output with htmlspecialchars whenever you print user input into HTML, to prevent broken markup and script injection.`,
          ps: `سټرېنګونه متن په یو ګونو یا دوه ګونو کوټونو کې ساتي. دا د ټکي عمل کوونکي . په واسطه ونښلوئ او اوږدوالی یې په strlen ولولئ. پام وکړئ چې strlen بایټونه شمېري، نو څو بایټه متن لکه پښتو د تورو کره شمېر لپاره mb_strlen ته اړتیا لري.

د <<<TEXT هییرډاک بڼه د اوږد څو کرښو متن لپاره اسانه ده. هر وخت چې د کارن انپټ په HTML کې چاپوئ، آوټپټ په htmlspecialchars خوندي کړئ تر څو مات مارک اپ او سکریپټ دننه کولو مخنیوی وشي.`,
        },
        code: `<?php
$first = "ATAL";
$full = $first . " CODE ACADEMY";
echo $full . "<br>";
echo "Length: " . strlen($full);
?>`,
        output: `ATAL CODE ACADEMY
Length: 17`,
        exercise: {
          en: "Which operator joins strings in PHP?",
          ps: "کوم عمل کوونکی په PHP کې سټرېنګونه نښلوي؟",
        },
        answer: {
          en: "The dot: .",
          ps: "ټکی: .",
        },
      },
      {
        slug: "string-functions",
        title: { en: "String Functions", ps: "د سټرېنګ فنکشنونه" },
        body: {
          en: `PHP has many built-in string functions: strtoupper and strtolower change case, str_replace swaps text, strpos finds a position, substr cuts a piece, and trim removes surrounding whitespace from input.

explode splits a string into an array by a separator, and implode joins an array back into a string — a pair you will use constantly when handling lists and CSV-like data.`,
          ps: `PHP ډېر جوړ شوي سټرېنګ فنکشنونه لري: strtoupper او strtolower توري بدلوي، str_replace متن بدلوي، strpos ځای مومي، substr ټوټه پرې کوي او trim له انپټ څخه چاپېره تشې لرې کوي.

explode سټرېنګ په جلا کوونکي په ارې وېشي او implode ارې بېرته په سټرېنګ نښلوي — یوه جوړه چې د لېسټونو او CSV ډول معلوماتو په اداره کولو کې به یې تل کاروئ.`,
        },
        code: `<?php
$text = "  learn php step by step  ";
$clean = trim($text);
echo strtoupper($clean) . "<br>";
echo str_replace("php", "PHP", $clean) . "<br>";
$words = explode(" ", $clean);
echo "Words: " . count($words);
?>`,
        output: `LEARN PHP STEP BY STEP
learn PHP step by step
Words: 5`,
        exercise: {
          en: "What does trim do to user input?",
          ps: "trim د کارن له انپټ سره څه کوي؟",
        },
        answer: {
          en: "It removes whitespace from both ends.",
          ps: "له دواړو پایونو تشې لرې کوي.",
        },
      },
      {
        slug: "numbers",
        title: { en: "Numbers and Math", ps: "شمېرې او ریاضي" },
        body: {
          en: `PHP numbers are integers or floats. Arithmetic uses + - * / and % for remainder, and the ** operator raises to a power. Division of two integers returns a float when it does not divide evenly, unlike C.

Math helpers include round, ceil, floor, abs, max, min, and rand for random numbers. Functions is_int and is_numeric test what kind of value you received, useful when validating form data.`,
          ps: `د PHP شمېرې بشپړې یا اعشاري دي. حساب + - * / او % د پاتې برخې لپاره کاروي او ** عمل کوونکی توان ته پورته کوي. د دوو بشپړو شمېرو وېش کله چې برابر نه وېشل کېږي، اعشاري راګرځوي، د C برعکس.

د ریاضي مرستندویان round، ceil، floor، abs، max، min او rand د تصادفي شمېرو لپاره شامل دي. is_int او is_numeric فنکشنونه ګوري چې کوم ډول ارزښت مو ترلاسه کړی، د فارم معلوماتو ګورلو پر مهال ګټور دي.`,
        },
        code: `<?php
echo 7 / 2 . "<br>";
echo 2 ** 10 . "<br>";
echo round(4.567, 2) . "<br>";
echo max(85, 92, 74);
?>`,
        output: `3.5
1024
4.57
92`,
        exercise: {
          en: "What does 17 % 5 give?",
          ps: "17 % 5 څه ورکوي؟",
        },
        answer: {
          en: "2.",
          ps: "2.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي" },
        body: {
          en: `Operators include arithmetic, assignment shortcuts like += and .= for strings, comparison == and ===, and logical &&, ||, and !. The === operator compares both value and type, so 5 === \\"5\\" is false while 5 == \\"5\\" is true.

Prefer === in conditions to avoid surprising type juggling. The ?? operator supplies a default when a value is null or missing, perfect for optional form fields.`,
          ps: `عمل کوونکي حسابي، لنډې لارې لکه += او د سټرېنګونو لپاره .=، پرتله == او === او منطقي &&، || او ! شامل دي. === عمل کوونکی ارزښت او ډول دواړه پرتله کوي، نو 5 === \\"5\\" ناسم دی خو 5 == \\"5\\" سم دی.

په شرطونو کې === غوره کړئ تر څو له حیرانوونکي ډول بدلولو مخنیوی وشي. ?? عمل کوونکی عادي ارزښت ورکوي کله چې ارزښت null وي یا نه وي، د اختیاري فارم فیلډونو لپاره مناسب دی.`,
        },
        code: `<?php
$score = 85;
$score += 5;
var_dump($score == "90");
var_dump($score === "90");
$name = $_GET["name"] ?? "Guest";
echo "Hello, $name";
?>`,
        output: `bool(true)
bool(false)
Hello, Guest`,
        exercise: {
          en: "Why is $score === \"90\" false?",
          ps: "ولې $score === \"90\" ناسم دی؟",
        },
        answer: {
          en: "=== also compares types: int 90 is not string \"90\".",
          ps: "=== ډولونه هم پرتله کوي: int 90 سټرېنګ \"90\" نه دی.",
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
        slug: "switch",
        title: { en: "The switch Statement", ps: "د switch جمله" },
        body: {
          en: `switch compares one value against case labels and runs the matching block until break. Without break, execution continues into the following cases, which is occasionally useful for grouping but usually a bug.

default runs when nothing matches. Note that switch compares loosely with ==, so be careful when types differ; match expressions in PHP 8 compare strictly and return a value.`,
          ps: `switch یو ارزښت له case نښو سره پرتله کوي او برابر بلاک تر break پورې چلوي. بې له break، چلېدل بلونو caseونو ته دوام کوي، چې کله ناکله د ګروپ کولو لپاره ګټور دی خو معمولاً تېروتنه وي.

default هغه وخت چلېږي چې هېڅ برابر نه شي. پام وکړئ چې switch په == نرم پرتله کوي، نو کله چې ډولونه توپیر ولري، پام کوئ؛ په PHP 8 کې match عبارتونه په سخت ډول پرتله کوي او ارزښت راګرځوي.`,
        },
        code: `<?php
$day = 3;
switch ($day) {
    case 1: echo "Saturday"; break;
    case 2: echo "Sunday"; break;
    case 3: echo "Monday"; break;
    default: echo "Another day";
}
?>`,
        output: `Monday`,
        exercise: {
          en: "What happens if you forget break after a case?",
          ps: "که له case وروسته break هېر کړئ، څه به وشي؟",
        },
        answer: {
          en: "Execution falls through into the next case.",
          ps: "چلېدل بل case ته لوېږي.",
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
      {
        slug: "parameters",
        title: { en: "Function Parameters", ps: "د فنکشن پارامیټرونه" },
        body: {
          en: `Parameters receive values when a function is called. You can declare types such as string or int, give default values for optional parameters, and use variadic parameters with ... to accept any number of arguments as an array.

Type declarations catch wrong data early and document what the function expects. Return types after the parameter list, like : string, promise what comes back.`,
          ps: `پارامیټرونه هغه وخت ارزښتونه ترلاسه کوي چې فنکشن راوبلل شي. تاسو ډولونه لکه string یا int اعلانولی شئ، اختیاري پارامیټرونو ته عادي ارزښتونه ورکولی شئ او په ... سره هر شمېر ارګومېنټونه د ارې په توګه منلی شئ.

د ډول اعلانونه ناسم معلومات ژر نیسي او ښيي چې فنکشن څه تمه لري. د پارامیټرونو له لېسټ وروسته بېرته راګرځېدو ډولونه، لکه : string، ژمنه کوي چې څه بېرته راځي.`,
        },
        code: `<?php
function greet(string $name, string $greeting = "Hello"): string {
    return "$greeting, $name!";
}

function total(int ...$numbers): int {
    return array_sum($numbers);
}

echo greet("Ahmad") . "<br>";
echo greet("Sara", "Welcome") . "<br>";
echo "Total: " . total(10, 20, 30);
?>`,
        output: `Hello, Ahmad!
Welcome, Sara!
Total: 60`,
        exercise: {
          en: "What does ...$numbers collect?",
          ps: "...$numbers څه راټولوي؟",
        },
        answer: {
          en: "All extra arguments, as an array.",
          ps: "ټول اضافي ارګومېنټونه، د ارې په توګه.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "ارې ګانې" },
        body: {
          en: `PHP arrays are ordered maps that hold values under keys. Indexed arrays use numbers starting at 0, and count tells how many elements there are. Add elements with $arr[] = value, and loop with foreach, the natural way to visit every element.

Handy functions include sort and rsort for ordering, array_push for appending, in_array for checking membership, and array_sum for totals. Arrays can also nest inside each other for tables of data.`,
          ps: `د PHP ارې ګانې ترتیب شوي مېپونه دي چې ارزښتونه تر کیلي ګانو لاندې ساتي. انډېکس شوې ارې ګانې شمېرې کاروي چې له 0 پیلېږي او count وايي څو عناصر شته. عناصر په $arr[] = value ورزیات کړئ او په foreach وګرځئ، هر عنصر ته د تګ طبیعي لاره.

ګټور فنکشنونه sort او rsort د ترتیب لپاره، array_push د ورزیاتولو لپاره، in_array د غړیتوب ګورلو لپاره او array_sum د مجموعو لپاره شامل دي. ارې ګانې یو د بل دننه هم کېښودل کېدلی شي د معلوماتو جدولونو لپاره.`,
        },
        code: `<?php
$lessons = ["Intro", "Variables", "Loops"];
$lessons[] = "Functions";
echo "Count: " . count($lessons) . "<br>";
foreach ($lessons as $lesson) {
    echo "- $lesson<br>";
}
?>`,
        output: `Count: 4
- Intro
- Variables
- Loops
- Functions`,
        exercise: {
          en: "What index does the first element have?",
          ps: "لومړی عنصر کوم انډېکس لري؟",
        },
        answer: {
          en: "0.",
          ps: "0.",
        },
      },
      {
        slug: "associative-arrays",
        title: { en: "Associative Arrays", ps: "شریکې ارې ګانې" },
        body: {
          en: `Associative arrays use named keys instead of numbers, like a small record: a student with name, city, and score. Access values with the key in brackets, and loop with foreach as $key => $value to get both.

This shape matches database rows and JSON objects closely, so you will see it everywhere in PHP. Check existence with isset or the ?? default operator before reading a key that might be missing.`,
          ps: `شریکې ارې ګانې د شمېرو پر ځای نومول شوې کیلي ګانې کاروي، لکه کوچنی ریکارډ: زده کوونکی له نوم، ښار او نمرې سره. ارزښتونو ته په قوسونو کې کیلي ورسېږئ او په foreach کې $key => $value وګرځئ تر څو دواړه واخلئ.

دا بڼه د ډېټابېس کرښو او JSON ابجیکټونو سره نږدې برابره ده، نو په PHP کې به یې هر چېرته ووینئ. له هغې کیلي لوستلو مخکې چې ښايي نه وي، په isset یا ?? عادي عمل کوونکي شتون وګورئ.`,
        },
        code: `<?php
$student = ["name" => "Ahmad", "city" => "Kabul", "score" => 85];
echo $student["name"] . " from " . $student["city"] . "<br>";
foreach ($student as $key => $value) {
    echo "$key: $value<br>";
}
?>`,
        output: `Ahmad from Kabul
name: Ahmad
city: Kabul
score: 85`,
        exercise: {
          en: "How do you read the score from $student?",
          ps: "له $student څخه نمره څنګه لولئ؟",
        },
        answer: {
          en: "$student[\"score\"]",
          ps: "$student[\"score\"]",
        },
      },
      {
        slug: "superglobals",
        title: { en: "Superglobal Variables", ps: "سوپرګلوبل متغیرونه" },
        body: {
          en: `Superglobals are built-in arrays available everywhere in your script. $_GET holds URL query values, $_POST holds submitted form data, $_SERVER describes the request and server, and $_SESSION and $_COOKIE hold visitor state.

Treat everything from $_GET and $_POST as untrusted: validate types and ranges, and escape before printing. Never place raw user input into SQL queries or HTML.`,
          ps: `سوپرګلوبلونه جوړې شوې ارې ګانې دي چې ستاسو په سکریپټ کې هر چېرته شته. $_GET د URL پوښتنې ارزښتونه ساتي، $_POST لېږل شوي فارم معلومات، $_SERVER غوښتنه او سرور تشریح کوي او $_SESSION او $_COOKIE د لیدونکي حالت ساتي.

له $_GET او $_POST څخه هر څه بې باوره وګڼئ: ډولونه او حدود وګورئ او له چاپ مخکې یې خوندي کړئ. هېڅکله خام کارن انپټ په SQL کوېریو یا HTML کې مه ږدئ.`,
        },
        code: `<?php
// Page opened as: page.php?name=Sara
$name = $_GET["name"] ?? "Guest";
echo "Hello, " . htmlspecialchars($name) . "<br>";
echo "Method: " . $_SERVER["REQUEST_METHOD"];
?>`,
        output: `Hello, Sara
Method: GET`,
        exercise: {
          en: "Which superglobal holds values from the URL query string?",
          ps: "کوم سوپرګلوبل د URL پوښتنې ارزښتونه ساتي؟",
        },
        answer: {
          en: "$_GET.",
          ps: "$_GET.",
        },
      },
      {
        slug: "forms",
        title: { en: "HTML Forms and PHP", ps: "HTML فارمونه او PHP" },
        body: {
          en: `An HTML form sends data to a PHP script named in its action. With method=\\"get\\" values appear in the URL; with method=\\"post\\" they travel in the request body, which suits larger or sensitive data like passwords.

Each input needs a name attribute, because that name becomes the key in $_GET or $_POST. The script then reads, validates, and responds — the basic rhythm of every interactive website.`,
          ps: `HTML فارم معلومات هغه PHP سکریپټ ته لېږي چې په action کې یې نومول شوی. په method=\\"get\\" ارزښتونه په URL کې ښکاري؛ په method=\\"post\\" د غوښتنې په بدن کې ځي، چې لویو یا حساس معلوماتو لکه پاسورډونو ته مناسب دی.

هر انپټ name ځانګړتیا ته اړتیا لري، ځکه هماغه نوم په $_GET یا $_POST کې کیلي کېږي. سکریپټ بیا لولي، ګوري او ځواب ورکوي — د هر تعاملي وېبسایټ بنسټیز تال.`,
        },
        code: `<form method="post" action="welcome.php">
  <label>Your name: <input type="text" name="name"></label>
  <button type="submit">Send</button>
</form>

<?php
// welcome.php
$name = $_POST["name"] ?? "";
echo "Welcome, " . htmlspecialchars($name);
?>`,
        output: `After typing Sara and pressing Send, welcome.php shows:
Welcome, Sara`,
        exercise: {
          en: "Why must each input have a name attribute?",
          ps: "ولې هر انپټ باید name ځانګړتیا ولري؟",
        },
        answer: {
          en: "The name becomes the key PHP uses to read the value.",
          ps: "نوم هغه کیلي کېږي چې PHP یې ارزښت لوستلو لپاره کاروي.",
        },
      },
      {
        slug: "form-validation",
        title: { en: "Form Validation", ps: "د فارم ګورل" },
        body: {
          en: `Validation checks submitted data before you use or store it: required fields are present, emails look like emails, numbers are in range. Collect error messages and show them next to the form so users can fix mistakes.

Validate on the server even if the browser also checks, because requests can bypass your page entirely. filter_var with FILTER_VALIDATE_EMAIL is a built-in helper for email checks.`,
          ps: `ګورل لېږل شوي معلومات ګوري مخکې له دې چې وکاروئ یا وساتئ: اړین فیلډونه شته، اېمېلونه د اېمېل په څېر ښکاري، شمېرې په حد کې دي. د تېروتنې پیغامونه راټول کړئ او فارم ته نږدې یې وښيئ تر څو کارن تېروتنې سمې کړي.

په سرور وګورئ که څه هم براوزر هم ګوري، ځکه غوښتنې ستاسو پاڼه په بشپړ ډول تېرولی شي. filter_var له FILTER_VALIDATE_EMAIL سره د اېمېل ګورلو لپاره جوړ شوی مرستندوی دی.`,
        },
        code: `<?php
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$errors = [];
if ($name === "") $errors[] = "Name is required";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email";

if ($errors) {
    foreach ($errors as $e) echo $e . "<br>";
} else {
    echo "Thank you, " . htmlspecialchars($name);
}
?>`,
        output: `If the name is empty and email is wrong, the page shows:
Name is required
Invalid email`,
        exercise: {
          en: "Why validate on the server if the browser already checks?",
          ps: "ولې په سرور وګورئ که براوزر لا ګوري؟",
        },
        answer: {
          en: "Requests can bypass the browser; only server checks are trustworthy.",
          ps: "غوښتنې براوزر تېرولی شي؛ یوازې د سرور ګورل باوري دي.",
        },
      },
      {
        slug: "sessions",
        title: { en: "Sessions", ps: "سېشنونه" },
        body: {
          en: `HTTP forgets visitors between requests, so sessions remember them. session_start() creates or resumes a session, and values stored in $_SESSION persist across pages for that visitor, identified by a cookie.

Sessions power logins and shopping carts. Store only small data like a user id, regenerate the session id after login, and destroy the session on logout.`,
          ps: `HTTP لیدونکي د غوښتنو ترمنځ هېروي، نو سېشنونه یې په یاد ساتي. session_start() سېشن جوړوي یا بیا پیلوي او په $_SESSION کې ساتل شوي ارزښتونه د هغه لیدونکي لپاره په پاڼو کې پاتې کېږي، چې په کوکي پېژندل کېږي.

سېشنونه ننوتل او د پېرودلو کارټونه چلوي. یوازې کوچني معلومات لکه د کارن id وساتئ، له ننوتلو وروسته د سېشن id بیا جوړ کړئ او په وتلو سېشن له منځه یوسئ.`,
        },
        code: `<?php
session_start();
$_SESSION["user"] = "Ahmad";
$_SESSION["lessons"] = 12;
echo "Welcome back, " . $_SESSION["user"] . "<br>";
echo "Lessons finished: " . $_SESSION["lessons"];
?>`,
        output: `Welcome back, Ahmad
Lessons finished: 12`,
        exercise: {
          en: "What must you call before using $_SESSION?",
          ps: "له $_SESSION کارولو مخکې څه باید راوبولئ؟",
        },
        answer: {
          en: "session_start().",
          ps: "session_start().",
        },
      },
      {
        slug: "cookies",
        title: { en: "Cookies", ps: "کوکي ګانې" },
        body: {
          en: `Cookies are small pieces of data the server asks the browser to store and send back with later requests. setcookie sets one with an expiry time; values arrive in $_COOKIE on the next request.

Use cookies for preferences like language or theme. Never store sensitive data in cookies, because users can read and change them; keep secrets in sessions on the server instead.`,
          ps: `کوکي ګانې کوچني معلومات دي چې سرور له براوزر څخه غواړي وساتي او په وروستیو غوښتنو کې بېرته ولېږي. setcookie یوه له پای وخت سره ټاکي؛ ارزښتونه په بلې غوښتنې کې په $_COOKIE کې راځي.

کوکي ګانې د غوره توبونو لپاره وکاروئ لکه ژبه یا بڼه. هېڅکله حساس معلومات په کوکي ګانو کې مه ساتئ، ځکه کارن یې لوستلی او بدلولی شي؛ رازونه پر ځای یې په سرور کې په سېشنونو کې وساتئ.`,
        },
        code: `<?php
// Remember the language for 30 days
setcookie("lang", "ps", time() + 60 * 60 * 24 * 30, "/");
$lang = $_COOKIE["lang"] ?? "en";
echo "Language: $lang";
?>`,
        output: `Language: ps (on the next visit, after the cookie is stored)`,
        exercise: {
          en: "Why should passwords never be stored in cookies?",
          ps: "ولې پاسورډونه هېڅکله په کوکي ګانو کې نه ساتل کېږي؟",
        },
        answer: {
          en: "Cookies live in the browser and users can read or modify them.",
          ps: "کوکي ګانې په براوزر کې وي او کارن یې لوستلی یا بدلولی شي.",
        },
      },
      {
        slug: "file-handling",
        title: { en: "File Handling", ps: "د فایلونو اداره کول" },
        body: {
          en: `PHP reads and writes files with functions like file_get_contents, file_put_contents, and fopen/fwrite/fclose for finer control. The FILE_APPEND flag adds to a file instead of replacing it.

Check file_exists before reading, and handle failures gracefully. Be very careful with file paths built from user input: an attacker who controls the path may read files outside your intended folder.`,
          ps: `PHP فایلونه په فنکشنونو لولي او لیکي لکه file_get_contents، file_put_contents او fopen/fwrite/fclose د ښه کنټرول لپاره. FILE_APPEND نښه فایل ته ورزیاتوي د دې پر ځای چې بدل یې کړي.

له لوستلو مخکې file_exists وګورئ او ناکامۍ په ښه ډول اداره کړئ. له کارن انپټ څخه جوړو شویو فایل لارو سره ډېر پام کوئ: بریدګر چې لاره کنټرولوي، ښايي ستاسو له موخې فولډر بهر فایلونه ولولي.`,
        },
        code: `<?php
file_put_contents("progress.txt", "Finished 12 lessons\\n");
file_put_contents("progress.txt", "Next: Functions\\n", FILE_APPEND);
echo file_get_contents("progress.txt");
?>`,
        output: `Finished 12 lessons
Next: Functions`,
        exercise: {
          en: "Which flag appends instead of overwriting?",
          ps: "کومه نښه د بدلولو پر ځای ورزیاتوي؟",
        },
        answer: {
          en: "FILE_APPEND.",
          ps: "FILE_APPEND.",
        },
      },
      {
        slug: "oop-classes",
        title: { en: "OOP: Classes and Objects", ps: "OOP: کلاسونه او ابجیکټونه" },
        body: {
          en: `Object-oriented PHP groups data and behavior into classes. Properties hold state, methods perform actions, and $this refers to the current object inside its methods. Objects are created with new.

Classes model the things in your application — students, courses, orders — keeping related logic together instead of scattering functions and arrays.`,
          ps: `ابجیکټ پر بنسټ PHP معلومات او چلند په کلاسونو کې راټولوي. پراپرټي ګانې حالت ساتي، میتودونه عملونه کوي او $this په میتودونو کې اوسني ابجیکټ ته اشاره کوي. ابجیکټونه په new جوړېږي.

کلاسونه ستاسو په اپ کې شیان ښيي — زده کوونکي، کورسونه، امرونه — اړوند منطق یوځای ساتي د دې پر ځای چې فنکشنونه او ارې ګانې خپرې وي.`,
        },
        code: `<?php
class Student {
    public string $name;
    public int $score;
    public function show(): void {
        echo "$this->name: $this->score<br>";
    }
}

$s = new Student();
$s->name = "Sara";
$s->score = 92;
$s->show();
?>`,
        output: `Sara: 92`,
        exercise: {
          en: "Inside a method, what does $this refer to?",
          ps: "د میتود دننه $this څه ته اشاره کوي؟",
        },
        answer: {
          en: "The current object the method was called on.",
          ps: "هغه اوسنی ابجیکټ چې میتود پرې راوبلل شو.",
        },
      },
      {
        slug: "constructors",
        title: { en: "Constructors", ps: "کنسټرکټرونه" },
        body: {
          en: `The __construct method runs automatically when an object is created, initializing its properties. PHP 8 constructor property promotion lets you declare and assign properties directly in the parameter list, removing repetitive code.

Requiring values in the constructor ensures objects never exist half-initialized. Visibility keywords public, private, and protected control who can access each property.`,
          ps: `__construct میتود په خپلکار ډول هغه وخت چلېږي چې ابجیکټ جوړ شي، پراپرټي ګانې یې لومړني ارزښتونه اخلي. د PHP 8 کنسټرکټر پراپرټي پرمختګ درته اجازه درکوي چې پراپرټي ګانې په مستقیم ډول د پارامیټرونو په لېسټ کې اعلان او ورکړئ، تکراري کوډ لرې کوي.

په کنسټرکټر کې ارزښتونه غوښتل ډاډ ورکوي چې ابجیکټونه هېڅکله نیم لومړني نه وي. د لیدو کلمې public، private او protected کنټرولوي چې څوک هرې پراپرټي ته رسېدلی شي.`,
        },
        code: `<?php
class Student {
    public function __construct(
        public string $name,
        public int $score
    ) {}
    public function show(): void {
        echo "$this->name: $this->score<br>";
    }
}

$a = new Student("Ahmad", 85);
$b = new Student("Laila", 90);
$a->show();
$b->show();
?>`,
        output: `Ahmad: 85
Laila: 90`,
        exercise: {
          en: "What is the constructor method named in PHP?",
          ps: "په PHP کې کنسټرکټر میتود څه نومېږي؟",
        },
        answer: {
          en: "__construct.",
          ps: "__construct.",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث" },
        body: {
          en: `A class can extend another to reuse its properties and methods and add its own. Teacher extends Person, inheriting name and greet while adding subject. The parent:: prefix calls the parent version of a method or constructor.

Mark a class or method final when it must not be extended or overridden. Prefer inheritance for true is-a relationships; otherwise compose objects together.`,
          ps: `کلاس بل پراخولی شي تر څو پراپرټي ګانې او میتودونه یې بیا وکاروي او خپل ورزیات کړي. Teacher، Person پراخوي، نوم او greet په میراث اخلي خو subject ورزیاتوي. parent:: مختاړی د میتود یا کنسټرکټر پلرنۍ بڼه رابولي.

کلاس یا میتود final نښه کړئ کله چې باید پراخ یا اووررایډ نه شي. د واقعي is-a اړیکو لپاره میراث غوره کړئ؛ که نه ابجیکټونه سره یوځای کړئ.`,
        },
        code: `<?php
class Person {
    public function __construct(public string $name) {}
    public function greet(): void {
        echo "Hello, I am $this->name<br>";
    }
}

class Teacher extends Person {
    public string $subject = "Java";
}

$t = new Teacher("Ustad Karim");
$t->greet();
echo "Subject: $t->subject";
?>`,
        output: `Hello, I am Ustad Karim
Subject: Java`,
        exercise: {
          en: "Which keyword makes a class inherit from another?",
          ps: "کومه کلمه کلاس له بل څخه میراث اخلي؟",
        },
        answer: {
          en: "extends.",
          ps: "extends.",
        },
      },
      {
        slug: "interfaces",
        title: { en: "Interfaces", ps: "انټرفېسونه" },
        body: {
          en: `An interface lists methods a class must implement, without providing bodies. A class can implement several interfaces, promising several capabilities at once, and type hints can accept any class honoring the contract.

Interfaces decouple code: a function accepting Payable works with card, cash, or future payment classes alike. This flexibility is why frameworks are built around interfaces.`,
          ps: `انټرفېس هغه میتودونه لیکي چې کلاس یې باید پلي کړي، بې له بدن ورکولو. کلاس څو انټرفېسونه پلي کولی شي، په یوه وخت کې څو وړتیاوې ژمنه کوي او ډول نښې هر هغه کلاس منلی شي چې تړون ساتي.

انټرفېسونه کوډ جلا کوي: هغه فنکشن چې Payable مني، له کارډ، نغدو یا راتلونکو تادیې کلاسونو سره یو شان کار کوي. همدا انعطاف دی چې فریم ورکونه د انټرفېسونو پر شاوخوا جوړېږي.`,
        },
        code: `<?php
interface Payable {
    public function pay(float $amount): string;
}

class CashPayment implements Payable {
    public function pay(float $amount): string {
        return "Paid $amount in cash";
    }
}

$payment = new CashPayment();
echo $payment->pay(250);
?>`,
        output: `Paid 250 in cash`,
        exercise: {
          en: "How many interfaces can one class implement?",
          ps: "یو کلاس څو انټرفېسونه پلي کولی شي؟",
        },
        answer: {
          en: "As many as needed, separated by commas.",
          ps: "څومره چې اړتیا وي، په کاما جلا.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې" },
        body: {
          en: `Exceptions signal errors that should interrupt normal flow. throw raises one, try wraps risky code, catch handles matching types, and finally always runs for cleanup. PHP's built-in Exception class carries a message you read with getMessage().

Throw exceptions for truly exceptional failures, and catch them where you can actually recover or show a helpful message — not everywhere by reflex.`,
          ps: `استثناوې هغه تېروتنې ښيي چې عادي بهیر باید ودروي. throw یوه پورته کوي، try خطرناک کوډ چاپېروي، catch برابر ډولونه اداره کوي او finally تل د پاکولو لپاره چلېږي. د PHP جوړ شوی Exception کلاس پیغام ساتي چې په getMessage() یې لولئ.

استثناوې د واقعي استثنايي ناکامیو لپاره وغورځوئ او هلته یې ونیسئ چې واقعاً روغېدلی یا ګټور پیغام ښودلی شئ — نه هر چېرته په عادت.`,
        },
        code: `<?php
function divide(float $a, float $b): float {
    if ($b == 0) {
        throw new Exception("Division by zero");
    }
    return $a / $b;
}

try {
    echo divide(10, 0);
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>`,
        output: `Error: Division by zero`,
        exercise: {
          en: "Which method reads an exception's message?",
          ps: "کوم میتود د استثنا پیغام لولي؟",
        },
        answer: {
          en: "getMessage().",
          ps: "getMessage().",
        },
      },
      {
        slug: "mysql-basics",
        title: { en: "MySQL Basics with PDO", ps: "د PDO سره MySQL بنسټونه" },
        body: {
          en: `PHP commonly talks to MySQL through PDO, a database layer supporting prepared statements. You connect with a DSN string, prepare a query with placeholders, and execute it with values kept separate from the SQL text.

Prepared statements are essential: they prevent SQL injection, where attacker input changes the meaning of your query. Never build queries by gluing user input into strings. Wrap connections in try-catch to handle failures.`,
          ps: `PHP معمولاً له MySQL سره د PDO له لارې خبرې کوي، د ډېټابېس پوړ چې چمتو جملې ملاتړ کوي. تاسو په DSN سټرېنګ نښلېږئ، کوېري په ځای نیونکو چمتو کوئ او په ارزښتونو یې چلوئ چې له SQL متن څخه جلا ساتل کېږي.

چمتو جملې اړینې دي: دا SQL انجکشن مخنیوی کوي، چېرته چې د بریدګر انپټ ستاسو کوېري مانا بدلوي. هېڅکله کوېرۍ د کارن انپټ په سټرېنګونو نښلولو مه جوړوئ. نښلونې په try-catch کې ونیسئ تر څو ناکامۍ اداره کړئ.`,
        },
        code: `<?php
$pdo = new PDO("mysql:host=localhost;dbname=academy", "user", "secret");
$stmt = $pdo->prepare("SELECT name, score FROM students WHERE city = ?");
$stmt->execute(["Kabul"]);
foreach ($stmt as $row) {
    echo $row["name"] . ": " . $row["score"] . "<br>";
}
?>`,
        output: `Ahmad: 85
Omar: 74`,
        exercise: {
          en: "Why use prepared statements with placeholders?",
          ps: "ولې چمتو جملې له ځای نیونکو سره وکاروئ؟",
        },
        answer: {
          en: "They separate data from SQL, preventing SQL injection.",
          ps: "دا معلومات له SQL څخه جلا کوي، SQL انجکشن مخنیوی کوي.",
        },
      },
      {
        slug: "json",
        title: { en: "Working with JSON", ps: "له JSON سره کار کول" },
        body: {
          en: `JSON is the common format for exchanging data with JavaScript and APIs. json_encode turns PHP arrays and objects into JSON text, and json_decode parses JSON back, returning objects by default or associative arrays when you pass true.

When your PHP script is an API endpoint, send a Content-Type: application/json header before echoing the encoded data so clients interpret it correctly.`,
          ps: `JSON د JavaScript او API ګانو سره معلوماتو تبادلې لپاره عامه بڼه ده. json_encode د PHP ارې ګانې او ابجیکټونه په JSON متن بدلوي او json_decode JSON بېرته لولي، په عادي ډول ابجیکټونه راګرځوي یا شریکې ارې ګانې کله چې true ورکړئ.

کله چې ستاسو PHP سکریپټ API پای ټکی وي، له کوډ شویو معلوماتو چاپ مخکې Content-Type: application/json هیډر ولېږئ تر څو پېرودونکي یې سم درک کړي.`,
        },
        code: `<?php
$student = ["name" => "Sara", "score" => 92];
$json = json_encode($student);
echo $json . "<br>";

$data = json_decode($json, true);
echo $data["name"] . " scored " . $data["score"];
?>`,
        output: `{"name":"Sara","score":92}
Sara scored 92`,
        exercise: {
          en: "What does the true argument in json_decode do?",
          ps: "په json_decode کې true ارګومېنټ څه کوي؟",
        },
        answer: {
          en: "It returns associative arrays instead of objects.",
          ps: "د ابجیکټونو پر ځای شریکې ارې ګانې راګرځوي.",
        },
      },
      {
        slug: "project",
        title: { en: "Mini Project: Student List Page", ps: "کوچنۍ پروژه: د زده کوونکو لېسټ پاڼه" },
        body: {
          en: `This project renders a small student list page from an array of associative arrays, computing the average with a loop and escaping output with htmlspecialchars. It mirrors how real PHP pages turn data into HTML.

Extend it by loading students from MySQL with PDO, adding a form to insert new students, or filtering by city from $_GET. Each addition practices one lesson in a real setting.`,
          ps: `دا پروژه د شریکو ارې ګانو له ارې څخه کوچنۍ د زده کوونکو لېسټ پاڼه ښيي، اوسط په لوپ حسابوي او آوټپټ په htmlspecialchars خوندي کوي. دا ښيي چې واقعي PHP پاڼې معلومات په HTML بدلوي.

دا پراخه کړئ: زده کوونکي له MySQL څخه په PDO راوړئ، د نویو زده کوونکو ورزیاتولو فارم ورزیات کړئ یا له $_GET څخه په ښار فلټر کړئ. هر ورزیاتول یو درس په واقعي چاپېریال کې تمرینوي.`,
        },
        code: `<?php
$students = [
    ["name" => "Ahmad", "city" => "Kabul", "score" => 85],
    ["name" => "Sara", "city" => "Herat", "score" => 92],
    ["name" => "Omar", "city" => "Kabul", "score" => 74],
];
$sum = 0;
foreach ($students as $s) {
    echo htmlspecialchars($s["name"]) . " (" . $s["city"] . "): " . $s["score"] . "<br>";
    $sum += $s["score"];
}
echo "Average: " . round($sum / count($students), 1);
?>`,
        output: `Ahmad (Kabul): 85
Sara (Herat): 92
Omar (Kabul): 74
Average: 83.7`,
        exercise: {
          en: "Why escape names with htmlspecialchars before printing?",
          ps: "ولې له چاپ مخکې نومونه په htmlspecialchars خوندي کړئ؟",
        },
        answer: {
          en: "So special characters cannot break the HTML or inject scripts.",
          ps: "تر څو ځانګړي توري HTML مات یا سکریپټونه دننه نه کړي.",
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
        slug: "distinct",
        title: { en: "SELECT DISTINCT", ps: "SELECT DISTINCT" },
        body: {
          en: `DISTINCT removes duplicate values from the result. If several students share a city, SELECT DISTINCT city lists each city once — perfect for building filter menus or checking what values exist. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

DISTINCT applies to the whole combination of selected columns, so SELECT DISTINCT city, score can still repeat a city when scores differ.`,
          ps: `DISTINCT له پایلې څخه تکراري ارزښتونه لرې کوي. که څو زده کوونکي یو ښار شریک کړي، SELECT DISTINCT city هر ښار یو ځل لیکي — د فلټر مینو جوړولو یا شته ارزښتونو ګورلو لپاره مناسب دی. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

DISTINCT د ټاکل شویو کالمونو پر ټول ترکیب پلي کېږي، نو SELECT DISTINCT city, score بیا هم ښار تکرارولی شي کله چې نمرې توپیر ولري.`,
        },
        code: `SELECT DISTINCT city
FROM students;`,
        output: `city
------
Kabul
Herat`,
        exercise: {
          en: "How many rows does SELECT city FROM students; return, and how many with DISTINCT?",
          ps: "SELECT city FROM students; څو کرښې راګرځوي او له DISTINCT سره څو؟",
        },
        answer: {
          en: "3 rows without DISTINCT (Kabul twice), 2 with it.",
          ps: "بې له DISTINCT 3 کرښې (Kabul دوه ځله)، ورسره 2.",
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
        slug: "and-or-not",
        title: { en: "AND, OR, and NOT", ps: "AND، OR او NOT" },
        body: {
          en: `AND requires both conditions to be true, OR requires at least one, and NOT reverses a condition. Parentheses control grouping when you mix them, just like in mathematics — always add them for clarity. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Without parentheses, AND binds more tightly than OR, which is a frequent source of wrong results. Write the grouping you mean.`,
          ps: `AND غواړي چې دواړه شرطونه سم وي، OR لږ تر لږه یو غواړي او NOT شرط اړوي. قوسونه ګروپ کول کنټرولوي کله چې یې ګډوئ، لکه په ریاضي کې — تل یې د روښانتیا لپاره ورزیات کړئ. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

بې له قوسونو، AND تر OR کلک تړل کېږي، چې د ناسمو پایلو عامه سرچینه ده. هغه ګروپ کول ولیکئ چې موخه مو ده.`,
        },
        code: `SELECT name, city, score
FROM students
WHERE (city = 'Kabul' AND score >= 80)
   OR score >= 90;`,
        output: `name  | city  | score
------+-------+------
Ahmad | Kabul | 85
Sara  | Herat | 92`,
        exercise: {
          en: "Which students match WHERE city = 'Kabul' AND score >= 80?",
          ps: "کوم زده کوونکي له WHERE city = 'Kabul' AND score >= 80 سره برابرېږي؟",
        },
        answer: {
          en: "Only Ahmad: Omar is from Kabul but scored 74.",
          ps: "یوازې Ahmad: Omar له Kabul دی خو 74 یې اخیستي.",
        },
      },
      {
        slug: "order-by",
        title: { en: "ORDER BY", ps: "ORDER BY" },
        body: {
          en: `ORDER BY sorts the result rows. ASC is ascending (the default) and DESC is descending. You can sort by several columns: the first decides, and ties fall to the next column. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Without ORDER BY, the database may return rows in any order, and that order can change. If order matters to your page or report, always state it explicitly.`,
          ps: `ORDER BY د پایلې کرښې ترتیبوي. ASC پورته تلونکی دی (عادي) او DESC ښکته تلونکی. تاسو په څو کالمونو ترتیبولی شئ: لومړی پرېکړه کوي او برابرۍ بل کالم ته ځي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

بې له ORDER BY، ډېټابېس کرښې په هر ترتیب راګرځولی شي او هغه ترتیب بدلېدلی شي. که ترتیب ستاسو پاڼې یا راپور ته مهم وي، تل یې په ښکاره ډول ووایئ.`,
        },
        code: `SELECT name, city, score
FROM students
ORDER BY city ASC, score DESC;`,
        output: `name  | city  | score
------+-------+------
Sara  | Herat | 92
Ahmad | Kabul | 85
Omar  | Kabul | 74`,
        exercise: {
          en: "Who appears first with ORDER BY score ASC?",
          ps: "په ORDER BY score ASC کې څوک لومړی راځي؟",
        },
        answer: {
          en: "Omar, with the lowest score, 74.",
          ps: "Omar، په تر ټولو کمې نمرې، 74.",
        },
      },
      {
        slug: "insert",
        title: { en: "INSERT INTO", ps: "INSERT INTO" },
        body: {
          en: `INSERT INTO adds a new row. List the columns, then the values in the same order inside VALUES. Text goes in single quotes; numbers do not. You can insert several rows in one statement by separating value groups with commas. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

If a column has a default value or auto-increments, you may omit it from the list. Naming columns explicitly protects you when the table structure changes later.`,
          ps: `INSERT INTO نوې کرښه ورزیاتوي. کالمونه ولیکئ، بیا ارزښتونه په هماغه ترتیب د VALUES دننه. متن په یو ګونو کوټونو کې وي؛ شمېرې نه. تاسو څو کرښې په یوه جمله کې دننه کولی شئ چې د ارزښت ګروپونه په کاما جلا کړئ. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

که کالم عادي ارزښت ولري یا پخپله زیاتېږي، له لېسټ څخه یې پرېښودلی شئ. کالمونه په ښکاره ډول نومول مو ساتي کله چې د جدول جوړښت وروسته بدل شي.`,
        },
        code: `INSERT INTO students (id, name, city, score)
VALUES (4, 'Laila', 'Balkh', 88);

SELECT name, city, score
FROM students
WHERE id = 4;`,
        output: `name  | city  | score
------+-------+------
Laila | Balkh | 88`,
        exercise: {
          en: "Write an INSERT for a student named Yusuf from Kandahar with score 79 and id 5.",
          ps: "د Yusuf په نوم زده کوونکي لپاره INSERT ولیکئ چې له Kandahar وي، نمره یې 79 او id یې 5 وي.",
        },
        answer: {
          en: "INSERT INTO students (id, name, city, score) VALUES (5, 'Yusuf', 'Kandahar', 79);",
          ps: "INSERT INTO students (id, name, city, score) VALUES (5, 'Yusuf', 'Kandahar', 79);",
        },
      },
      {
        slug: "null-values",
        title: { en: "NULL Values", ps: "NULL ارزښتونه" },
        body: {
          en: `NULL means the value is missing or unknown — it is not zero and not an empty string. Test for it with IS NULL and IS NOT NULL, because comparisons like = NULL never return true. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Suppose a new student has not taken the exam yet, so score is NULL. Aggregate functions like AVG ignore NULLs, which is usually what you want for missing scores.`,
          ps: `NULL یعنې ارزښت ورک یا نامعلوم دی — دا صفر نه دی او خالي سټرېنګ هم نه دی. دا په IS NULL او IS NOT NULL وازمویئ، ځکه پرتلې لکه = NULL هېڅکله سم نه راګرځوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

فرض کړئ نوي زده کوونکي لا ازموینه نه ده ورکړې، نو score یې NULL دی. راټولونکي فنکشنونه لکه AVG، NULL له پامه غورځوي، چې معمولاً د ورکو نمرو لپاره همدا غواړئ.`,
        },
        code: `INSERT INTO students (id, name, city, score)
VALUES (4, 'Laila', 'Balkh', NULL);

SELECT name, city
FROM students
WHERE score IS NULL;`,
        output: `name  | city
------+------
Laila | Balkh`,
        exercise: {
          en: "Why does WHERE score = NULL return no rows?",
          ps: "ولې WHERE score = NULL هېڅ کرښې نه راګرځوي؟",
        },
        answer: {
          en: "NULL is unknown, so equality with it is never true; use IS NULL.",
          ps: "NULL نامعلوم دی، نو ورسره برابري هېڅکله سمه نه ده؛ IS NULL وکاروئ.",
        },
      },
      {
        slug: "update",
        title: { en: "UPDATE", ps: "UPDATE" },
        body: {
          en: `UPDATE changes values in existing rows: name the table, SET the new values, and use WHERE to choose which rows change. You can set several columns at once, separated by commas. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

The WHERE clause is your safety net. Without it, every row is updated. Preview with a SELECT using the same WHERE before running an important UPDATE.`,
          ps: `UPDATE په شته کرښو کې ارزښتونه بدلوي: جدول نوموئ، نوي ارزښتونه SET کوئ او WHERE کاروئ چې وټاکئ کومې کرښې بدلېږي. تاسو څو کالمونه په یوه وخت کې ټاکلی شئ، په کاما جلا. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

WHERE ستاسو د خوندیتوب جال دی. بې له هغه، هره کرښه تازه کېږي. له مهم UPDATE چلولو مخکې په هماغه WHERE سره SELECT وګورئ.`,
        },
        code: `UPDATE students
SET score = 90
WHERE name = 'Ahmad';

SELECT name, score FROM students WHERE name = 'Ahmad';`,
        output: `name  | score
------+------
Ahmad | 90`,
        exercise: {
          en: "What would UPDATE students SET score = 0; do?",
          ps: "UPDATE students SET score = 0; به څه وکړي؟",
        },
        answer: {
          en: "Set every student's score to 0, because there is no WHERE.",
          ps: "د هر زده کوونکي نمره به 0 کړي، ځکه WHERE نشته.",
        },
      },
      {
        slug: "delete",
        title: { en: "DELETE", ps: "DELETE" },
        body: {
          en: `DELETE removes rows that match the WHERE condition. Like UPDATE, omitting WHERE affects the whole table — DELETE FROM students; empties it while keeping the table structure. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Deleting is hard to undo without a backup or transaction. Many real systems prefer a soft delete: an is_deleted flag that hides rows while keeping history.`,
          ps: `DELETE هغه کرښې لرې کوي چې له WHERE شرط سره برابرې وي. لکه UPDATE، WHERE پرېښودل پر ټول جدول اغېز کوي — DELETE FROM students; یې خالي کوي خو د جدول جوړښت ساتي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

ړنګول بې له بیک اپ یا ټرانزېکشن څخه بېرته راګرځول ګران دي. ډېر واقعي سیسټمونه نرم ړنګول غوره ګڼي: is_deleted نښه چې کرښې پټوي خو تاریخ ساتي.`,
        },
        code: `DELETE FROM students
WHERE id = 3;

SELECT name FROM students;`,
        output: `name
------
Ahmad
Sara`,
        exercise: {
          en: "How is DELETE different from DROP TABLE?",
          ps: "DELETE له DROP TABLE څخه څنګه توپیر لري؟",
        },
        answer: {
          en: "DELETE removes rows; DROP TABLE removes the table itself.",
          ps: "DELETE کرښې لرې کوي؛ DROP TABLE پخپله جدول لرې کوي.",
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
        slug: "top-limit",
        title: { en: "LIMIT and TOP", ps: "LIMIT او TOP" },
        body: {
          en: `LIMIT caps how many rows come back, which is essential for previews and pagination. Combined with ORDER BY it answers questions like the top two students. MySQL and PostgreSQL use LIMIT; SQL Server uses TOP instead. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

OFFSET skips rows before limiting, so page two of ten-per-page results is LIMIT 10 OFFSET 10. Always pair LIMIT with ORDER BY, otherwise which rows you get is arbitrary.`,
          ps: `LIMIT محدودوي چې څو کرښې بېرته راځي، چې د مخکتنې او پاڼو وېشلو لپاره اړین دی. له ORDER BY سره یوځای داسې پوښتنو ته ځواب ورکوي لکه دوه غوره زده کوونکي. MySQL او PostgreSQL، LIMIT کاروي؛ SQL Server پر ځای یې TOP کاروي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

OFFSET له محدودولو مخکې کرښې پرېږدي، نو د لسو په پاڼه پایلو دوهمه پاڼه LIMIT 10 OFFSET 10 ده. تل LIMIT له ORDER BY سره جوړه کړئ، که نه کومې کرښې چې اخلئ، تصادفي دي.`,
        },
        code: `SELECT name, score
FROM students
ORDER BY score DESC
LIMIT 2;`,
        output: `name  | score
------+------
Sara  | 92
Ahmad | 85`,
        exercise: {
          en: "How do you get only the single top student?",
          ps: "یوازې یو غوره زده کوونکی څنګه اخلئ؟",
        },
        answer: {
          en: "ORDER BY score DESC LIMIT 1.",
          ps: "ORDER BY score DESC LIMIT 1.",
        },
      },
      {
        slug: "min-max",
        title: { en: "MIN and MAX", ps: "MIN او MAX" },
        body: {
          en: `MIN returns the smallest value in a column and MAX the largest. They work on numbers, text, and dates, and they ignore NULL values. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

MIN and MAX summarize the whole table into one row. To also see who owns that value, filter with a subquery, for example WHERE score = (SELECT MAX(score) FROM students).`,
          ps: `MIN په کالم کې تر ټولو کوچنی ارزښت راګرځوي او MAX تر ټولو لوی. دا پر شمېرو، متن او نېټو کار کوي او NULL ارزښتونه له پامه غورځوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

MIN او MAX ټول جدول په یوه کرښه کې لنډوي. د دې لیدلو لپاره چې هغه ارزښت د چا دی، په فرعي کوېري فلټر کړئ، د بېلګې په توګه WHERE score = (SELECT MAX(score) FROM students).`,
        },
        code: `SELECT MIN(score) AS lowest, MAX(score) AS highest
FROM students;`,
        output: `lowest | highest
-------+--------
74     | 92`,
        exercise: {
          en: "What does SELECT MAX(score) FROM students; return?",
          ps: "SELECT MAX(score) FROM students; څه راګرځوي؟",
        },
        answer: {
          en: "92, Sara's score.",
          ps: "92، د Sara نمره.",
        },
      },
      {
        slug: "count-avg-sum",
        title: { en: "COUNT, AVG, and SUM", ps: "COUNT، AVG او SUM" },
        body: {
          en: `COUNT counts rows or non-NULL values, SUM adds numbers up, and AVG computes the average. Together they turn raw rows into summaries for dashboards and reports. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

COUNT(*) counts every row including those with NULLs, while COUNT(score) skips rows whose score is NULL. That difference matters when some students have not been graded yet.`,
          ps: `COUNT کرښې یا غیر NULL ارزښتونه شمېري، SUM شمېرې جمع کوي او AVG اوسط حسابوي. یوځای خامې کرښې د ډشبورډونو او راپورونو لپاره په لنډیزونو بدلوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

COUNT(*) هره کرښه شمېري چې NULL لرونکي هم پکې شامل دي، خو COUNT(score) هغه کرښې پرېږدي چې score یې NULL وي. دا توپیر مهم دی کله چې ځینې زده کوونکي لا نه وي نمره شوي.`,
        },
        code: `SELECT COUNT(*) AS total_students,
       SUM(score) AS total_score,
       AVG(score) AS average_score
FROM students;`,
        output: `total_students | total_score | average_score
---------------+-------------+--------------
3              | 251         | 83.6667`,
        exercise: {
          en: "What is SUM(score) for our three students?",
          ps: "زموږ د درېیو زده کوونکو لپاره SUM(score) څو دی؟",
        },
        answer: {
          en: "251, because 85 + 92 + 74 = 251.",
          ps: "251، ځکه 85 + 92 + 74 = 251 کېږي.",
        },
      },
      {
        slug: "like",
        title: { en: "The LIKE Operator", ps: "LIKE عمل کوونکی" },
        body: {
          en: `LIKE matches text patterns. The % wildcard matches any number of characters, and _ matches exactly one character. Patterns like 'A%' find names starting with A, while '%a%' finds names containing the letter a. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

LIKE is often case-insensitive depending on database settings. For searching large text, full-text indexes are faster than leading-wildcard patterns like '%a%'.`,
          ps: `LIKE د متن بېلګې مومي. % وائلډکارډ هر شمېر توري مومي او _ بالکل یو توری مومي. بېلګې لکه 'A%' هغه نومونه مومي چې په A پیلېږي، خو '%a%' هغه نومونه مومي چې a توری لري. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

LIKE اکثره د ډېټابېس تنظیماتو پر بنسټ لویو وړو تورو ته حساس نه وي. د لوی متن لټولو لپاره، بشپړ متن انډېکسونه تر مخکښ وائلډکارډ بېلګو لکه '%a%' چټک دي.`,
        },
        code: `SELECT name, city
FROM students
WHERE name LIKE 'A%';`,
        output: `name  | city
------+------
Ahmad | Kabul`,
        exercise: {
          en: "Which students match name LIKE '%a%'? (Case-insensitive.)",
          ps: "کوم زده کوونکي له name LIKE '%a%' سره برابرېږي؟ (لویو وړو تورو ته بې حسه.)",
        },
        answer: {
          en: "All three: Ahmad, Sara, and Omar each contain the letter a.",
          ps: "درې واړه: Ahmad، Sara او Omar هر یو a توری لري.",
        },
      },
      {
        slug: "in-operator",
        title: { en: "The IN Operator", ps: "IN عمل کوونکی" },
        body: {
          en: `IN tests whether a value matches any item in a list, replacing a chain of OR conditions with one readable expression. The list can be literal values or the result of a subquery. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

NOT IN gives the opposite: values matching none of the list. Beware NULLs inside a NOT IN subquery, which can unexpectedly return no rows.`,
          ps: `IN ازمويي چې ارزښت په لېسټ کې له کوم توکي سره برابرېږي که نه، د OR شرطونو لړۍ په یوه لوستل کېدونکي عبارت بدلوي. لېسټ ثابت ارزښتونه یا د فرعي کوېري پایله کېدلی شي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

NOT IN برعکس ورکوي: هغه ارزښتونه چې له هېڅ لېسټ سره برابر نه شي. په NOT IN فرعي کوېري کې له NULL څخه پام کوئ، چې په ناڅاپي ډول هېڅ کرښې راګرځولی نه شي.`,
        },
        code: `SELECT name, city
FROM students
WHERE city IN ('Kabul', 'Balkh');`,
        output: `name  | city
------+------
Ahmad | Kabul
Omar  | Kabul`,
        exercise: {
          en: "Rewrite city = 'Herat' OR city = 'Balkh' using IN.",
          ps: "city = 'Herat' OR city = 'Balkh' په IN سره بیا ولیکئ.",
        },
        answer: {
          en: "city IN ('Herat', 'Balkh')",
          ps: "city IN ('Herat', 'Balkh')",
        },
      },
      {
        slug: "between",
        title: { en: "BETWEEN", ps: "BETWEEN" },
        body: {
          en: `BETWEEN selects values inside a range, including both endpoints. It works for numbers, dates, and text, and reads more clearly than writing >= and <= separately. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

For dates, remember the end value includes only its start moment, so BETWEEN '2026-01-01' AND '2026-01-31' can miss times later on the last day; many developers prefer >= start AND < next day.`,
          ps: `BETWEEN هغه ارزښتونه ټاکي چې په حد کې وي، دواړه پایونه پکې شامل دي. دا د شمېرو، نېټو او متن لپاره کار کوي او تر >= او <= جلا لیکلو روښانه لوستل کېږي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

د نېټو لپاره، په یاد ولرئ چې پای ارزښت یوازې خپله پیل شېبه شاملوي، نو BETWEEN '2026-01-01' AND '2026-01-31' د وروستۍ ورځې وروستي وختونه له لاسه ورکولی شي؛ ډېر پراختیا ورکوونکي >= پیل او < بله ورځ غوره ګڼي.`,
        },
        code: `SELECT name, score
FROM students
WHERE score BETWEEN 80 AND 90;`,
        output: `name  | score
------+------
Ahmad | 85`,
        exercise: {
          en: "Does BETWEEN 74 AND 85 include Omar (74) and Ahmad (85)?",
          ps: "ایا BETWEEN 74 AND 85، Omar (74) او Ahmad (85) شاملوي؟",
        },
        answer: {
          en: "Yes, both endpoints are included.",
          ps: "هو، دواړه پایونه شامل دي.",
        },
      },
      {
        slug: "aliases",
        title: { en: "Aliases with AS", ps: "په AS سره مستعار نومونه" },
        body: {
          en: `AS renames a column or table in the result, giving calculated values friendly headings like average_score. Table aliases shorten long names, which is especially helpful in joins: FROM students AS s lets you write s.name. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Aliases exist only for that query's output; they do not rename anything in the database. Quote aliases containing spaces according to your database's rules.`,
          ps: `AS په پایله کې کالم یا جدول بیا نوموي، حساب شویو ارزښتونو ته دوستانه سرلیکونه ورکوي لکه average_score. د جدول مستعار نومونه اوږده نومونه لنډوي، چې په ځانګړي ډول په جواینونو کې ګټور دي: FROM students AS s درته اجازه درکوي s.name ولیکئ. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

مستعار نومونه یوازې د هغې کوېري آوټپټ لپاره شته؛ په ډېټابېس کې څه نه بیا نوموي. هغه مستعار نومونه چې تشې لري، د خپل ډېټابېس قواعدو سره سم په کوټونو کې ونیسئ.`,
        },
        code: `SELECT s.name AS student_name, s.score AS exam_score
FROM students AS s
ORDER BY exam_score DESC;`,
        output: `student_name | exam_score
-------------+-----------
Sara         | 92
Ahmad        | 85
Omar         | 74`,
        exercise: {
          en: "Does AS rename the column permanently?",
          ps: "ایا AS کالم په دایمي ډول بیا نوموي؟",
        },
        answer: {
          en: "No, only in that query's result.",
          ps: "نه، یوازې د هغې کوېري په پایله کې.",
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
        slug: "inner-join",
        title: { en: "INNER JOIN", ps: "INNER JOIN" },
        body: {
          en: `INNER JOIN returns rows that match in both tables. Suppose students has a course_id column and courses holds id and title: Ahmad and Omar take Java (course 1), Sara takes Python (course 2). Joining on course_id = courses.id pairs each student with their course title. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Rows without a match on either side disappear from an INNER JOIN. When you need to keep them, that is the job of LEFT JOIN, covered next.`,
          ps: `INNER JOIN هغه کرښې راګرځوي چې په دواړو جدولونو کې برابرې وي. فرض کړئ students د course_id کالم لري او courses، id او title لري: Ahmad او Omar Java اخلي (کورس 1)، Sara Python اخلي (کورس 2). په course_id = courses.id جواین کول هر زده کوونکی له خپل کورس سرلیک سره جوړه کوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

هغه کرښې چې په هر اړخ کې برابرونه نه لري، له INNER JOIN څخه ورکېږي. کله چې ساتل یې غواړئ، دا د LEFT JOIN کار دی چې بل درس کې راځي.`,
        },
        code: `SELECT students.name, courses.title
FROM students
INNER JOIN courses
    ON students.course_id = courses.id
ORDER BY students.name;`,
        output: `name  | title
------+-------
Ahmad | Java
Omar  | Java
Sara  | Python`,
        exercise: {
          en: "A course with no students: does it appear in an INNER JOIN result?",
          ps: "هغه کورس چې زده کوونکي نه لري: ایا د INNER JOIN په پایله کې راځي؟",
        },
        answer: {
          en: "No, only matching rows from both sides appear.",
          ps: "نه، یوازې له دواړو اړخونو برابرې کرښې راځي.",
        },
      },
      {
        slug: "left-right-joins",
        title: { en: "LEFT JOIN and RIGHT JOIN", ps: "LEFT JOIN او RIGHT JOIN" },
        body: {
          en: `LEFT JOIN keeps every row from the left table and fills missing right-side values with NULL. If courses also contains C++ (id 3) with no students yet, listing courses with a LEFT JOIN to students still shows C++ once with a NULL student name. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

RIGHT JOIN is the mirror image, keeping every row of the right table. Most developers rewrite right joins as left joins by swapping table order, for consistency.`,
          ps: `LEFT JOIN د کیڼ جدول هره کرښه ساتي او ورک ښي اړخ ارزښتونه په NULL ډکوي. که courses، C++ (id 3) هم ولري چې لا زده کوونکي نه لري، کورسونه په LEFT JOIN له students سره لیکل بیا هم C++ یو ځل له NULL زده کوونکي نوم سره ښيي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

RIGHT JOIN هنداره بڼه ده، د ښي جدول هره کرښه ساتي. ډېر پراختیا ورکوونکي ښي جواینونه د جدولونو ترتیب بدلولو سره په کیڼ جواینونو بدلوي، د ثبات لپاره.`,
        },
        code: `SELECT courses.title, students.name
FROM courses
LEFT JOIN students
    ON students.course_id = courses.id
ORDER BY courses.title, students.name;`,
        output: `title  | name
-------+------
C++    | NULL
Java   | Ahmad
Java   | Omar
Python | Sara`,
        exercise: {
          en: "In the example, why does C++ appear with NULL?",
          ps: "په بېلګه کې ولې C++ له NULL سره راځي؟",
        },
        answer: {
          en: "LEFT JOIN keeps all courses; C++ has no matching student.",
          ps: "LEFT JOIN ټول کورسونه ساتي؛ C++ برابر زده کوونکی نه لري.",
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
      {
        slug: "having",
        title: { en: "HAVING", ps: "HAVING" },
        body: {
          en: `HAVING filters groups after GROUP BY, while WHERE filters individual rows before grouping. Use HAVING with aggregates, for example cities whose average score is at least 80. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

You cannot use aggregate functions in WHERE, because at that stage groups do not exist yet. That single rule explains most WHERE versus HAVING confusion.`,
          ps: `HAVING له GROUP BY وروسته ګروپونه فلټر کوي، خو WHERE له ګروپ کولو مخکې انفرادي کرښې فلټر کوي. HAVING له راټولونکو سره وکاروئ، د بېلګې په توګه هغه ښارونه چې اوسط نمره یې لږ تر لږه 80 وي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

تاسو په WHERE کې راټولونکي فنکشنونه کارولی نه شئ، ځکه په هغه پړاو کې ګروپونه لا نشته. همدا یوه قاعده د WHERE او HAVING ډېر ګډوډي تشریح کوي.`,
        },
        code: `SELECT city, AVG(score) AS average_score
FROM students
GROUP BY city
HAVING AVG(score) >= 80;`,
        output: `city  | average_score
------+--------------
Herat | 92`,
        exercise: {
          en: "Why was Kabul excluded?",
          ps: "ولې Kabul ونه ښودل شو؟",
        },
        answer: {
          en: "Its average is (85 + 74) / 2 = 79.5, below 80.",
          ps: "اوسط یې (85 + 74) / 2 = 79.5 دی، له 80 کم.",
        },
      },
      {
        slug: "exists",
        title: { en: "EXISTS and Subqueries", ps: "EXISTS او فرعي کوېرۍ" },
        body: {
          en: `A subquery is a query inside another query. EXISTS tests whether a subquery returns any row, which is perfect for questions like courses that have at least one student. The inner query can reference the outer row, called a correlated subquery. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

EXISTS stops as soon as it finds one matching row, so it can be faster than counting all matches when you only need to know whether any exist.`,
          ps: `فرعي کوېري د بلې کوېري دننه کوېري ده. EXISTS ازمويي چې فرعي کوېري کومه کرښه راګرځوي که نه، چې د داسې پوښتنو لپاره مناسب دی لکه هغه کورسونه چې لږ تر لږه یو زده کوونکی لري. دننه کوېري بهرنۍ کرښې ته اشاره کولی شي، چې اړوند فرعي کوېري ورته وايي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

EXISTS سمدستي درېږي کله چې یوه برابره کرښه ومومي، نو تر ټولو برابرونو شمېرلو چټک کېدلی شي کله چې یوازې پوهېدل غواړئ چې شته که نه.`,
        },
        code: `SELECT courses.title
FROM courses
WHERE EXISTS (
    SELECT 1
    FROM students
    WHERE students.course_id = courses.id
);`,
        output: `title
-------
Java
Python`,
        exercise: {
          en: "Why is C++ missing from the result?",
          ps: "ولې C++ له پایلې څخه ورک دی؟",
        },
        answer: {
          en: "No student references it, so EXISTS is false for that course.",
          ps: "هېڅ زده کوونکی ورته اشاره نه کوي، نو د هغه کورس لپاره EXISTS ناسم دی.",
        },
      },
      {
        slug: "case-expression",
        title: { en: "CASE Expressions", ps: "CASE عبارتونه" },
        body: {
          en: `CASE adds if-then logic inside a query, turning values into labels: scores of 90 or more become Excellent, 80 or more Good, and so on. It works in SELECT, WHERE, and ORDER BY. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

CASE evaluates conditions in order and stops at the first match, so write ranges from highest to lowest. The ELSE branch covers everything unmatched.`,
          ps: `CASE په کوېري کې if-then منطق ورزیاتوي، ارزښتونه په نښو بدلوي: 90 یا لوړې نمرې Excellent کېږي، 80 یا لوړې Good او داسې نور. دا په SELECT، WHERE او ORDER BY کې کار کوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

CASE شرطونه په ترتیب ارزوي او په لومړي برابر درېږي، نو حدود له لوړ څخه ټیټ ته ولیکئ. ELSE څانګه هر هغه څه نیسي چې برابر نه شي.`,
        },
        code: `SELECT name, score,
    CASE
        WHEN score >= 90 THEN 'Excellent'
        WHEN score >= 80 THEN 'Good'
        ELSE 'Keep practicing'
    END AS result
FROM students
ORDER BY score DESC;`,
        output: `name  | score | result
------+-------+---------------
Sara  | 92    | Excellent
Ahmad | 85    | Good
Omar  | 74    | Keep practicing`,
        exercise: {
          en: "What label does a score of exactly 80 get?",
          ps: "بالکل 80 نمره کومه نښه اخلي؟",
        },
        answer: {
          en: "Good, because score >= 80 matches.",
          ps: "Good، ځکه score >= 80 برابرېږي.",
        },
      },
      {
        slug: "create-table",
        title: { en: "CREATE TABLE", ps: "CREATE TABLE" },
        body: {
          en: `CREATE TABLE defines a new table: its name, columns, and each column's data type. Choose types that fit the data — INT for whole numbers, VARCHAR(n) for text up to n characters, DATE for dates, DECIMAL for exact money values. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Design tables before inserting data. Changing structure later is possible with ALTER TABLE, but a thoughtful first design saves migration pain.`,
          ps: `CREATE TABLE نوی جدول تعریفوي: نوم یې، کالمونه او د هر کالم ډول. هغه ډولونه وټاکئ چې معلوماتو ته مناسب وي — INT د بشپړو شمېرو لپاره، VARCHAR(n) تر n تورو متن لپاره، DATE د نېټو لپاره، DECIMAL د کره پیسو ارزښتونو لپاره. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

له معلوماتو دننه کولو مخکې جدولونه ډیزاین کړئ. وروسته جوړښت بدلول په ALTER TABLE ممکن دي، خو فکر شوی لومړی ډیزاین د لېږد درد ژغوري.`,
        },
        code: `CREATE TABLE courses (
    id INT PRIMARY KEY,
    title VARCHAR(50) NOT NULL,
    lessons INT DEFAULT 0
);`,
        output: `Table courses created with columns: id, title, lessons`,
        exercise: {
          en: "Which type stores text up to 50 characters?",
          ps: "کوم ډول تر 50 تورو متن ساتي؟",
        },
        answer: {
          en: "VARCHAR(50).",
          ps: "VARCHAR(50).",
        },
      },
      {
        slug: "constraints",
        title: { en: "Constraints", ps: "بندیزونه" },
        body: {
          en: `Constraints are rules the database enforces on data: PRIMARY KEY uniquely identifies each row, NOT NULL forbids missing values, UNIQUE prevents duplicates, CHECK validates ranges, DEFAULT supplies a fallback, and FOREIGN KEY links to another table's key. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Constraints protect data quality no matter which application writes to the database. A CHECK that score stays between 0 and 100 rejects impossible grades at the door.`,
          ps: `بندیزونه هغه قواعد دي چې ډېټابېس یې پر معلوماتو پلي کوي: PRIMARY KEY هره کرښه په ځانګړي ډول پېژني، NOT NULL ورک ارزښتونه منع کوي، UNIQUE تکرار مخنیوی کوي، CHECK حدود ګوري، DEFAULT بدیل ورکوي او FOREIGN KEY د بل جدول کیلي ته نښلوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

بندیزونه د معلوماتو کیفیت ساتي، هر اپ چې ډېټابېس ته لیکي. هغه CHECK چې نمره له 0 څخه تر 100 پورې ساتي، ناشونې درجې په دروازه کې ردوي.`,
        },
        code: `CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    city VARCHAR(50),
    score INT CHECK (score BETWEEN 0 AND 100),
    course_id INT,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);`,
        output: `Table students created with primary key, NOT NULL, CHECK, and foreign key rules`,
        exercise: {
          en: "What does a FOREIGN KEY guarantee?",
          ps: "FOREIGN KEY څه ډاډ ورکوي؟",
        },
        answer: {
          en: "course_id must match an existing courses.id (or be NULL).",
          ps: "course_id باید له شته courses.id سره برابر وي (یا NULL وي).",
        },
      },
      {
        slug: "alter-table",
        title: { en: "ALTER TABLE", ps: "ALTER TABLE" },
        body: {
          en: `ALTER TABLE changes an existing table's structure: ADD COLUMN introduces a new column, DROP COLUMN removes one, and modifying a column changes its type or rules. Existing rows receive the default or NULL for a new column. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Structural changes deserve backups and testing on a copy first, especially dropping columns, which permanently deletes that data.`,
          ps: `ALTER TABLE د شته جدول جوړښت بدلوي: ADD COLUMN نوی کالم ورپېژني، DROP COLUMN یو لرې کوي او کالم بدلول یې ډول یا قواعد بدلوي. شته کرښې د نوي کالم لپاره عادي ارزښت یا NULL ترلاسه کوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

جوړښتي بدلونونه بیک اپ او لومړی په کاپي ازموینه غواړي، په ځانګړي ډول کالمونه غورځول، چې هغه معلومات په دایمي ډول ړنګوي.`,
        },
        code: `ALTER TABLE students
ADD COLUMN email VARCHAR(100);

SELECT name, email FROM students WHERE id = 1;`,
        output: `name  | email
------+-------
Ahmad | NULL`,
        exercise: {
          en: "What value do existing rows get for a newly added column?",
          ps: "شته کرښې د نوي ورزیات شوي کالم لپاره کوم ارزښت اخلي؟",
        },
        answer: {
          en: "NULL, unless a DEFAULT is specified.",
          ps: "NULL، تر څو چې DEFAULT نه وي ټاکل شوی.",
        },
      },
      {
        slug: "drop-table",
        title: { en: "DROP TABLE and TRUNCATE", ps: "DROP TABLE او TRUNCATE" },
        body: {
          en: `DROP TABLE deletes a table completely, structure and data together. TRUNCATE empties all rows quickly but keeps the structure. Both are destructive and usually cannot be undone without a backup. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

IF EXISTS prevents an error when the table is already gone. Double-check the table name before running either command, especially on a production database.`,
          ps: `DROP TABLE جدول په بشپړ ډول ړنګوي، جوړښت او معلومات یوځای. TRUNCATE ټولې کرښې په چټک ډول خالي کوي خو جوړښت ساتي. دواړه ویجاړونکي دي او معمولاً بې له بیک اپ څخه بېرته راګرځېدلی نه شي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

IF EXISTS هغه وخت له تېروتنې مخنیوی کوي چې جدول لا ورک وي. له دواړو امرونو چلولو مخکې د جدول نوم بیا وګورئ، په ځانګړي ډول په واقعي ډېټابېس کې.`,
        },
        code: `-- Remove a temporary table completely
DROP TABLE IF EXISTS temp_import;

-- Or empty a table but keep its structure
TRUNCATE TABLE temp_import;`,
        output: `temp_import removed (DROP), or emptied but kept (TRUNCATE)`,
        exercise: {
          en: "Which command keeps the table structure?",
          ps: "کوم امر د جدول جوړښت ساتي؟",
        },
        answer: {
          en: "TRUNCATE TABLE.",
          ps: "TRUNCATE TABLE.",
        },
      },
      {
        slug: "indexes",
        title: { en: "Indexes", ps: "انډېکسونه" },
        body: {
          en: `An index is a lookup structure, like a book's index, that lets the database find rows by a column's values without scanning the whole table. Indexes speed up WHERE, JOIN, and ORDER BY on large tables. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Indexes cost storage and slow down inserts and updates slightly, because they must be maintained. Index columns you filter or join on often, not every column.`,
          ps: `انډېکس د لټولو جوړښت دی، لکه د کتاب فهرست، چې ډېټابېس ته اجازه ورکوي کرښې د کالم په ارزښتونو ومومي بې له دې چې ټول جدول وګوري. انډېکسونه په لویو جدولونو کې WHERE، JOIN او ORDER BY چټکوي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

انډېکسونه ساتنه لګښت لري او دننه کول او تازه کول لږ ورو کوي، ځکه باید وساتل شي. هغه کالمونه انډېکس کړئ چې اکثره پرې فلټر یا جواین کوئ، نه هر کالم.`,
        },
        code: `CREATE INDEX idx_students_city
ON students (city);

SELECT name FROM students WHERE city = 'Kabul';`,
        output: `name
------
Ahmad
Omar`,
        exercise: {
          en: "Why not index every column?",
          ps: "ولې هر کالم انډېکس نه کړئ؟",
        },
        answer: {
          en: "Each index uses storage and slows writes; index only useful columns.",
          ps: "هر انډېکس ساتنه کاروي او لیکل ورو کوي؛ یوازې ګټور کالمونه انډېکس کړئ.",
        },
      },
      {
        slug: "views",
        title: { en: "Views", ps: "ویوګانې" },
        body: {
          en: `A view is a saved query that behaves like a virtual table. It packages a useful SELECT — perhaps a join with friendly column names — so reports and applications can query it simply and consistently. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Views do not store data themselves (in most databases); they run the underlying query each time. They are also useful for showing only some columns to certain users.`,
          ps: `ویو ساتل شوې کوېري ده چې د مجازی جدول په څېر چلند کوي. دا ګټوره SELECT بسته کوي — ښايي جواین له دوستانه کالم نومونو سره — نو راپورونه او اپونه یې په ساده او ثابت ډول پوښتلی شي. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

ویوګانې پخپله معلومات نه ساتي (په ډېرو ډېټابېسونو کې)؛ هر ځل لاندې کوېري چلوي. دا د ځینو کارن لپاره یوازې ځینې کالمونه ښودلو لپاره هم ګټورې دي.`,
        },
        code: `CREATE VIEW student_courses AS
SELECT students.name, students.city, courses.title AS course
FROM students
INNER JOIN courses ON students.course_id = courses.id;

SELECT name, course FROM student_courses ORDER BY name;`,
        output: `name  | course
------+-------
Ahmad | Java
Omar  | Java
Sara  | Python`,
        exercise: {
          en: "Does a view store its own copy of the data?",
          ps: "ایا ویو د معلوماتو خپله کاپي ساتي؟",
        },
        answer: {
          en: "No, it runs its saved query over the underlying tables.",
          ps: "نه، دا خپله ساتل شوې کوېري پر لاندې جدولونو چلوي.",
        },
      },
      {
        slug: "project",
        title: { en: "Mini Project: Academy Report", ps: "کوچنۍ پروژه: د اکاډمۍ راپور" },
        body: {
          en: `This project combines joins, grouping, aggregates, and ordering into one academy report: for each course, how many students enrolled and what their average score is. It uses the same students and courses tables as the earlier lessons. Our students table holds Ahmad (Kabul, 85), Sara (Herat, 92), and Omar (Kabul, 74).

Extend the report with HAVING to show only courses averaging at least 80, or a CASE column labeling each course's performance. Real reporting is mostly these building blocks combined.`,
          ps: `دا پروژه جواینونه، ګروپ کول، راټولونکي او ترتیب په یوه د اکاډمۍ راپور کې یوځای کوي: د هر کورس لپاره، څو زده کوونکي نوم لیکنه کړې او اوسط نمره یې څو ده. دا هماغه students او courses جدولونه کاروي لکه پخواني درسونه. زموږ students جدول Ahmad (Kabul, 85)، Sara (Herat, 92) او Omar (Kabul, 74) لري.

راپور په HAVING پراخه کړئ تر څو یوازې هغه کورسونه وښيي چې اوسط یې لږ تر لږه 80 وي، یا CASE کالم چې د هر کورس کارکردګي نښه کوي. واقعي راپور ورکول اکثره همدا جوړونکي بلاکونه یوځای دي.`,
        },
        code: `SELECT courses.title AS course,
       COUNT(students.id) AS students_count,
       AVG(students.score) AS average_score
FROM courses
LEFT JOIN students ON students.course_id = courses.id
GROUP BY courses.title
ORDER BY average_score DESC;`,
        output: `course | students_count | average_score
-------+----------------+--------------
Python | 1              | 92
Java   | 2              | 79.5
C++    | 0              | NULL`,
        exercise: {
          en: "Why does C++ show 0 students instead of disappearing?",
          ps: "ولې C++ 0 زده کوونکي ښيي د دې پر ځای چې ورک شي؟",
        },
        answer: {
          en: "LEFT JOIN keeps every course, and COUNT(students.id) ignores the NULL match.",
          ps: "LEFT JOIN هر کورس ساتي او COUNT(students.id) NULL برابرونه له پامه غورځوي.",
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
        slug: "jsx",
        title: { en: "JSX Basics", ps: "د JSX بنسټونه" },
        body: {
          en: `JSX lets you write markup-like syntax inside JavaScript. It compiles to function calls that describe the UI. Curly braces embed JavaScript expressions, so {name} inserts a variable and {2 + 3} inserts 5.

JSX differs from HTML in details: className instead of class, camelCase attributes like onClick, self-closing tags must end with />, and a component returns one root element or a fragment.`,
          ps: `JSX درته اجازه درکوي چې په JavaScript کې د مارک اپ په څېر بڼه ولیکئ. دا په فنکشن رابللو بدلېږي چې UI تشریح کوي. غټ قوسونه د JavaScript عبارتونه دننه کوي، نو {name} متغیر دننه کوي او {2 + 3} 5 دننه کوي.

JSX له HTML څخه په تفصیلونو کې توپیر لري: د class پر ځای className، د onClick په څېر کیمل کیس ځانګړتیاوې، ځان تړونکي ټګونه باید په /> پای ته ورسېږي او کمپوننټ یو اصلي عنصر یا فراګمنټ راګرځوي.`,
        },
        code: `export default function Welcome() {
  const name = "Ahmad";
  const lessons = 12;
  return (
    <div className="card">
      <h2>Hello, {name}</h2>
      <p>Lessons finished: {lessons}</p>
      <p>Next lesson: {lessons + 1}</p>
    </div>
  );
}`,
        output: `A card shows:
Hello, Ahmad
Lessons finished: 12
Next lesson: 13`,
        exercise: {
          en: "How do you insert a JavaScript value into JSX?",
          ps: "په JSX کې د JavaScript ارزښت څنګه دننه کوئ؟",
        },
        answer: {
          en: "Wrap it in curly braces: {value}.",
          ps: "په غټو قوسونو کې یې ونیسئ: {value}.",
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
        slug: "children-prop",
        title: { en: "The children Prop", ps: "children پراپ" },
        body: {
          en: `Whatever you place between a component's opening and closing tags arrives as the special children prop. This makes wrapper components like Card, Layout, and Modal reusable around any content.

Composition with children is preferred over passing many content props. The parent decides the frame; the caller decides what goes inside.`,
          ps: `هر څه چې د کمپوننټ د پرانستلو او تړلو ټګونو ترمنځ ږدئ، د ځانګړي children پراپ په توګه راځي. دا پوښ کمپوننټونه لکه Card، Layout او Modal د هرې منځپانګې شاوخوا بیا کارېدونکي کوي.

له children سره ترکیب تر ډېرو منځپانګې پراپونو غوره دی. پلار چوکاټ ټاکي؛ رابلونکی ټاکي چې دننه څه ځي.`,
        },
        code: `function Card({ title, children }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Card title="Java Course">
      <p>Learn Java step by step.</p>
      <button>Start</button>
    </Card>
  );
}`,
        output: `A card titled Java Course containing a paragraph and a Start button.`,
        exercise: {
          en: "In the example, what is children inside Card?",
          ps: "په بېلګه کې د Card دننه children څه دی؟",
        },
        answer: {
          en: "The paragraph and button placed between the Card tags.",
          ps: "هغه پراګراف او تڼۍ چې د Card ټګونو ترمنځ ایښودل شوي.",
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
        slug: "conditional-rendering",
        title: { en: "Conditional Rendering", ps: "شرطي ښودنه" },
        body: {
          en: `React renders different UI based on conditions using ordinary JavaScript: if statements before the return, the ternary operator condition ? a : b inside JSX, and && for showing something only when a condition is true.

Careful with && and numbers: {count && <p>...</p>} renders 0 when count is 0. Convert to a boolean with count > 0 to avoid stray zeros on screen.`,
          ps: `React د عادي JavaScript په واسطه د شرطونو پر بنسټ بېلابېل UI ښيي: له return مخکې if جملې، په JSX کې ternary عمل کوونکی condition ? a : b او && د دې لپاره چې څه یوازې هغه وخت وښيي چې شرط سم وي.

له && او شمېرو سره پام کوئ: {count && <p>...</p>} کله چې count 0 وي، 0 ښيي. په count > 0 یې bool ته واړوئ تر څو په سکرین کې له اضافي صفرونو مخنیوی وشي.`,
        },
        code: `export default function Status({ isLoggedIn, lessons }) {
  return (
    <div>
      {isLoggedIn ? <p>Welcome back!</p> : <p>Please log in</p>}
      {lessons > 0 && <p>You finished {lessons} lessons</p>}
    </div>
  );
}`,
        output: `With isLoggedIn true and lessons 12:
Welcome back!
You finished 12 lessons`,
        exercise: {
          en: "Which operator shows an element only when a condition is true?",
          ps: "کوم عمل کوونکی عنصر یوازې هغه وخت ښيي چې شرط سم وي؟",
        },
        answer: {
          en: "&&, as in {condition && <p>...</p>}.",
          ps: "&&، لکه په {condition && <p>...</p>} کې.",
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
      {
        slug: "keys",
        title: { en: "Keys in Lists", ps: "په لېسټونو کې کیلي ګانې" },
        body: {
          en: `When rendering lists with map, each item needs a stable key prop so React can track which item is which across updates. Use a unique id from your data, not the array index, whenever items can be added, removed, or reordered.

Keys are not passed to the component as a prop; they are only for React's bookkeeping. Duplicate keys cause warnings and subtle UI bugs.`,
          ps: `کله چې لېسټونه په map ښيئ، هر توکی ثابت key پراپ ته اړتیا لري تر څو React تعقیب کړي چې کوم توکی کوم دی په تازه کولو کې. له خپلو معلوماتو څخه ځانګړی id وکاروئ، نه د ارې انډېکس، هر وخت چې توکي ورزیاتېدلی، لرې کېدلی یا بیا ترتیبېدلی شي.

کیلي ګانې کمپوننټ ته د پراپ په توګه نه تېرېږي؛ دا یوازې د React حساب لپاره دي. تکراري کیلي ګانې خبرداري او پټ UI تېروتنې لامل کېږي.`,
        },
        code: `const students = [
  { id: 1, name: "Ahmad", score: 85 },
  { id: 2, name: "Sara", score: 92 },
  { id: 3, name: "Omar", score: 74 },
];

export default function StudentList() {
  return (
    <ul>
      {students.map((s) => (
        <li key={s.id}>{s.name}: {s.score}</li>
      ))}
    </ul>
  );
}`,
        output: `A bulleted list:
- Ahmad: 85
- Sara: 92
- Omar: 74`,
        exercise: {
          en: "Why is the array index a risky key?",
          ps: "ولې د ارې انډېکس خطرناکه کیلي ده؟",
        },
        answer: {
          en: "It changes when items are inserted or reordered, confusing React's tracking.",
          ps: "کله چې توکي دننه یا بیا ترتیب شي، بدلېږي او د React تعقیب ګډوډوي.",
        },
      },
      {
        slug: "forms",
        title: { en: "Forms in React", ps: "په React کې فارمونه" },
        body: {
          en: `A form's onSubmit handler receives the event; call event.preventDefault() to stop the browser reloading the page, then read values from state and do something with them, such as sending them to an API.

Buttons inside a form submit by default, so give non-submit buttons type=\\"button\\". Show validation messages near fields and disable the submit button while a request is in flight.`,
          ps: `د فارم onSubmit اداره کوونکی ایونټ ترلاسه کوي؛ event.preventDefault() راوبولئ تر څو براوزر پاڼه بیا بار نه کړي، بیا ارزښتونه له سټېټ څخه ولولئ او څه ورسره وکړئ، لکه API ته یې ولېږئ.

د فارم دننه تڼۍ په عادي ډول لېږي، نو غیر لېږونکو تڼیو ته type=\\"button\\" ورکړئ. د ګورلو پیغامونه فیلډونو ته نږدې وښيئ او د غوښتنې پر مهال لېږونکې تڼۍ بنده کړئ.`,
        },
        code: `import { useState } from "react";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Welcome, " + name + "!");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      <button type="submit">Join</button>
      {message && <p>{message}</p>}
    </form>
  );
}`,
        output: `Typing Sara and pressing Join shows: Welcome, Sara!
The page does not reload.`,
        exercise: {
          en: "Why call event.preventDefault() in onSubmit?",
          ps: "ولې په onSubmit کې event.preventDefault() رابولئ؟",
        },
        answer: {
          en: "To stop the browser's default full-page reload on form submission.",
          ps: "د فارم لېږلو پر مهال د براوزر عادي بشپړې پاڼې بیا بارولو مخنیوي لپاره.",
        },
      },
      {
        slug: "controlled-inputs",
        title: { en: "Controlled Inputs", ps: "کنټرول شوي انپټونه" },
        body: {
          en: `A controlled input's value comes from React state and updates through onChange, making React the single source of truth. You can validate, format, or transform text as the user types.

Every controlled input needs both value and onChange; value alone makes it read-only. For checkboxes use checked instead of value.`,
          ps: `د کنټرول شوي انپټ ارزښت د React له سټېټ څخه راځي او په onChange تازه کېږي، React د حقیقت یوازینۍ سرچینه کوي. تاسو متن د ټایپ کولو پر مهال ګورلی، بڼه ورکولی یا بدلولی شئ.

هر کنټرول شوی انپټ value او onChange دواړو ته اړتیا لري؛ یوازې value یې یوازې لوستلو کوي. د چیک بکسونو لپاره د value پر ځای checked وکاروئ.`,
        },
        code: `import { useState } from "react";

export default function NameField() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" />
      <p>Characters: {name.length}</p>
      <p>Preview: {name || "—"}</p>
    </div>
  );
}`,
        output: `Typing Ahmad shows:
Characters: 5
Preview: Ahmad`,
        exercise: {
          en: "What two props make an input controlled?",
          ps: "کوم دوه پراپونه انپټ کنټرول شوی کوي؟",
        },
        answer: {
          en: "value and onChange.",
          ps: "value او onChange.",
        },
      },
      {
        slug: "lifting-state-up",
        title: { en: "Lifting State Up", ps: "سټېټ پورته کول" },
        body: {
          en: `When two components need the same data, move the state to their closest common parent and pass values and callbacks down as props. This is lifting state up, and it keeps siblings in sync through one source of truth.

The child asks for changes by calling a prop function like onSelect; the parent owns the data and decides how it changes.`,
          ps: `کله چې دوه کمپوننټونه هماغه معلوماتو ته اړتیا ولري، سټېټ یې تر ټولو نږدې ګډ پلار ته یوسئ او ارزښتونه او کال بېکونه د پراپونو په توګه ښکته تېر کړئ. دې ته سټېټ پورته کول وايي او وروڼه د حقیقت په یوه سرچینه کې همغږي ساتي.

ماشوم د پراپ فنکشن لکه onSelect رابللو سره بدلون غواړي؛ پلار معلومات لري او ټاکي چې څنګه بدلېږي.`,
        },
        code: `import { useState } from "react";

function CourseButton({ title, onSelect }) {
  return <button onClick={() => onSelect(title)}>{title}</button>;
}

export default function App() {
  const [selected, setSelected] = useState("Java");
  return (
    <div>
      <CourseButton title="Java" onSelect={setSelected} />
      <CourseButton title="Python" onSelect={setSelected} />
      <p>Selected course: {selected}</p>
    </div>
  );
}`,
        output: `Clicking Python changes the text to:
Selected course: Python`,
        exercise: {
          en: "Where should shared state live?",
          ps: "ګډ سټېټ چېرته باید وي؟",
        },
        answer: {
          en: "In the closest common parent of the components that need it.",
          ps: "د هغو کمپوننټونو تر ټولو نږدې ګډ پلار کې چې اړتیا ورته لري.",
        },
      },
      {
        slug: "use-state",
        title: { en: "useState Hook", ps: "useState هوک" },
        body: {
          en: `useState adds state to a function component. It returns the current value and a setter function; calling the setter schedules a re-render with the new value. The argument is the initial value, used only on the first render.

When the next value depends on the previous one, pass an updater function like setCount(c => c + 1) so rapid updates never use stale data. Hooks must be called at the top level, never inside conditions or loops.`,
          ps: `useState فنکشن کمپوننټ ته سټېټ ورزیاتوي. دا اوسنی ارزښت او ټاکونکی فنکشن راګرځوي؛ ټاکونکی رابلل له نوي ارزښت سره بیا ښودنه ټاکي. ارګومېنټ لومړنی ارزښت دی، یوازې په لومړۍ ښودنه کې کارېږي.

کله چې بل ارزښت پر پخواني تکیه کوي، تازه کوونکی فنکشن ورکړئ لکه setCount(c => c + 1) تر څو چټک تازه کول هېڅکله زاړه معلومات ونه کاروي. هوکونه باید په پورته کچه راوبلل شي، هېڅکله د شرطونو یا لوپونو دننه نه.`,
        },
        code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Lessons finished: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Finish one more</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
        output: `Each click on Finish one more increases the number by 1.
Reset returns it to 0.`,
        exercise: {
          en: "Why use setCount(c => c + 1) instead of setCount(count + 1)?",
          ps: "ولې setCount(c => c + 1) وکاروئ د setCount(count + 1) پر ځای؟",
        },
        answer: {
          en: "The updater always receives the latest value, avoiding stale closures.",
          ps: "تازه کوونکی تل وروستی ارزښت ترلاسه کوي، له زړو معلوماتو مخنیوی کوي.",
        },
      },
      {
        slug: "use-effect",
        title: { en: "useEffect Hook", ps: "useEffect هوک" },
        body: {
          en: `useEffect runs side effects after rendering: fetching data, subscriptions, timers, or updating the document title. The dependency array controls when it re-runs — empty means once after mount, and listing values means whenever they change.

Return a cleanup function to undo the effect, such as clearing a timer or unsubscribing. Effects are for synchronizing with things outside React, not for transforming data you can compute during render.`,
          ps: `useEffect له ښودنې وروسته اړخیز اغېزې چلوي: معلومات راوړل، ګډونونه، ټایمرونه یا د سند سرلیک تازه کول. د تړاو ارې کنټرولوي چې کله بیا چلېږي — خالي یعنې یو ځل له نصب وروسته او ارزښتونه لیکل یعنې هر وخت چې بدل شي.

د پاکولو فنکشن راګرځوئ تر څو اغېز بېرته واخلئ، لکه ټایمر پاکول یا ګډون ختمول. اغېزې له React بهر شیانو سره همغږۍ لپاره دي، نه د هغو معلوماتو بدلولو لپاره چې د ښودنې پر مهال حسابولی شئ.`,
        },
        code: `import { useState, useEffect } from "react";

export default function TitleUpdater() {
  const [lessons, setLessons] = useState(0);

  useEffect(() => {
    document.title = "Lessons: " + lessons;
  }, [lessons]);

  return (
    <button onClick={() => setLessons((l) => l + 1)}>
      Finished {lessons} lessons
    </button>
  );
}`,
        output: `Each click increases the count and updates the browser tab title to match.`,
        exercise: {
          en: "What does an empty dependency array [] mean?",
          ps: "خالي د تړاو ارې [] څه مانا لري؟",
        },
        answer: {
          en: "Run the effect once after the first render.",
          ps: "اغېز یو ځل له لومړۍ ښودنې وروسته وچلوئ.",
        },
      },
      {
        slug: "use-context",
        title: { en: "useContext Hook", ps: "useContext هوک" },
        body: {
          en: `useContext reads a value from the nearest matching Provider above in the tree, without passing props through every level. It suits app-wide data like theme, language, or the signed-in user.

Context is not a replacement for all state management: every consumer re-renders when the context value changes, so split contexts by how often they change.`,
          ps: `useContext په ونې کې له تر ټولو نږدې برابر Provider څخه ارزښت لولي، بې له دې چې پراپونه له هرې کچې تېر کړئ. دا د ټول اپ معلوماتو ته مناسب دی لکه بڼه، ژبه یا ننوتلی کارن.

کانټېکسټ د ټول سټېټ اداره کولو بدیل نه دی: هر مصرفوونکی هغه وخت بیا ښودل کېږي چې د کانټېکسټ ارزښت بدل شي، نو کانټېکسټونه د بدلېدو په چټکتیا ووېشئ.`,
        },
        code: `import { createContext, useContext } from "react";

const LanguageContext = createContext("en");

function Greeting() {
  const lang = useContext(LanguageContext);
  return <p>{lang === "ps" ? "ښه راغلاست" : "Welcome"}</p>;
}

export default function App() {
  return (
    <LanguageContext.Provider value="ps">
      <Greeting />
    </LanguageContext.Provider>
  );
}`,
        output: `ښه راغلاست`,
        exercise: {
          en: "What problem does context solve?",
          ps: "کانټېکسټ کومه ستونزه حل کوي؟",
        },
        answer: {
          en: "Passing props through many intermediate components (prop drilling).",
          ps: "پراپونه له ډېرو منځنیو کمپوننټونو تېرول (prop drilling).",
        },
      },
      {
        slug: "use-ref",
        title: { en: "useRef Hook", ps: "useRef هوک" },
        body: {
          en: `useRef creates a mutable box whose .current persists across renders without causing re-renders when changed. Its most common use is referencing a DOM element, for example to focus an input or scroll to a section.

Refs also store values like timer ids that you need later but never display. Do not read or write refs during rendering; use them in event handlers and effects.`,
          ps: `useRef بدلېدونکی بکس جوړوي چې .current یې په ښودنو کې پاتې کېږي بې له دې چې بدلېدل یې بیا ښودنه راولي. تر ټولو عام کار یې DOM عنصر ته اشاره کول دي، د بېلګې په توګه انپټ ته تمرکز ورکول یا برخې ته سکرول کول.

ریفونه هغه ارزښتونه هم ساتي لکه د ټایمر id ګانې چې وروسته ورته اړتیا لرئ خو هېڅکله یې نه ښيئ. د ښودنې پر مهال ریفونه مه لولئ او مه لیکئ؛ په ایونټ اداره کوونکو او اغېزو کې یې وکاروئ.`,
        },
        code: `import { useRef } from "react";

export default function SearchBox() {
  const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} placeholder="Search lessons" />
      <button onClick={() => inputRef.current.focus()}>Focus search</button>
    </div>
  );
}`,
        output: `Clicking Focus search places the cursor inside the input.`,
        exercise: {
          en: "Does changing ref.current trigger a re-render?",
          ps: "ایا د ref.current بدلول بیا ښودنه راولي؟",
        },
        answer: {
          en: "No. That is the difference from state.",
          ps: "نه. همدا له سټېټ سره توپیر دی.",
        },
      },
      {
        slug: "use-reducer",
        title: { en: "useReducer Hook", ps: "useReducer هوک" },
        body: {
          en: `useReducer manages state through actions and a reducer function that computes the next state. It shines when state has several related fields or complex transitions, like a form or a shopping cart, keeping all update logic in one testable place.

Dispatch an action object describing what happened, such as { type: 'increment' }; the reducer decides the new state and must never mutate the old one.`,
          ps: `useReducer سټېټ د عملونو او رېډیوسر فنکشن له لارې اداره کوي چې بل سټېټ حسابوي. دا هغه وخت ځلېږي چې سټېټ څو اړوند فیلډونه یا پېچلي بدلونونه ولري، لکه فارم یا د پېرودلو کارټ، ټول تازه کولو منطق په یوه ازمېل کېدونکي ځای کې ساتي.

د عمل ابجیکټ ولېږئ چې تشریح کوي څه شوي، لکه { type: 'increment' }؛ رېډیوسر نوی سټېټ ټاکي او هېڅکله باید زوړ بدل نه کړي.`,
        },
        code: `import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "finish": return { lessons: state.lessons + 1 };
    case "reset": return { lessons: 0 };
    default: return state;
  }
}

export default function Progress() {
  const [state, dispatch] = useReducer(reducer, { lessons: 0 });
  return (
    <div>
      <p>Finished: {state.lessons}</p>
      <button onClick={() => dispatch({ type: "finish" })}>Finish lesson</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}`,
        output: `Finish lesson increases the count; Reset returns it to 0.`,
        exercise: {
          en: "When is useReducer preferable to useState?",
          ps: "کله useReducer تر useState غوره دی؟",
        },
        answer: {
          en: "When state is complex or transitions depend on previous state in many ways.",
          ps: "کله چې سټېټ پېچلی وي یا بدلونونه په ډېرو لارو پر پخواني سټېټ تکیه کوي.",
        },
      },
      {
        slug: "use-memo",
        title: { en: "useMemo and useCallback", ps: "useMemo او useCallback" },
        body: {
          en: `useMemo caches the result of an expensive calculation and recomputes only when its dependencies change. useCallback similarly caches a function identity, which helps when passing callbacks to memoized child components.

Reach for these only when you have measured a real performance problem. Premature memoization adds complexity and can hide bugs with stale dependencies.`,
          ps: `useMemo د ګران حساب پایله ساتي او یوازې هغه وخت بیا حسابوي چې تړاوونه یې بدل شي. useCallback په ورته ډول د فنکشن پېژندنه ساتي، چې مرسته کوي کله چې کال بېکونه میمو شویو ماشوم کمپوننټونو ته تېروئ.

دا یوازې هغه وخت وکاروئ چې واقعي کارکردګۍ ستونزه مو اندازه کړې وي. وختي میمو کول پېچلتیا ورزیاتوي او په زړو تړاوونو تېروتنې پټولی شي.`,
        },
        code: `import { useMemo, useState } from "react";

export default function Report({ scores }) {
  const [show, setShow] = useState(true);
  const average = useMemo(() => {
    const sum = scores.reduce((a, b) => a + b, 0);
    return (sum / scores.length).toFixed(1);
  }, [scores]);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <p>Average score: {average}</p>}
    </div>
  );
}`,
        output: `With scores [85, 92, 74] it shows: Average score: 83.7
Toggling does not recompute the average.`,
        exercise: {
          en: "What does the dependency array of useMemo control?",
          ps: "د useMemo د تړاو ارې څه کنټرولوي؟",
        },
        answer: {
          en: "When the cached value is recomputed.",
          ps: "کله ساتل شوی ارزښت بیا حسابېږي.",
        },
      },
      {
        slug: "custom-hooks",
        title: { en: "Custom Hooks", ps: "دودیز هوکونه" },
        body: {
          en: `A custom hook is a function starting with use that calls other hooks and packages reusable stateful logic, such as useLocalStorage, useFetch, or useWindowWidth. Components using it each get their own independent state.

Custom hooks share logic, not state. Extract one when the same useState/useEffect pattern appears in several components.`,
          ps: `دودیز هوک هغه فنکشن دی چې په use پیلېږي، نور هوکونه رابولي او بیا کارېدونکی سټېټ لرونکی منطق بسته کوي، لکه useLocalStorage، useFetch یا useWindowWidth. هغه کمپوننټونه چې کاروي یې، هر یو خپل خپلواک سټېټ اخلي.

دودیز هوکونه منطق شریکوي، نه سټېټ. یو هغه وخت راوباسئ چې هماغه useState/useEffect بېلګه په څو کمپوننټونو کې راځي.`,
        },
        code: `import { useState } from "react";

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue((v) => !v);
  return [value, toggle];
}

export default function Panel() {
  const [open, toggleOpen] = useToggle(true);
  return (
    <div>
      <button onClick={toggleOpen}>{open ? "Hide" : "Show"} details</button>
      {open && <p>Course details are visible.</p>}
    </div>
  );
}`,
        output: `The details show first; clicking Hide details hides them and the button reads Show details.`,
        exercise: {
          en: "What naming rule must custom hooks follow?",
          ps: "دودیز هوکونه کوم د نومولو قاعده باید تعقیب کړي؟",
        },
        answer: {
          en: "Their names must start with use.",
          ps: "نومونه یې باید په use پیل شي.",
        },
      },
      {
        slug: "context-api",
        title: { en: "Context API in Practice", ps: "په عمل کې Context API" },
        body: {
          en: `A practical context setup creates the context, a provider component holding the state, and a custom hook that reads it with a helpful error if used outside the provider. Theme and language settings are classic examples.

Keep providers near the top of the tree for app-wide values, but no higher than needed, so unrelated parts of the app do not re-render on every change.`,
          ps: `عملي کانټېکسټ تنظیم کانټېکسټ جوړوي، پرووایډر کمپوننټ چې سټېټ ساتي او دودیز هوک چې لولي یې له ګټورې تېروتنې سره که له پرووایډر بهر وکارېږي. د بڼې او ژبې تنظیمات مشهورې بېلګې دي.

پرووایډرونه د ټول اپ ارزښتونو لپاره د ونې پورته ته نږدې وساتئ، خو تر اړتیا لوړ نه، تر څو د اپ بې اړیکې برخې په هر بدلون کې بیا ونه ښودل شي.`,
        },
        code: `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}

function Header() {
  const { theme, toggle } = useTheme();
  return <button onClick={toggle}>Theme: {theme}</button>;
}

export default function App() {
  const [theme, setTheme] = useState("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <Header />
    </ThemeContext.Provider>
  );
}`,
        output: `The button shows Theme: light and switches to Theme: dark when clicked.`,
        exercise: {
          en: "Why wrap useContext in a custom hook?",
          ps: "ولې useContext په دودیز هوک کې ونیسئ؟",
        },
        answer: {
          en: "To give a clear error when used outside its provider and hide context details.",
          ps: "تر څو روښانه تېروتنه ورکړي کله چې له پرووایډر بهر وکارېږي او د کانټېکسټ تفصیلونه پټ کړي.",
        },
      },
      {
        slug: "routing-concept",
        title: { en: "Routing Concepts", ps: "د روټینګ مفکورې" },
        body: {
          en: `Routing maps URLs to screens: / shows home, /courses lists courses, /courses/3 shows one course. In React apps routing usually comes from a library like React Router, or from a framework like Next.js where folders define routes.

Client-side navigation swaps components without a full page reload, keeping the app fast. Dynamic segments read ids from the URL, and a catch-all route shows a friendly not-found page.`,
          ps: `روټینګ URLونه سکرینونو ته اړوي: / کور ښيي، /courses کورسونه لیکي، /courses/3 یو کورس ښيي. په React اپونو کې روټینګ معمولاً له لایبرېرۍ لکه React Router څخه راځي، یا له فریم ورک لکه Next.js څخه چې فولډرونه روټونه تعریفوي.

د پېرودونکي اړخ تګ راتګ کمپوننټونه بې له بشپړې پاڼې بیا بارولو بدلوي، اپ چټک ساتي. متحرکې برخې له URL څخه id ګانې لولي او ټول نیونکی روټ دوستانه نه موندل شوې پاڼه ښيي.`,
        },
        code: `// Concept with React Router
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() { return <h2>Home</h2>; }
function Courses() { return <h2>All courses</h2>; }

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/courses">Courses</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>
    </BrowserRouter>
  );
}`,
        output: `Clicking Courses shows All courses without reloading the page; the URL becomes /courses.`,
        exercise: {
          en: "In Next.js, what defines a route?",
          ps: "په Next.js کې څه روټ تعریفوي؟",
        },
        answer: {
          en: "The folder structure inside the app directory.",
          ps: "د app ډایرکټرۍ دننه فولډر جوړښت.",
        },
      },
      {
        slug: "fetching-data",
        title: { en: "Fetching Data", ps: "معلومات راوړل" },
        body: {
          en: `Fetching data usually means three states: loading, error, and success. Start the request in useEffect (or a data library), store the result in state, and render each state clearly so users are never staring at a blank screen.

Handle cleanup with an ignore flag or AbortController so a late response does not update an unmounted component. Libraries like TanStack Query add caching and retries on top of this pattern.`,
          ps: `معلومات راوړل معمولاً درې حالتونه لري: بارېدل، تېروتنه او بریا. غوښتنه په useEffect (یا معلوماتو لایبرېرۍ) کې پیل کړئ، پایله په سټېټ کې وساتئ او هر حالت په روښانه ډول وښيئ تر څو کارن هېڅکله خالي سکرین ته ونه ګوري.

پاکول په له پامه غورځولو نښې یا AbortController اداره کړئ تر څو ناوخته ځواب غیر نصب شوی کمپوننټ تازه نه کړي. لایبرېرۍ لکه TanStack Query پر دې بېلګې ساتنه او بیا هڅې ورزیاتوي.`,
        },
        code: `import { useState, useEffect } from "react";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    fetch("https://api.example.com/courses")
      .then((res) => res.json())
      .then((data) => { if (!ignore) { setCourses(data); setLoading(false); } })
      .catch(() => { if (!ignore) { setError("Could not load courses"); setLoading(false); } });
    return () => { ignore = true; };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  return (
    <ul>
      {courses.map((c) => <li key={c.id}>{c.title}</li>)}
    </ul>
  );
}`,
        output: `First: Loading...
Then the course titles as a list, or an error message if the request fails.`,
        exercise: {
          en: "Which three states should a data-fetching component handle?",
          ps: "کوم درې حالتونه باید معلومات راوړونکی کمپوننټ اداره کړي؟",
        },
        answer: {
          en: "Loading, error, and success.",
          ps: "بارېدل، تېروتنه او بریا.",
        },
      },
      {
        slug: "styling",
        title: { en: "Styling React Components", ps: "د React کمپوننټونو بڼه ورکول" },
        body: {
          en: `You can style React with plain CSS files, CSS Modules that scope class names per component, inline style objects, or utility frameworks like Tailwind CSS. Inline styles use camelCase properties and numbers become pixels for many properties.

Pick one approach per project and stay consistent. Keep dynamic values, like a progress bar width, in inline styles, and static design in classes.`,
          ps: `تاسو React ته په ساده CSS فایلونو، CSS Modules چې د هر کمپوننټ لپاره کلاس نومونه محدودوي، دننه سټایل ابجیکټونو یا ګټورو فریم ورکونو لکه Tailwind CSS بڼه ورکولی شئ. دننه سټایلونه کیمل کیس ځانګړتیاوې کاروي او شمېرې د ډېرو ځانګړتیاوو لپاره پکسېل کېږي.

د هرې پروژې لپاره یوه لاره وټاکئ او ثابت پاتې شئ. متحرک ارزښتونه، لکه د پرمختګ بار پلنوالی، په دننه سټایلونو کې وساتئ او ثابت ډیزاین په کلاسونو کې.`,
        },
        code: `export default function ProgressBar({ percent }) {
  return (
    <div style={{ background: "#e5e7eb", borderRadius: 8, height: 12 }}>
      <div
        style={{
          width: percent + "%",
          background: "#0891b2",
          height: "100%",
          borderRadius: 8,
        }}
      />
    </div>
  );
}`,
        output: `With percent 60, a cyan bar fills 60% of a light gray track.`,
        exercise: {
          en: "In inline styles, how do you write background-color?",
          ps: "په دننه سټایلونو کې background-color څنګه لیکئ؟",
        },
        answer: {
          en: "backgroundColor, in camelCase.",
          ps: "backgroundColor، په کیمل کیس کې.",
        },
      },
      {
        slug: "fragments",
        title: { en: "Fragments", ps: "فراګمنټونه" },
        body: {
          en: `A component must return one root element, but extra wrapper divs pollute the DOM and can break layouts like table rows or flex containers. Fragments <>...</> group elements without adding a node.

Use the long form <Fragment key={...}> when mapping lists that need keys on the fragment itself.`,
          ps: `کمپوننټ باید یو اصلي عنصر راګرځوي، خو اضافي پوښ div ګانې DOM ککړوي او بڼې ماتولی شي لکه د جدول کرښې یا فلېکس کانټېنرونه. فراګمنټونه <>...</> عناصر ګروپ کوي بې له نوډ ورزیاتولو.

اوږده بڼه <Fragment key={...}> هغه وخت وکاروئ چې لېسټونه نقشه کوئ چې پخپله فراګمنټ ته کیلي ګانې غواړي.`,
        },
        code: `export default function StudentInfo() {
  return (
    <>
      <h3>Ahmad</h3>
      <p>City: Kabul</p>
      <p>Score: 85</p>
    </>
  );
}`,
        output: `The heading and two paragraphs render with no extra wrapper element around them.`,
        exercise: {
          en: "When must you use <Fragment> instead of <>?",
          ps: "کله باید <Fragment> وکاروئ د <> پر ځای؟",
        },
        answer: {
          en: "When the fragment needs a key, such as inside a mapped list.",
          ps: "کله چې فراګمنټ کیلي ته اړتیا ولري، لکه په نقشه شوي لېسټ کې.",
        },
      },
      {
        slug: "state-vs-props",
        title: { en: "State vs Props", ps: "سټېټ او پراپونه" },
        body: {
          en: `Props are inputs passed from a parent and are read-only inside the child. State is data a component owns and can change over time, triggering re-renders. If a value can be computed from props or other state, do not store it in state.

Ask two questions: who owns this data, and does it change? The answers decide whether it is a prop, state, or just a derived variable during render.`,
          ps: `پراپونه هغه دننه ارزښتونه دي چې له پلار څخه تېرېږي او د ماشوم دننه یوازې لوستل کېږي. سټېټ هغه معلومات دي چې کمپوننټ یې لري او په وخت کې بدلېدلی شي، بیا ښودنې راولي. که ارزښت له پراپونو یا بل سټېټ څخه حسابېدلی شي، په سټېټ کې یې مه ساتئ.

دوه پوښتنې وکړئ: دا معلومات د چا دي او بدلېږي که نه؟ ځوابونه ټاکي چې دا پراپ دی، سټېټ دی یا یوازې د ښودنې پر مهال اخیستل شوی متغیر.`,
        },
        code: `import { useState } from "react";

function ScoreBadge({ score }) {
  const label = score >= 80 ? "Passed" : "Keep practicing";
  return <p>{score} — {label}</p>;
}

export default function App() {
  const [score, setScore] = useState(74);
  return (
    <div>
      <ScoreBadge score={score} />
      <button onClick={() => setScore(88)}>Improve score</button>
    </div>
  );
}`,
        output: `First: 74 — Keep practicing
After clicking: 88 — Passed`,
        exercise: {
          en: "Can a child component modify its props?",
          ps: "ایا ماشوم کمپوننټ خپل پراپونه بدلولی شي؟",
        },
        answer: {
          en: "No. Props are read-only; the parent changes them by passing new values.",
          ps: "نه. پراپونه یوازې لوستل کېږي؛ پلار یې په نویو ارزښتونو تېرولو بدلوي.",
        },
      },
      {
        slug: "updating-state-immutably",
        title: { en: "Updating Objects and Arrays in State", ps: "په سټېټ کې ابجیکټونه او ارې ګانې تازه کول" },
        body: {
          en: `State must be treated as immutable: never mutate objects or arrays in place, because React compares references to decide whether to re-render. Create new copies with spread syntax instead.

For arrays, use map to update an item, filter to remove one, and [...items, newItem] to add one. The same pattern applies to nested data, copying each level you change.`,
          ps: `سټېټ باید نه بدلېدونکی وګڼل شي: هېڅکله ابجیکټونه یا ارې ګانې په ځای کې مه بدلوئ، ځکه React ریفرنسونه پرتله کوي چې پرېکړه وکړي بیا ښودنه وکړي که نه. پر ځای یې په سپرېډ بڼه نوي کاپي ګانې جوړې کړئ.

د ارې ګانو لپاره، map وکاروئ چې توکی تازه کړئ، filter چې یو لرې کړئ او [...items, newItem] چې یو ورزیات کړئ. هماغه بېلګه په دننه معلوماتو پلي کېږي، هره کچه کاپي کړئ چې بدلوئ یې.`,
        },
        code: `import { useState } from "react";

export default function LessonTracker() {
  const [lessons, setLessons] = useState([
    { id: 1, title: "Intro", done: true },
    { id: 2, title: "Variables", done: false },
  ]);

  function toggle(id) {
    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, done: !l.done } : l))
    );
  }

  return (
    <ul>
      {lessons.map((l) => (
        <li key={l.id} onClick={() => toggle(l.id)}>
          {l.done ? "✓" : "○"} {l.title}
        </li>
      ))}
    </ul>
  );
}`,
        output: `✓ Intro
○ Variables
Clicking Variables marks it done: ✓ Variables`,
        exercise: {
          en: "Why not just set lessons[1].done = true?",
          ps: "ولې یوازې lessons[1].done = true نه ټاکئ؟",
        },
        answer: {
          en: "That mutates state; React may not notice the change and skip re-rendering.",
          ps: "دا سټېټ بدلوي؛ React ښايي بدلون ونه ویني او بیا ښودنه پرېږدي.",
        },
      },
      {
        slug: "effects-cleanup",
        title: { en: "Effect Cleanup", ps: "د اغېز پاکول" },
        body: {
          en: `Effects that subscribe, start timers, or add event listeners must clean up after themselves. Return a function from useEffect and React calls it before re-running the effect and when the component unmounts.

Skipping cleanup leaks memory and causes duplicate listeners and stale updates. Every setup deserves a matching teardown.`,
          ps: `هغه اغېزې چې ګډون کوي، ټایمرونه پیلوي یا ایونټ اورېدونکي ورزیاتوي، باید ځان پاک کړي. له useEffect څخه فنکشن راګرځوئ او React یې د اغېز له بیا چلولو مخکې او کله چې کمپوننټ غیر نصب شي، رابولي.

پاکول پرېښودل حافظه لیک کوي او تکراري اورېدونکي او زاړه تازه کول لامل کېږي. هر تنظیم برابر ړنګول غواړي.`,
        },
        code: `import { useState, useEffect } from "react";

export default function Clock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Study time: {seconds} seconds</p>;
}`,
        output: `The number increases every second while the component is on screen, and the timer stops when it is removed.`,
        exercise: {
          en: "When does React call the cleanup function?",
          ps: "React د پاکولو فنکشن کله رابولي؟",
        },
        answer: {
          en: "Before re-running the effect and when the component unmounts.",
          ps: "د اغېز له بیا چلولو مخکې او کله چې کمپوننټ غیر نصب شي.",
        },
      },
      {
        slug: "error-boundaries",
        title: { en: "Error Boundaries", ps: "د تېروتنې پولې" },
        body: {
          en: `An error boundary is a component that catches rendering errors in its children and shows a fallback UI instead of crashing the whole app. They are still written as class components with getDerivedStateFromError and componentDidCatch, or via a small library.

Boundaries catch render-time errors, not errors in event handlers or async code — handle those with try-catch and state. Place boundaries around risky sections like widgets and route pages.`,
          ps: `د تېروتنې پوله هغه کمپوننټ دی چې په ماشومانو کې د ښودنې تېروتنې نیسي او د ټول اپ درولو پر ځای بدیل UI ښيي. دا لا هم د کلاس کمپوننټونو په توګه لیکل کېږي له getDerivedStateFromError او componentDidCatch سره، یا په کوچنۍ لایبرېرۍ.

پولې د ښودنې وخت تېروتنې نیسي، نه په ایونټ اداره کوونکو یا async کوډ کې تېروتنې — هغه په try-catch او سټېټ اداره کړئ. پولې د خطرناکو برخو شاوخوا کېږدئ لکه ویجېټونه او روټ پاڼې.`,
        },
        code: `import { Component } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error("Caught:", error.message);
  }
  render() {
    if (this.state.hasError) return <p>Something went wrong. Please refresh.</p>;
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <p>Course content loads here.</p>
    </ErrorBoundary>
  );
}`,
        output: `Normally the course content shows. If a child throws while rendering, the fallback message appears instead of a blank page.`,
        exercise: {
          en: "Do error boundaries catch errors inside onClick handlers?",
          ps: "ایا د تېروتنې پولې د onClick اداره کوونکو دننه تېروتنې نیسي؟",
        },
        answer: {
          en: "No. Use try-catch there; boundaries catch rendering errors.",
          ps: "نه. هلته try-catch وکاروئ؛ پولې د ښودنې تېروتنې نیسي.",
        },
      },
      {
        slug: "performance",
        title: { en: "Performance Basics", ps: "د کارکردګۍ بنسټونه" },
        body: {
          en: `Most React apps are fast enough by default. When a screen feels slow, measure first with the React DevTools Profiler to find components re-rendering often or rendering expensively, then fix the cause.

Common wins: keep state as local as possible, split large lists with pagination or virtualization, lazy-load heavy routes, and memoize only proven hot spots. Avoid creating new object props inline for memoized children.`,
          ps: `ډېر React اپونه په عادي ډول کافي چټک دي. کله چې سکرین ورو احساس شي، لومړی په React DevTools Profiler اندازه کړئ تر څو هغه کمپوننټونه ومومئ چې اکثره بیا ښودل کېږي یا په ګران ډول ښودل کېږي، بیا لامل سم کړئ.

عامې بریاوې: سټېټ څومره چې کولای شئ ځایي وساتئ، لوی لېسټونه په پاڼو یا مجازی کولو ووېشئ، درانه روټونه په سست ډول بار کړئ او یوازې ثابت شوي ګرم ځایونه میمو کړئ. د میمو شویو ماشومانو لپاره دننه نوي ابجیکټ پراپونه جوړولو څخه ډډه وکړئ.`,
        },
        code: `import { memo, useState } from "react";

const LessonRow = memo(function LessonRow({ title }) {
  return <li>{title}</li>;
});

export default function LessonList() {
  const [filter, setFilter] = useState("");
  const lessons = ["Intro", "Variables", "Loops", "Functions"];
  const visible = lessons.filter((l) =>
    l.toLowerCase().includes(filter.toLowerCase())
  );
  return (
    <div>
      <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter lessons" />
      <ul>
        {visible.map((l) => <LessonRow key={l} title={l} />)}
      </ul>
    </div>
  );
}`,
        output: `Typing lo filters the list to: Loops
Unchanged rows skip re-rendering thanks to memo.`,
        exercise: {
          en: "What should you do before optimizing a slow screen?",
          ps: "له ورو سکرین ښه کولو مخکې څه باید وکړئ؟",
        },
        answer: {
          en: "Measure with the Profiler to find the real bottleneck.",
          ps: "په Profiler اندازه کړئ تر څو واقعي خنډ ومومئ.",
        },
      },
      {
        slug: "project",
        title: { en: "Mini Project: Course Tracker", ps: "کوچنۍ پروژه: د کورس تعقیبوونکی" },
        body: {
          en: `This project combines state, lists, keys, conditional rendering, and immutable updates into a small course tracker. You can mark lessons complete and see your progress percentage update instantly.

Extend it with a form to add lessons, localStorage persistence through a custom hook, or fetching the lesson list from an API. Each feature practices one of the earlier lessons in a real app.`,
          ps: `دا پروژه سټېټ، لېسټونه، کیلي ګانې، شرطي ښودنه او نه بدلېدونکي تازه کول په یوه کوچني کورس تعقیبوونکي کې یوځای کوي. تاسو درسونه بشپړ نښه کولی شئ او د پرمختګ سلنه مو سمدستي تازه کېدل ووینئ.

دا پراخه کړئ: د درسونو ورزیاتولو فارم، په دودیز هوک localStorage ساتنه یا له API څخه د درسونو لېسټ راوړل. هره ځانګړتیا له پخوانیو درسونو یو په واقعي اپ کې تمرینوي.`,
        },
        code: `import { useState } from "react";

export default function CourseTracker() {
  const [lessons, setLessons] = useState([
    { id: 1, title: "Introduction", done: true },
    { id: 2, title: "Components", done: true },
    { id: 3, title: "Props", done: false },
    { id: 4, title: "State", done: false },
  ]);

  const doneCount = lessons.filter((l) => l.done).length;
  const percent = Math.round((doneCount / lessons.length) * 100);

  function toggle(id) {
    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, done: !l.done } : l))
    );
  }

  return (
    <div>
      <h2>React Course — {percent}% complete</h2>
      <ul>
        {lessons.map((l) => (
          <li key={l.id}>
            <label>
              <input type="checkbox" checked={l.done} onChange={() => toggle(l.id)} />
              {l.title}
            </label>
          </li>
        ))}
      </ul>
      {percent === 100 && <p>Course complete. Well done!</p>}
    </div>
  );
}`,
        output: `React Course — 50% complete
☑ Introduction
☑ Components
☐ Props
☐ State
Checking Props updates the heading to 75%.`,
        exercise: {
          en: "How is percent calculated without storing it in state?",
          ps: "سلنه څنګه حسابېږي بې له دې چې په سټېټ کې وساتل شي؟",
        },
        answer: {
          en: "It is derived during render from the lessons state.",
          ps: "دا د ښودنې پر مهال له lessons سټېټ څخه اخیستل کېږي.",
        },
      },
    ],
  },
];
