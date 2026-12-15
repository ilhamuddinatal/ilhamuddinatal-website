import type { Language } from "./types";

export const languagesA: Language[] = [
  {
    slug: "html",
    name: "HTML",
    tagline: {
      en: "Build the structure of every web page",
      ps: "د هرې وېب پاڼې جوړښت جوړ کړئ",
    },
    color: "#e34f26",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "HTML Introduction", ps: "د HTML پېژندنه" },
        body: {
          en: `HTML stands for HyperText Markup Language. It is the language browsers use to understand the structure of a web page: headings, paragraphs, links, images, and more. HTML does not style or program a page by itself; it describes what each part of the content is.

Every HTML document starts with a doctype declaration, then an html element that wraps a head section (information about the page) and a body section (everything visitors see). Save the file with a .html extension and open it in a browser to see the result.

Tip: write clean, indented code from the start. It makes mistakes much easier to find later.`,
          ps: `HTML د HyperText Markup Language لنډ نوم دی. دا هغه ژبه ده چې براوزر یې د وېب پاڼې د جوړښت د پوهېدو لپاره کاروي: سرلیکونه، پراګرافونه، لینکونه، انځورونه او نور. HTML په خپله پاڼې ته سټایل نه ورکوي او پروګرام هم نه دی؛ یوازې دا بیانوي چې د منځپانګې هره برخه څه ده.

هر HTML سند د doctype په اعلان سره پیلېږي، بیا د html عنصر راځي چې د head برخه (د پاڼې په اړه معلومات) او د body برخه (هر هغه څه چې لیدونکي یې ویني) رانغاړي. فایل د .html په بڼه خوندي کړئ او په براوزر کې یې پرانیزئ ترڅو پایله وګورئ.

لارښوونه: له پیل څخه پاک او منظم کوډ ولیکئ. په دې سره وروسته تېروتنې په اسانۍ موندل کېږي.`,
        },
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Welcome to ATAL CODE ACADEMY</h1>
  <p>This is my first web page.</p>
</body>
</html>`,
        output: `A large heading "Welcome to ATAL CODE ACADEMY" followed by a paragraph "This is my first web page." The browser tab shows the title "My First Page".`,
        exercise: {
          en: "Create an HTML file with a heading that shows your name and a paragraph about your city.",
          ps: "یو HTML فایل جوړ کړئ چې سرلیک یې ستاسو نوم او پراګراف یې ستاسو د ښار په اړه وي.",
        },
        answer: {
          en: "Use an h1 element for your name inside the body, and a p element below it with a sentence about your city.",
          ps: "د body دننه د خپل نوم لپاره h1 عنصر وکاروئ او لاندې یې د p عنصر کې د خپل ښار په اړه یوه جمله ولیکئ.",
        },
      },
      {
        slug: "elements",
        title: { en: "HTML Elements", ps: "د HTML عناصر" },
        body: {
          en: `An HTML element usually has an opening tag, some content, and a closing tag. For example, a paragraph begins with a p opening tag and ends with a p closing tag, with the text in between.

Some elements are empty and have no closing tag or content, such as br for a line break and hr for a horizontal line. Elements can also be nested inside other elements, like a strong element inside a paragraph to make part of the text bold.

Tip: always close the elements you open, and close them in the reverse order you opened them.`,
          ps: `یو HTML عنصر معمولاً د پیل ټګ، منځپانګه او د پای ټګ لري. د بېلګې په توګه، پراګراف د p په پیل ټګ سره پیلېږي او د p په پای ټګ سره ختمېږي، او متن یې په منځ کې وي.

ځینې عناصر تش وي او د پای ټګ یا منځپانګه نه لري، لکه br د کرښې ماتولو لپاره او hr د افقي کرښې لپاره. عناصر د نورو عناصرو دننه هم کېښودل کېدای شي، لکه د پراګراف دننه strong عنصر چې د متن یوه برخه غټه کړي.

لارښوونه: کوم عناصر چې پرانیزئ تل یې وتړئ، او په برعکس ترتیب یې وتړئ.`,
        },
        code: `<p>Learning <strong>HTML</strong> is fun.</p>
<p>First line<br>Second line</p>
<hr>
<p><em>Practice</em> every day.</p>`,
        output: `A paragraph with the word "HTML" in bold, then two lines separated by a line break, a horizontal line, and a paragraph with "Practice" in italic.`,
        exercise: {
          en: "Write a paragraph where one word is bold and another word is italic.",
          ps: "یو پراګراف ولیکئ چې یو ټکی یې غټ (bold) او بل ټکی یې کږ (italic) وي.",
        },
        answer: {
          en: "Wrap the bold word in strong tags and the italic word in em tags, both inside one p element.",
          ps: "غټ ټکی د strong ټګونو او کږ ټکی د em ټګونو دننه کېږدئ، دواړه د یوه p عنصر دننه.",
        },
      },
      {
        slug: "attributes",
        title: { en: "HTML Attributes", ps: "د HTML ځانګړتیاوې (Attributes)" },
        body: {
          en: `Attributes give extra information about an element. They are written inside the opening tag as a name and a value, separated by an equals sign, with the value in quotes.

Common attributes include:
- href: the destination of a link
- src: the file path of an image
- alt: alternative text describing an image
- class and id: names used to style or select elements with CSS and JavaScript
- title: extra text shown when the mouse hovers over the element

Tip: always add a meaningful alt text to images. It helps screen readers and shows when an image cannot load.`,
          ps: `Attributes د عنصر په اړه اضافي معلومات ورکوي. دا د پیل ټګ دننه د نوم او ارزښت په بڼه لیکل کېږي، په منځ کې یې د مساوي نښه وي او ارزښت په کوټېشن کې وي.

عام attributes دا دي:
- href: د لینک منزل
- src: د انځور د فایل لاره
- alt: د انځور تشریحي بدیل متن
- class او id: هغه نومونه چې په CSS او JavaScript کې د عناصرو د سټایل یا ټاکلو لپاره کارېږي
- title: اضافي متن چې د موږک په درولو سره ښکاري

لارښوونه: انځورونو ته تل معنا لرونکی alt متن ورکړئ. دا د سکرین لوستونکو سره مرسته کوي او کله چې انځور نه لوډېږي هم ښکاري.`,
        },
        code: `<a href="https://atal-code-academy.netlify.app/" title="Visit the academy">ATAL CODE ACADEMY</a>
<img src="classroom.jpg" alt="Students learning in a classroom" width="300">
<p class="note" id="first-note">Read this note carefully.</p>`,
        output: `A clickable link "ATAL CODE ACADEMY", an image 300 pixels wide (or its alt text if the file is missing), and a paragraph that CSS can style through its class or id.`,
        exercise: {
          en: "Add a title attribute to a link so visitors see a helpful hint when they hover over it.",
          ps: "یوه لینک ته title attribute ورکړئ ترڅو لیدونکي د موږک په درولو سره ګټوره لارښوونه وګوري.",
        },
        answer: {
          en: 'Write the title inside the opening a tag, for example: <a href="page.html" title="Open the page">Open</a>.',
          ps: 'title د a د پیل ټګ دننه ولیکئ، د بېلګې په توګه: <a href="page.html" title="Open the page">Open</a>.',
        },
      },
      {
        slug: "headings-paragraphs",
        title: { en: "Headings and Paragraphs", ps: "سرلیکونه او پراګرافونه" },
        body: {
          en: `HTML offers six heading levels, from h1 (the most important) to h6 (the least important). Headings give your page a clear outline, help readers scan the content, and help search engines understand the topic.

Paragraphs are written with the p element. Browsers automatically add some space before and after each paragraph, and extra spaces or line breaks in your code are collapsed into a single space on the page.

Tip: use only one h1 per page for the main title, then h2 for sections and h3 for subsections, in order.`,
          ps: `HTML شپږ د سرلیک کچې لري، له h1 (تر ټولو مهم) څخه تر h6 (تر ټولو لږ مهم) پورې. سرلیکونه ستاسو پاڼې ته روښانه جوړښت ورکوي، لوستونکو سره مرسته کوي چې منځپانګه ژر وګوري، او د لټون انجنونو سره مرسته کوي چې موضوع درک کړي.

پراګرافونه د p عنصر سره لیکل کېږي. براوزر په خپله د هر پراګراف مخکې او وروسته یو څه واټن ورکوي، او ستاسو په کوډ کې اضافي واټنونه یا کرښې ماتېدل په پاڼه کې په یوه واټن بدلېږي.

لارښوونه: په هره پاڼه کې یوازې یو h1 د اصلي سرلیک لپاره وکاروئ، بیا د برخو لپاره h2 او د فرعي برخو لپاره h3 په ترتیب سره وکاروئ.`,
        },
        code: `<h1>Java Course</h1>
<p>Learn Java step by step, from zero.</p>
<h2>Lesson One</h2>
<p>Today we write our first program.</p>
<h3>What you need</h3>
<p>A computer and a little patience.</p>`,
        output: `A large main heading "Java Course", a paragraph, a smaller section heading "Lesson One" with its paragraph, and an even smaller heading "What you need" with its paragraph.`,
        exercise: {
          en: "Write a page outline with one h1, two h2 headings, and a short paragraph under each h2.",
          ps: "د پاڼې یو جوړښت ولیکئ چې یو h1، دوه h2 سرلیکونه، او د هر h2 لاندې یو لنډ پراګراف ولري.",
        },
        answer: {
          en: "Start with the h1 title, then repeat the pattern h2 followed by p twice, keeping the heading levels in order.",
          ps: "د h1 له سرلیک څخه پیل وکړئ، بیا دوه ځله h2 او ورپسې p ولیکئ، او د سرلیک کچې په ترتیب وساتئ.",
        },
      },
      {
        slug: "links-images",
        title: { en: "Links and Images", ps: "لینکونه او انځورونه" },
        body: {
          en: `Links connect pages together. The a element creates a link, and its href attribute holds the address. The address can be a full web address, another file in your project, or a section of the same page using a hash and an id.

Images are added with the img element. Its src attribute points to the image file, and alt describes the image. You can also wrap an image inside a link so clicking the image opens another page.

Tip: use target="_blank" with rel="noopener" when a link should open in a new tab, so the original page stays open.`,
          ps: `لینکونه پاڼې سره نښلوي. د a عنصر لینک جوړوي او د href attribute یې پته ساتي. پته کېدای شي بشپړه وېب پته وي، ستاسو په پروژه کې بل فایل وي، یا د hash او id په کارولو سره د همدې پاڼې یوه برخه وي.

انځورونه د img عنصر سره اضافه کېږي. د src attribute یې د انځور فایل ته اشاره کوي او alt انځور تشریح کوي. تاسو کولای شئ انځور د لینک دننه هم کېږدئ ترڅو په انځور کلیک کول بله پاڼه پرانيزي.

لارښوونه: کله چې لینک باید په نوي ټب کې پرانېستل شي، target="_blank" له rel="noopener" سره وکاروئ ترڅو اصلي پاڼه پرانېستې پاتې شي.`,
        },
        code: `<a href="lessons.html">See all lessons</a>
<a href="https://atal-code-academy.netlify.app/" target="_blank" rel="noopener">Academy website</a>
<a href="lessons.html">
  <img src="java-logo.png" alt="Java course logo" width="120">
</a>`,
        output: `A link "See all lessons", a link "Academy website" that opens in a new tab, and a clickable Java logo image that leads to the lessons page.`,
        exercise: {
          en: "Create a link to your favourite website that opens in a new tab.",
          ps: "خپلې خوښې وېب پاڼې ته یو لینک جوړ کړئ چې په نوي ټب کې پرانېستل شي.",
        },
        answer: {
          en: 'Use an a element with href set to the address, plus target="_blank" and rel="noopener".',
          ps: 'د a عنصر وکاروئ چې href یې پته وي، او ورسره target="_blank" او rel="noopener" هم ولیکئ.',
        },
      },
      {
        slug: "lists-tables-forms",
        title: { en: "Lists, Tables and Forms", ps: "لېستونه، جدولونه او فورمې" },
        body: {
          en: `Lists organise related items. An unordered list (ul) shows bullet points, an ordered list (ol) shows numbers, and each item goes inside an li element. Tables display data in rows and columns using table, tr for rows, th for header cells, and td for data cells.

Forms collect information from visitors. A form element wraps input fields such as text boxes and buttons. Each input should have a label so visitors know what to type, and the type attribute controls what kind of data is expected, such as text, email, or password.

Tip: use tables only for real data, never for page layout; CSS handles layout much better.`,
          ps: `لېستونه اړوند توکي منظم کوي. بې ترتیبه لېست (ul) ټکي ښيي، ترتیب شوی لېست (ol) شمېرې ښيي، او هر توکی د li عنصر دننه ځي. جدولونه معلومات په کرښو او ستنو کې ښيي: table، د کرښو لپاره tr، د سرلیک خانو لپاره th او د معلوماتو خانو لپاره td.

فورمې له لیدونکو څخه معلومات راټولوي. د form عنصر د ننوتو ساحې رانغاړي، لکه د متن بکسونه او تڼۍ. هر input باید label ولري ترڅو لیدونکي پوه شي څه ولیکي، او د type attribute ټاکي چې کوم ډول معلومات تمه کېږي، لکه text، email یا password.

لارښوونه: جدولونه یوازې د اصلي معلوماتو لپاره وکاروئ، هېڅکله د پاڼې د ډیزاین لپاره نه؛ CSS ډیزاین په ښه توګه سمبالوي.`,
        },
        code: `<h2>Course topics</h2>
<ul>
  <li>Variables</li>
  <li>Loops</li>
  <li>Methods</li>
</ul>
<table>
  <tr><th>Day</th><th>Topic</th></tr>
  <tr><td>Monday</td><td>Variables</td></tr>
  <tr><td>Tuesday</td><td>Loops</td></tr>
</table>
<form>
  <label for="name">Your name:</label>
  <input type="text" id="name" name="name">
  <button type="submit">Join</button>
</form>`,
        output: `A bulleted list of three course topics, a small table with a header row and two day rows, and a form with a name field and a "Join" button.`,
        exercise: {
          en: "Make an ordered list of your three study goals for this week.",
          ps: "د دې اونۍ لپاره د خپلو درېیو مطالعې موخو یو ترتیب شوی لېست جوړ کړئ.",
        },
        answer: {
          en: "Use an ol element with three li items inside; the browser numbers them automatically.",
          ps: "د ol عنصر وکاروئ چې دننه یې درې li توکي وي؛ براوزر ورته په خپله شمېرې ورکوي.",
        },
      },
    ],
  },
  {
    slug: "css",
    name: "CSS",
    tagline: {
      en: "Style and lay out beautiful web pages",
      ps: "ښکلې وېب پاڼې سټایل او ډیزاین کړئ",
    },
    color: "#1572b6",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "CSS Introduction", ps: "د CSS پېژندنه" },
        body: {
          en: `CSS stands for Cascading Style Sheets. While HTML builds the structure of a page, CSS controls how it looks: colours, fonts, spacing, and layout. Keeping style separate from structure makes a website much easier to maintain.

You can add CSS in three ways: inline inside an element, inside a style element in the head, or in an external .css file linked from the page. The external file is the best choice for real projects because one file can style many pages.

Tip: change one value at a time and refresh the browser, so you clearly see what each rule does.`,
          ps: `CSS د Cascading Style Sheets لنډ نوم دی. HTML د پاڼې جوړښت جوړوي، خو CSS کنټرولوي چې پاڼه څنګه ښکاري: رنګونه، فونټونه، واټنونه او ډیزاین. سټایل له جوړښت څخه جلا ساتل وېب پاڼه په اسانۍ سره د سمبالولو وړ کوي.

تاسو CSS په درېیو لارو اضافه کولای شئ: د عنصر دننه (inline)، د head دننه په style عنصر کې، یا په بهرني .css فایل کې چې له پاڼې سره تړل شوی وي. بهرنی فایل د اصلي پروژو لپاره تر ټولو ښه انتخاب دی ځکه یو فایل ډېرې پاڼې سټایل کولای شي.

لارښوونه: په یو وخت کې یوازې یو ارزښت بدل کړئ او براوزر تازه کړئ، ترڅو په روښانه توګه وګورئ چې هر قانون څه کوي.`,
        },
        code: `/* styles.css */
body {
  font-family: Arial, sans-serif;
  background-color: #f4f7fb;
}
h1 {
  color: #0b3d91;
  text-align: center;
}`,
        output: `The page uses the Arial font on a light background, and the main heading appears dark blue and centred.`,
        exercise: {
          en: "Change the heading colour in the example to green and centre all paragraphs.",
          ps: "په بېلګه کې د سرلیک رنګ شین کړئ او ټول پراګرافونه په منځ کې راولئ.",
        },
        answer: {
          en: "Set color: green; inside the h1 rule, and add a p rule with text-align: center;",
          ps: "د h1 په قانون کې color: green; ولیکئ او د p قانون ور اضافه کړئ چې text-align: center; ولري.",
        },
      },
      {
        slug: "selectors",
        title: { en: "CSS Selectors", ps: "د CSS ټاکونکي (Selectors)" },
        body: {
          en: `A selector tells CSS which elements a rule should style. The most common selectors are:
- Element selector: styles every element of a type, such as p
- Class selector: starts with a dot and styles elements with that class, such as .note
- ID selector: starts with a hash and styles one unique element, such as #header
- Group selector: styles several selectors together, separated by commas

When two rules target the same element, the more specific selector wins, and if they are equally specific, the later rule wins. This is part of the "cascade" in CSS.

Tip: prefer classes for styling, because you can reuse them on many elements.`,
          ps: `Selector CSS ته وايي چې قانون باید کوم عناصر سټایل کړي. تر ټولو عام selectors دا دي:
- د عنصر selector: د یوه ډول ټول عناصر سټایل کوي، لکه p
- د class selector: په ټکي پیلېږي او هغه عناصر سټایل کوي چې هماغه class لري، لکه .note
- د id selector: په hash پیلېږي او یو ځانګړی عنصر سټایل کوي، لکه #header
- ډله‌ییز selector: څو selectors یوځای سټایل کوي، په کاما جلا شوي وي

کله چې دوه قانونه یوه عنصر ته متوجه وي، ډېر ځانګړی selector ګټي، او که دواړه یو شان ځانګړي وي، وروستی قانون ګټي. دا په CSS کې د "cascade" یوه برخه ده.

لارښوونه: د سټایل لپاره class غوره کړئ، ځکه په ډېرو عناصرو یې بیا کارولای شئ.`,
        },
        code: `p {
  line-height: 1.6;
}
.note {
  background-color: #fff3cd;
  padding: 10px;
}
#header {
  background-color: #0b3d91;
  color: white;
}
h1, h2 {
  font-family: Georgia, serif;
}`,
        output: `All paragraphs get comfortable line spacing, elements with class "note" get a pale yellow background, the header becomes dark blue with white text, and both heading levels use the Georgia font.`,
        exercise: {
          en: "Write a rule that makes every element with the class 'warning' have red text.",
          ps: "یو قانون ولیکئ چې د 'warning' class لرونکي ټول عناصر سور متن ولري.",
        },
        answer: {
          en: ".warning { color: red; }",
          ps: ".warning { color: red; }",
        },
      },
      {
        slug: "colors-backgrounds",
        title: { en: "Colors and Backgrounds", ps: "رنګونه او شالیدونه" },
        body: {
          en: `CSS colours can be written in several ways: colour names like tomato, hexadecimal values like #0b3d91, rgb values, or hsl values. The color property sets text colour, while background-color sets the colour behind an element.

Backgrounds can also use images with background-image, and you can control how the image repeats and how it is sized. Gradients create smooth colour transitions without any image file.

Tip: check that text has enough contrast against its background, so everyone can read it comfortably.`,
          ps: `په CSS کې رنګونه په څو لارو لیکل کېدای شي: د رنګ نومونه لکه tomato، هېکساډېسیمل ارزښتونه لکه #0b3d91، د rgb ارزښتونه یا د hsl ارزښتونه. د color ځانګړتیا د متن رنګ ټاکي، او background-color د عنصر تر شا رنګ ټاکي.

شالیدونه د background-image سره انځورونه هم کارولای شي، او تاسو کنټرولولای شئ چې انځور څنګه تکرار شي او اندازه یې څومره وي. Gradients پرته له انځور فایل څخه نرم رنګ بدلونونه جوړوي.

لارښوونه: ډاډ ترلاسه کړئ چې متن د شالید په وړاندې کافي توپیر لري، ترڅو هر څوک یې په اسانۍ ولولي.`,
        },
        code: `.banner {
  background: linear-gradient(to right, #0b3d91, #00a6d6);
  color: white;
  padding: 24px;
}
.card {
  background-color: rgb(255, 255, 255);
  color: hsl(220, 40%, 20%);
}`,
        output: `The banner shows white text over a smooth blue gradient from dark to light, and the card shows dark blue-grey text on a white background.`,
        exercise: {
          en: "Create a class that gives an element a light grey background and dark text.",
          ps: "یو class جوړ کړئ چې عنصر ته روښانه خړ شالید او تیاره متن ورکړي.",
        },
        answer: {
          en: ".box { background-color: #eeeeee; color: #222222; }",
          ps: ".box { background-color: #eeeeee; color: #222222; }",
        },
      },
      {
        slug: "box-model",
        title: { en: "The Box Model", ps: "د بکس ماډل (Box Model)" },
        body: {
          en: `Every element on a page is a rectangular box. From the inside out, the box has content, padding (space inside the border), a border, and margin (space outside the border, between this element and its neighbours).

By default, width and height set only the content size, so padding and border add extra size. Setting box-sizing: border-box makes width include padding and border, which makes layouts much more predictable.

Tip: add box-sizing: border-box to all elements at the start of your stylesheet; most developers do this.`,
          ps: `په پاڼه کې هر عنصر یو مستطیل بکس دی. له دننه څخه بهر ته، بکس منځپانګه، padding (د پولې دننه واټن)، پوله (border) او margin (د پولې بهر واټن، د دې عنصر او ګاونډیو ترمنځ) لري.

په عادي حالت کې width او height یوازې د منځپانګې اندازه ټاکي، نو padding او border اضافي اندازه ور زیاتوي. د box-sizing: border-box ټاکل width داسې کوي چې padding او border هم پکې شامل شي، او ډیزاین ډېر د وړاندوینې وړ کېږي.

لارښوونه: د خپل stylesheet په پیل کې ټولو عناصرو ته box-sizing: border-box ورکړئ؛ ډېری پراختیا ورکوونکي همداسې کوي.`,
        },
        code: `* {
  box-sizing: border-box;
}
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #0b3d91;
  margin: 16px auto;
}`,
        output: `A card exactly 300 pixels wide including its padding and border, with space inside the border, a blue outline, and centred horizontally with space above and below.`,
        exercise: {
          en: "A box has width 200px, padding 10px, and border 5px. With border-box sizing, how wide is the content area?",
          ps: "یو بکس width 200px، padding 10px او border 5px لري. د border-box په حالت کې د منځپانګې ساحه څومره پراخه ده؟",
        },
        answer: {
          en: "170px, because 200 minus 10px padding on each side and 5px border on each side leaves 170px for the content.",
          ps: "170px، ځکه له 200 څخه دواړو خواوو ته 10px padding او 5px border کم شي، منځپانګې ته 170px پاتې کېږي.",
        },
      },
      {
        slug: "flexbox",
        title: { en: "Flexbox Layout", ps: "د Flexbox ډیزاین" },
        body: {
          en: `Flexbox arranges items in a row or a column and distributes space between them. You turn a container into a flex container with display: flex, and its direct children become flex items.

Key properties include:
- flex-direction: row (default) or column
- justify-content: aligns items along the main axis, for example center or space-between
- align-items: aligns items across the other axis
- gap: adds consistent space between items
- flex-wrap: lets items move to a new line when space runs out

Tip: Flexbox is perfect for navigation bars, button groups, and centring content.`,
          ps: `Flexbox توکي په یوه کرښه یا ستن کې تنظیموي او واټن یې ترمنځ وېشي. تاسو یو کانټینر د display: flex سره په flex کانټینر بدل کړئ، او مستقیم اولادونه یې flex توکي کېږي.

مهمې ځانګړتیاوې دا دي:
- flex-direction: row (عادي) یا column
- justify-content: توکي د اصلي محور په اوږدو کې تنظیموي، د بېلګې په توګه center یا space-between
- align-items: توکي د بل محور په اوږدو کې تنظیموي
- gap: د توکو ترمنځ یو شان واټن ورکوي
- flex-wrap: توکو ته اجازه ورکوي چې کله واټن ختم شي نوې کرښې ته لاړ شي

لارښوونه: Flexbox د نیویګېشن بارونو، د تڼیو ډلو او د منځپانګې په منځ کې راوستلو لپاره ډېر ښه دی.`,
        },
        code: `.menu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.menu a {
  text-decoration: none;
  font-weight: bold;
}`,
        output: `Menu links spread across one row with even space between them, vertically centred, wrapping to a new line on narrow screens.`,
        exercise: {
          en: "Use Flexbox to centre a single box both horizontally and vertically inside its container.",
          ps: "د Flexbox په کارولو سره یو بکس د کانټینر دننه هم افقي او هم عمودي په منځ کې راولئ.",
        },
        answer: {
          en: "Set display: flex; justify-content: center; align-items: center; on the container.",
          ps: "په کانټینر کې display: flex; justify-content: center; align-items: center; ولیکئ.",
        },
      },
      {
        slug: "responsive-design",
        title: { en: "Responsive Design", ps: "ځواب ویونکی ډیزاین (Responsive Design)" },
        body: {
          en: `Responsive design makes a page look good on phones, tablets, and computers. It combines flexible layouts, images that scale with max-width: 100%, and media queries that apply different styles at different screen widths.

A media query checks a condition, such as a maximum width, and applies its rules only when the condition is true. A common approach is to design for mobile first, then add rules for wider screens.

Tip: always include the viewport meta tag in your HTML head, otherwise phones may zoom out and show a tiny page.`,
          ps: `ځواب ویونکی ډیزاین پاڼه په موبایلونو، ټابلیټونو او کمپیوټرونو کې ښه ښيي. دا انعطاف منونکي ډیزاینونه، هغه انځورونه چې د max-width: 100% سره اندازه بدلوي، او media queries سره یوځای کوي چې په بېلابېلو سکرین پراخوالیو کې بېلابېل سټایلونه پلي کوي.

Media query یو شرط ګوري، لکه اعظمي پراخوالی، او خپل قانونه یوازې هغه وخت پلي کوي چې شرط سم وي. یوه عامه لاره دا ده چې لومړی د موبایل لپاره ډیزاین وکړئ، بیا د پراخو سکرینونو لپاره قانونه ور زیات کړئ.

لارښوونه: تل د خپل HTML په head کې د viewport meta ټګ کېږدئ، که نه موبایلونه کېدای شي پاڼه کوچنۍ وښيي.`,
        },
        code: `.container {
  width: 100%;
  padding: 16px;
}
img {
  max-width: 100%;
  height: auto;
}
@media (min-width: 768px) {
  .container {
    width: 720px;
    margin: 0 auto;
  }
}`,
        output: `On a phone the container fills the screen width with padding and images never overflow. On screens 768 pixels wide or more, the container becomes 720 pixels wide and centred.`,
        exercise: {
          en: "Write a media query that makes headings smaller on screens up to 600px wide.",
          ps: "یو media query ولیکئ چې په هغو سکرینونو کې سرلیکونه کوچني کړي چې پراخوالی یې تر 600px پورې وي.",
        },
        answer: {
          en: "@media (max-width: 600px) { h1 { font-size: 24px; } }",
          ps: "@media (max-width: 600px) { h1 { font-size: 24px; } }",
        },
      },
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    tagline: {
      en: "Make web pages interactive and alive",
      ps: "وېب پاڼې تعاملي او ژوندۍ کړئ",
    },
    color: "#f7df1e",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "JavaScript Introduction", ps: "د JavaScript پېژندنه" },
        body: {
          en: `JavaScript is the programming language of the web browser. HTML builds the structure and CSS adds the style, but JavaScript adds behaviour: responding to clicks, validating forms, updating content without reloading, and much more.

You can run JavaScript inside a script element in an HTML page, in an external .js file, or directly in the browser console. The console.log function prints messages to the console, which is the first tool every beginner uses to see results.

Tip: open your browser developer tools and try small lines of code in the console; experimenting is the fastest way to learn.`,
          ps: `JavaScript د وېب براوزر د پروګرام کولو ژبه ده. HTML جوړښت جوړوي او CSS سټایل ورکوي، خو JavaScript چلند ور زیاتوي: کلیکونو ته ځواب ورکول، د فورمو کتل، پرته له بیا لوډولو منځپانګه تازه کول، او ډېر نور.

تاسو JavaScript د HTML پاڼې دننه په script عنصر کې، په بهرني .js فایل کې، یا مستقیم د براوزر په console کې چلولای شئ. د console.log فنکشن پیغامونه console ته چاپوي، او دا لومړۍ وسیله ده چې هر پیل کوونکی یې د پایلو لیدلو لپاره کاروي.

لارښوونه: د براوزر developer tools پرانیزئ او په console کې کوچنۍ کرښې وازمایئ؛ تجربه کول د زده کړې تر ټولو چټکه لاره ده.`,
        },
        code: `console.log("Hello from JavaScript!");
let academy = "ATAL CODE ACADEMY";
console.log("Welcome to " + academy);`,
        output: `Hello from JavaScript!
Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Print your name and your favourite subject to the console on two separate lines.",
          ps: "خپل نوم او خوښ مضمون په دوو جلا کرښو کې console ته چاپ کړئ.",
        },
        answer: {
          en: 'Use two console.log statements, for example console.log("Ahmad"); then console.log("Mathematics");',
          ps: 'دوه console.log جملې وکاروئ، د بېلګې په توګه console.log("Ahmad"); بیا console.log("Mathematics");',
        },
      },
      {
        slug: "variables",
        title: { en: "Variables", ps: "متغیرونه (Variables)" },
        body: {
          en: `A variable stores a value so you can use it later. In modern JavaScript you declare variables with let when the value may change, and const when it should stay the same. Avoid the older var keyword in new code.

Variable names should describe what they hold, start with a letter, underscore, or dollar sign, and cannot contain spaces. JavaScript is case-sensitive, so score and Score are two different variables.

Tip: use const by default and switch to let only when you know the value will change.`,
          ps: `Variable یو ارزښت ساتي ترڅو وروسته یې وکاروئ. په عصري JavaScript کې تاسو variable د let سره اعلان کړئ کله چې ارزښت بدلېدای شي، او د const سره کله چې باید هماغسې پاتې شي. په نوي کوډ کې له زړې var کلمې څخه ډډه وکړئ.

د variable نومونه باید تشریح کړي چې څه ساتي، په توري، underscore یا ډالر نښې پیل شي، او واټن ونه لري. JavaScript د لویو او کوچنیو تورو توپیر کوي، نو score او Score دوه بېلابېل variables دي.

لارښوونه: په عادي حالت کې const وکاروئ او یوازې هغه وخت let ته بدل شئ چې پوهېږئ ارزښت به بدل شي.`,
        },
        code: `const city = "Kabul";
let students = 25;
students = students + 5;
console.log(city);
console.log(students);`,
        output: `Kabul
30`,
        exercise: {
          en: "Declare a variable for your age, then increase it by 1 and print the new value.",
          ps: "د خپل عمر لپاره یو variable اعلان کړئ، بیا یې 1 زیات کړئ او نوی ارزښت چاپ کړئ.",
        },
        answer: {
          en: "let age = 20; age = age + 1; console.log(age); prints 21.",
          ps: "let age = 20; age = age + 1; console.log(age); به 21 چاپ کړي.",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه (Data Types)" },
        body: {
          en: `JavaScript values have types. The main ones you will meet first are:
- string: text in quotes, such as "Kabul"
- number: whole or decimal numbers, such as 42 or 3.14
- boolean: true or false
- undefined: a variable declared but not given a value yet
- null: an intentional empty value
- object: a collection of related values, including arrays

The typeof operator tells you the type of a value. JavaScript is dynamically typed, meaning a variable can hold a number now and a string later, so be careful when combining values.

Tip: adding a number and a string joins them as text, so "5" + 3 gives "53", not 8.`,
          ps: `د JavaScript ارزښتونه ډولونه لري. هغه اصلي ډولونه چې لومړی به ورسره مخ شئ دا دي:
- string: په کوټېشن کې متن، لکه "Kabul"
- number: بشپړې یا لسیزې شمېرې، لکه 42 یا 3.14
- boolean: true یا false
- undefined: هغه variable چې اعلان شوی خو لا ارزښت نه لري
- null: قصدي تش ارزښت
- object: د اړوندو ارزښتونو ټولګه، arrays هم پکې شامل دي

د typeof عمل کوونکی تاسو ته د ارزښت ډول وايي. JavaScript dynamically typed دی، یعنې variable اوس شمېره او وروسته string ساتلای شي، نو د ارزښتونو په یوځای کولو کې پام وکړئ.

لارښوونه: شمېره او string سره جمع کول هغوی د متن په توګه نښلوي، نو "5" + 3 به "53" ورکړي، نه 8.`,
        },
        code: `let name = "Maryam";
let score = 95.5;
let passed = true;
let nickname;
console.log(typeof name);
console.log(typeof score);
console.log(typeof passed);
console.log(typeof nickname);`,
        output: `string
number
boolean
undefined`,
        exercise: {
          en: "What does typeof return for the value false, and for the value 100?",
          ps: "د false ارزښت او د 100 ارزښت لپاره typeof څه راګرځوي؟",
        },
        answer: {
          en: "typeof false returns \"boolean\" and typeof 100 returns \"number\".",
          ps: "typeof false به \"boolean\" او typeof 100 به \"number\" راګرځوي.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه (Conditions)" },
        body: {
          en: `Conditions let your program make decisions. An if statement runs its block only when its condition is true; else if checks another condition, and else runs when none of the earlier conditions matched.

Comparison operators include === for strict equality, !== for not equal, and >, <, >=, <= for size comparisons. You can combine conditions with && (and), || (or), and ! (not).

Tip: prefer === over ==, because strict equality also checks the type and avoids surprising conversions.`,
          ps: `شرطونه ستاسو پروګرام ته اجازه ورکوي چې پرېکړې وکړي. د if جمله خپل بلاک یوازې هغه وخت چلوي چې شرط یې سم وي؛ else if بل شرط ګوري، او else هغه وخت چلېږي چې هېڅ مخکینی شرط سم نه وي.

د پرتله کولو عمل کوونکي دا دي: === د کلکې برابرۍ لپاره، !== د نابرابرۍ لپاره، او >، <، >=، <= د اندازې پرتله کولو لپاره. تاسو شرطونه د && (او)، || (یا) او ! (نه) سره یوځای کولای شئ.

لارښوونه: === پر == غوره کړئ، ځکه کلکه برابري ډول هم ګوري او له حیرانونکو بدلونونو څخه مخنیوی کوي.`,
        },
        code: `let marks = 78;
if (marks >= 90) {
  console.log("Excellent");
} else if (marks >= 60) {
  console.log("Passed");
} else {
  console.log("Keep practising");
}`,
        output: `Passed`,
        exercise: {
          en: "Write a condition that prints \"Adult\" when age is 18 or more, and \"Young\" otherwise.",
          ps: "یو شرط ولیکئ چې کله age 18 یا ډېر وي \"Adult\" چاپ کړي، او که نه \"Young\" چاپ کړي.",
        },
        answer: {
          en: 'if (age >= 18) { console.log("Adult"); } else { console.log("Young"); }',
          ps: 'if (age >= 18) { console.log("Adult"); } else { console.log("Young"); }',
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (Loops)" },
        body: {
          en: `Loops repeat work without copying code. A for loop is best when you know how many times to repeat: it has a starting value, a condition, and an update step. A while loop repeats as long as its condition stays true.

Loops are perfect for counting, processing every item in an array, and building totals. Use break to leave a loop early and continue to skip to the next round.

Tip: make sure the loop condition eventually becomes false, otherwise the loop runs forever and freezes the page.`,
          ps: `لوپونه کار تکراروي پرته له دې چې کوډ کاپي کړئ. د for لوپ هغه وخت تر ټولو ښه دی چې پوهېږئ څو ځله تکرار پکار دی: پیل ارزښت، شرط او د تازه کولو ګام لري. د while لوپ تر هغه وخته تکرارېږي چې شرط یې سم پاتې شي.

لوپونه د شمېرلو، په array کې د هر توکي د پروسس کولو او د مجموعو جوړولو لپاره ډېر ښه دي. د break په کارولو سره له لوپ څخه ژر ووځئ او د continue په کارولو سره بل پړاو ته لاړ شئ.

لارښوونه: ډاډ ترلاسه کړئ چې د لوپ شرط په پای کې ناسم شي، که نه لوپ به تل چلېږي او پاڼه به کنګل کړي.`,
        },
        code: `let total = 0;
for (let i = 1; i <= 5; i++) {
  total = total + i;
  console.log("Adding " + i + ", total is " + total);
}
console.log("Final total: " + total);`,
        output: `Adding 1, total is 1
Adding 2, total is 3
Adding 3, total is 6
Adding 4, total is 10
Adding 5, total is 15
Final total: 15`,
        exercise: {
          en: "Write a loop that prints the even numbers from 2 to 10.",
          ps: "یو لوپ ولیکئ چې له 2 څخه تر 10 پورې جفتې شمېرې چاپ کړي.",
        },
        answer: {
          en: "for (let i = 2; i <= 10; i += 2) { console.log(i); }",
          ps: "for (let i = 2; i <= 10; i += 2) { console.log(i); }",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions", ps: "فنکشنونه (Functions)" },
        body: {
          en: `A function is a reusable block of code that performs a task. You define it once with the function keyword, give it a name, and call it whenever you need it. Parameters let you pass values in, and return sends a value back.

Functions keep programs organised: each one should do one clear job, and its name should say what that job is. Arrow functions offer a shorter syntax and are common in modern code.

Tip: if you copy and paste the same lines more than twice, turn them into a function.`,
          ps: `فنکشن د کوډ یو بیا کارېدونکی بلاک دی چې یوه دنده ترسره کوي. تاسو یې یو ځل د function کلمې سره تعریف کړئ، نوم ورکړئ، او هر کله چې ورته اړتیا وي راوغواړئ. Parameters تاسو ته اجازه درکوي چې ارزښتونه ور دننه کړئ، او return ارزښت بېرته راګرځوي.

فنکشنونه پروګرامونه منظم ساتي: هر یو باید یوه روښانه دنده وکړي، او نوم یې باید ووايي چې هغه دنده څه ده. Arrow فنکشنونه لنډه بڼه وړاندې کوي او په عصري کوډ کې عام دي.

لارښوونه: که هماغه کرښې له دوو ځلو ډېر کاپي کوئ، هغوی په فنکشن بدلې کړئ.`,
        },
        code: `function greet(name) {
  return "Hello, " + name + "!";
}
const square = (n) => n * n;
console.log(greet("Fatima"));
console.log(square(6));`,
        output: `Hello, Fatima!
36`,
        exercise: {
          en: "Write a function that takes two numbers and returns their sum.",
          ps: "یو فنکشن ولیکئ چې دوې شمېرې واخلي او مجموعه یې راګرځوي.",
        },
        answer: {
          en: "function add(a, b) { return a + b; } then add(4, 5) returns 9.",
          ps: "function add(a, b) { return a + b; } بیا add(4, 5) به 9 راګرځوي.",
        },
      },
    ],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    tagline: {
      en: "JavaScript with types for safer code",
      ps: "JavaScript له ډولونو سره د خوندي کوډ لپاره",
    },
    color: "#3178c6",
    category: "web",
    lessons: [
      {
        slug: "introduction",
        title: { en: "TypeScript Introduction", ps: "د TypeScript پېژندنه" },
        body: {
          en: `TypeScript is a superset of JavaScript created by Microsoft. Every valid JavaScript program is also valid TypeScript, but TypeScript adds static types: you describe what kind of values your code expects, and the compiler checks them before the program runs.

This catches many mistakes early, such as passing text where a number belongs, and gives editors better autocomplete and refactoring tools. TypeScript code is compiled into plain JavaScript that browsers and Node.js can run.

Tip: you do not need to type everything; TypeScript can infer many types from the values you assign.`,
          ps: `TypeScript د JavaScript یوه پراخه بڼه ده چې Microsoft جوړه کړې ده. هر سم JavaScript پروګرام سم TypeScript هم دی، خو TypeScript ثابت ډولونه ور زیاتوي: تاسو تشریح کوئ چې کوډ مو کوم ډول ارزښتونه تمه کوي، او کمپایلر یې د پروګرام له چلېدو مخکې ګوري.

دا ډېرې تېروتنې ژر نیسي، لکه هلته متن ورکول چې شمېره پکار وي، او اېډیټرونو ته ښه autocomplete او د کوډ بدلولو وسایل ورکوي. د TypeScript کوډ په ساده JavaScript بدلېږي چې براوزرونه او Node.js یې چلولای شي.

لارښوونه: اړتیا نشته چې هر څه ته ډول ورکړئ؛ TypeScript ډېر ډولونه له هغو ارزښتونو څخه اټکل کولای شي چې تاسو یې ورکوئ.`,
        },
        code: `let course: string = "TypeScript Basics";
let lessons: number = 6;
console.log(course + " has " + lessons + " lessons.");`,
        output: `TypeScript Basics has 6 lessons.`,
        exercise: {
          en: "Declare a typed variable for a student's name and another for their score, then print both.",
          ps: "د زده کوونکي د نوم لپاره یو ډول لرونکی variable او د نمرو لپاره بل اعلان کړئ، بیا دواړه چاپ کړئ.",
        },
        answer: {
          en: 'let studentName: string = "Omar"; let score: number = 88; console.log(studentName, score);',
          ps: 'let studentName: string = "Omar"; let score: number = 88; console.log(studentName, score);',
        },
      },
      {
        slug: "types",
        title: { en: "Basic Types", ps: "اساسي ډولونه (Types)" },
        body: {
          en: `You add a type after a colon, as in let age: number. The basic types are string, number, and boolean. Arrays are written as string[] or number[], and a tuple fixes the type of each position, such as [string, number].

Union types allow more than one possibility, written with a vertical bar, such as string | number. The any type switches checking off, so use it rarely; unknown is safer when you truly do not know a value's type yet.

Tip: let inference do the work for simple variables, and write types explicitly for function inputs and outputs.`,
          ps: `تاسو ډول له کولون وروسته ور زیاتوئ، لکه let age: number. اساسي ډولونه string، number او boolean دي. Arrays د string[] یا number[] په بڼه لیکل کېږي، او tuple د هر ځای ډول ثابتوي، لکه [string, number].

Union ډولونه له یوه څخه ډېر امکانات مني، په عمودي کرښه لیکل کېږي، لکه string | number. د any ډول کتنه بندوي، نو لږ یې وکاروئ؛ unknown هغه وخت خوندي دی چې واقعاً د ارزښت ډول لا نه پېژنئ.

لارښوونه: ساده variables ته اجازه ورکړئ چې ډول یې اټکل شي، او د فنکشن د ننوتو او پایلو لپاره ډولونه په ښکاره ولیکئ.`,
        },
        code: `let topics: string[] = ["Types", "Interfaces", "Generics"];
let pair: [string, number] = ["Score", 95];
let id: string | number = 101;
id = "A-101";
console.log(topics[0]);
console.log(pair[0] + ": " + pair[1]);
console.log(id);`,
        output: `Types
Score: 95
A-101`,
        exercise: {
          en: "Declare an array of numbers called marks and a variable that can be a string or null.",
          ps: "د شمېرو یو array د marks په نوم اعلان کړئ او یو variable چې string یا null کېدای شي.",
        },
        answer: {
          en: "let marks: number[] = [80, 90]; let note: string | null = null;",
          ps: "let marks: number[] = [80, 90]; let note: string | null = null;",
        },
      },
      {
        slug: "interfaces",
        title: { en: "Interfaces", ps: "انټرفېسونه (Interfaces)" },
        body: {
          en: `An interface describes the shape of an object: which properties it must have and what types they hold. Once defined, you can use the interface as a type anywhere, and TypeScript checks that objects match the shape.

Properties can be optional with a question mark, and readonly properties cannot be changed after creation. Interfaces can also extend other interfaces to build bigger shapes from smaller ones.

Tip: name interfaces after the thing they describe, such as Student or Course, starting with a capital letter.`,
          ps: `Interface د یوه object بڼه تشریح کوي: کومې ځانګړتیاوې باید ولري او ډولونه یې څه دي. کله چې تعریف شي، تاسو interface هر ځای د ډول په توګه کارولای شئ، او TypeScript ګوري چې objects له بڼې سره سمون لري.

ځانګړتیاوې د پوښتنې نښې سره اختیاري کېدای شي، او readonly ځانګړتیاوې له جوړېدو وروسته نه بدلېږي. Interfaces نور interfaces هم پراخولای شي ترڅو له کوچنیو بڼو څخه لویې بڼې جوړې شي.

لارښوونه: interfaces ته د هغه شي نوم ورکړئ چې تشریح یې کوي، لکه Student یا Course، په لوی توري پیل شي.`,
        },
        code: `interface Student {
  readonly id: number;
  name: string;
  email?: string;
}
const student: Student = { id: 1, name: "Layla" };
console.log(student.id + " - " + student.name);`,
        output: `1 - Layla`,
        exercise: {
          en: "Define an interface Book with a title and pages, then create one book object.",
          ps: "یو interface د Book په نوم تعریف کړئ چې title او pages ولري، بیا یو کتاب object جوړ کړئ.",
        },
        answer: {
          en: 'interface Book { title: string; pages: number; } const book: Book = { title: "Java Guide", pages: 200 };',
          ps: 'interface Book { title: string; pages: number; } const book: Book = { title: "Java Guide", pages: 200 };',
        },
      },
      {
        slug: "functions",
        title: { en: "Typed Functions", ps: "ډول لرونکي فنکشنونه" },
        body: {
          en: `In TypeScript you type each parameter and the return value of a function. If a caller passes the wrong type, or the function returns the wrong type, the compiler reports an error before the code ever runs.

Parameters can be optional with a question mark, have default values, or collect extra arguments with rest syntax. A function that returns nothing uses the void return type.

Tip: always type the return value of important functions; it documents your intent and catches missing return statements.`,
          ps: `په TypeScript کې تاسو د فنکشن هر parameter او راګرځېدونکي ارزښت ته ډول ورکوئ. که بلونکی ناسم ډول ورکړي، یا فنکشن ناسم ډول راګرځوي، کمپایلر د کوډ له چلېدو مخکې تېروتنه ښيي.

Parameters د پوښتنې نښې سره اختیاري کېدای شي، عادي ارزښتونه لرلای شي، یا د rest بڼې سره اضافي ارزښتونه راټولولای شي. هغه فنکشن چې هېڅ نه راګرځوي د void ډول کاروي.

لارښوونه: د مهمو فنکشنونو راګرځېدونکي ارزښت ته تل ډول ورکړئ؛ دا ستاسو موخه روښانه کوي او ورک return جملې نیسي.`,
        },
        code: `function totalPrice(price: number, quantity: number = 1): number {
  return price * quantity;
}
function logMessage(message: string): void {
  console.log("Log: " + message);
}
console.log(totalPrice(250, 3));
console.log(totalPrice(250));
logMessage("Order ready");`,
        output: `750
250
Log: Order ready`,
        exercise: {
          en: "Write a typed function that takes a name string and returns a greeting string.",
          ps: "یو ډول لرونکی فنکشن ولیکئ چې د نوم string واخلي او د سلام string راګرځوي.",
        },
        answer: {
          en: 'function greet(name: string): string { return "Hello, " + name; }',
          ps: 'function greet(name: string): string { return "Hello, " + name; }',
        },
      },
      {
        slug: "classes",
        title: { en: "Classes", ps: "کلاسونه (Classes)" },
        body: {
          en: `Classes are blueprints for objects. TypeScript adds access modifiers to JavaScript classes: public members can be used anywhere, private members only inside the class, and protected members inside the class and its subclasses.

You declare properties with types, set them in the constructor, and add methods that work with the object's data. A class can also implement an interface, promising to provide certain properties and methods.

Tip: keep data private and expose methods to change it, so the object always stays in a valid state.`,
          ps: `کلاسونه د objects لپاره نقشې دي. TypeScript د JavaScript کلاسونو ته د لاسرسي بدلونکي ور زیاتوي: public غړي هر ځای کارېدای شي، private غړي یوازې د کلاس دننه، او protected غړي د کلاس او فرعي کلاسونو دننه.

تاسو ځانګړتیاوې له ډولونو سره اعلان کړئ، په constructor کې یې وټاکئ، او هغه مېتودونه ور زیات کړئ چې د object له معلوماتو سره کار کوي. کلاس یو interface هم پلي کولای شي، یعنې ژمنه کوي چې ځانګړې ځانګړتیاوې او مېتودونه به ورکړي.

لارښوونه: معلومات private وساتئ او د بدلولو لپاره یې مېتودونه ورکړئ، ترڅو object تل په سم حالت کې پاتې شي.`,
        },
        code: `class Course {
  private students: number = 0;
  constructor(public title: string) {}
  enrol(): void {
    this.students++;
  }
  summary(): string {
    return this.title + " has " + this.students + " students.";
  }
}
const java = new Course("Java");
java.enrol();
java.enrol();
console.log(java.summary());`,
        output: `Java has 2 students.`,
        exercise: {
          en: "Create a class Car with a public brand property and a method that returns a description.",
          ps: "یو کلاس Car جوړ کړئ چې public brand ځانګړتیا او یو مېتود ولري چې تشریح راګرځوي.",
        },
        answer: {
          en: 'class Car { constructor(public brand: string) {} describe(): string { return "This car is a " + this.brand; } }',
          ps: 'class Car { constructor(public brand: string) {} describe(): string { return "This car is a " + this.brand; } }',
        },
      },
      {
        slug: "generics",
        title: { en: "Generics", ps: "جنریکونه (Generics)" },
        body: {
          en: `Generics let you write code that works with many types while keeping type safety. A type parameter, usually written as T, acts as a placeholder that is filled in when the function or class is used.

For example, a function that returns the first item of an array should return a string for a string array and a number for a number array. Generics express exactly that relationship, which any cannot.

Tip: use a meaningful name like TItem when a single letter would be unclear to readers.`,
          ps: `Generics تاسو ته اجازه درکوي چې داسې کوډ ولیکئ چې له ډېرو ډولونو سره کار وکړي او بیا هم د ډول خوندیتوب وساتي. د ډول parameter، چې معمولاً T لیکل کېږي، د ځای نیونکي په توګه کار کوي او هغه وخت ډکېږي چې فنکشن یا کلاس وکارېږي.

د بېلګې په توګه، هغه فنکشن چې د array لومړی توکی راګرځوي باید د string array لپاره string او د number array لپاره number راګرځوي. Generics همدا اړیکه په دقیقه توګه بیانوي، کوم چې any یې نه شي کولای.

لارښوونه: که یو توری لوستونکو ته روښانه نه وي، معنا لرونکی نوم لکه TItem وکاروئ.`,
        },
        code: `function firstItem<T>(items: T[]): T {
  return items[0];
}
console.log(firstItem<string>(["HTML", "CSS", "JavaScript"]));
console.log(firstItem<number>([10, 20, 30]));`,
        output: `HTML
10`,
        exercise: {
          en: "Write a generic function that wraps a value in an array and returns it.",
          ps: "یو generic فنکشن ولیکئ چې ارزښت په array کې کېږدي او راګرځوي یې.",
        },
        answer: {
          en: "function wrap<T>(value: T): T[] { return [value]; } so wrap(5) returns [5].",
          ps: "function wrap<T>(value: T): T[] { return [value]; } نو wrap(5) به [5] راګرځوي.",
        },
      },
    ],
  },
  {
    slug: "python",
    name: "Python",
    tagline: {
      en: "A friendly language for many kinds of projects",
      ps: "د ډېرو ډولونو پروژو لپاره دوستانه ژبه",
    },
    color: "#3776ab",
    category: "programming",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Python Introduction", ps: "د Python پېژندنه" },
        body: {
          en: `Python is a popular programming language known for clear, readable code. It is used for websites, data analysis, automation, artificial intelligence, and teaching beginners, because its syntax is close to plain English.

Python programs are saved in .py files and run with the python command. Indentation is part of the language: blocks of code are grouped by consistent spaces instead of braces. The print function displays output on the screen.

Tip: install Python from python.org and try the interactive interpreter; typing one line at a time is a great way to explore.`,
          ps: `Python یوه مشهوره د پروګرام کولو ژبه ده چې د روښانه او لوستلو وړ کوډ لپاره پېژندل کېږي. دا د وېب پاڼو، معلوماتو شننې، اتومات کولو، مصنوعي ځیرکتیا او پیل کوونکو ته د ښوونې لپاره کارېږي، ځکه بڼه یې ساده انګلیسي ته نږدې ده.

د Python پروګرامونه په .py فایلونو کې خوندي کېږي او د python په امر چلېږي. Indentation د ژبې برخه ده: د کوډ بلاکونه د قوسونو پر ځای په یو شان واټنونو ډله کېږي. د print فنکشن پایله په سکرین ښيي.

لارښوونه: Python له python.org څخه نصب کړئ او تعاملي interpreter وازمایئ؛ یوه یوه کرښه لیکل د پلټنې ښه لاره ده.`,
        },
        code: `print("Hello from Python!")
print("Welcome to ATAL CODE ACADEMY")
print(2 + 3)`,
        output: `Hello from Python!
Welcome to ATAL CODE ACADEMY
5`,
        exercise: {
          en: "Print your name, your city, and the result of 10 multiplied by 4.",
          ps: "خپل نوم، خپل ښار، او د 10 او 4 د ضرب پایله چاپ کړئ.",
        },
        answer: {
          en: 'Use three print statements, for example print("Ahmad"), print("Herat"), and print(10 * 4).',
          ps: 'درې print جملې وکاروئ، د بېلګې په توګه print("Ahmad")، print("Herat") او print(10 * 4).',
        },
      },
      {
        slug: "variables",
        title: { en: "Variables", ps: "متغیرونه (Variables)" },
        body: {
          en: `A variable in Python is created the moment you assign a value to a name, using a single equals sign. You do not declare a type; Python works out the type from the value, and the same name can later hold a different type.

Names should be descriptive, use lowercase letters and underscores, and cannot start with a number. By convention, names written in capital letters, such as MAX_STUDENTS, signal values that should not change.

Tip: choose names that explain the value, like student_count instead of a single letter.`,
          ps: `په Python کې variable هغه وخت جوړېږي چې تاسو یوه نوم ته د یوه مساوي نښې په کارولو سره ارزښت ورکړئ. تاسو ډول نه اعلان کړئ؛ Python ډول له ارزښت څخه معلوموي، او هماغه نوم وروسته بل ډول هم ساتلای شي.

نومونه باید تشریحي وي، کوچني توري او underscores وکاروي، او په شمېره پیل نه شي. د رواج له مخې، په لویو تورو لیکل شوي نومونه، لکه MAX_STUDENTS، هغه ارزښتونه ښيي چې باید بدل نه شي.

لارښوونه: داسې نومونه وټاکئ چې ارزښت تشریح کړي، لکه student_count د یوه توري پر ځای.`,
        },
        code: `city = "Kandahar"
students = 40
students = students + 10
print(city)
print(students)`,
        output: `Kandahar
50`,
        exercise: {
          en: "Create variables for a book title and its price, then print both.",
          ps: "د کتاب د سرلیک او بیې لپاره variables جوړ کړئ، بیا دواړه چاپ کړئ.",
        },
        answer: {
          en: 'title = "Python Guide"; price = 300; print(title); print(price)',
          ps: 'title = "Python Guide"; price = 300; print(title); print(price)',
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه (Data Types)" },
        body: {
          en: `Python's common built-in types include:
- str: text, such as "Kabul"
- int: whole numbers, such as 42
- float: decimal numbers, such as 3.14
- bool: True or False
- list: an ordered, changeable collection, such as [1, 2, 3]
- dict: key and value pairs, such as {"name": "Sara"}
- None: the absence of a value

The type function tells you a value's type, and conversion functions like int, float, and str change values from one type to another.

Tip: input from the user always arrives as a string, so convert it with int or float before doing maths.`,
          ps: `د Python عام جوړ شوي ډولونه دا دي:
- str: متن، لکه "Kabul"
- int: بشپړې شمېرې، لکه 42
- float: لسیزې شمېرې، لکه 3.14
- bool: True یا False
- list: ترتیب شوې، بدلېدونکې ټولګه، لکه [1, 2, 3]
- dict: د کیلي او ارزښت جوړې، لکه {"name": "Sara"}
- None: د ارزښت نشتوالی

د type فنکشن تاسو ته د ارزښت ډول وايي، او د بدلولو فنکشنونه لکه int، float او str ارزښتونه له یوه ډول څخه بل ته بدلوي.

لارښوونه: له کارونکي څخه ننوت تل د string په توګه راځي، نو له حساب مخکې یې په int یا float بدل کړئ.`,
        },
        code: `name = "Sara"
age = 21
height = 1.65
is_student = True
print(type(name))
print(type(age))
print(type(height))
print(type(is_student))`,
        output: `<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>`,
        exercise: {
          en: "What type is the value 3.0, and how do you convert the string \"25\" to a number?",
          ps: "د 3.0 ارزښت کوم ډول دی، او \"25\" string څنګه په شمېره بدلوئ؟",
        },
        answer: {
          en: "3.0 is a float. Use int(\"25\") to get the number 25.",
          ps: "3.0 یو float دی. د int(\"25\") په کارولو سره شمېره 25 ترلاسه کړئ.",
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه (Conditions)" },
        body: {
          en: `Python makes decisions with if, elif, and else. Each condition ends with a colon, and the code that belongs to it is indented. Only the first matching branch runs.

Comparisons use == for equal, != for not equal, and >, <, >=, <= for size. Combine conditions with the words and, or, and not, which read almost like English sentences.

Tip: keep indentation consistent, usually four spaces; mixing tabs and spaces causes errors.`,
          ps: `Python د if، elif او else سره پرېکړې کوي. هر شرط په کولون ختمېږي، او هغه کوډ چې ورپورې اړه لري indented وي. یوازې لومړۍ سمه څانګه چلېږي.

پرتله کول د برابرۍ لپاره ==، د نابرابرۍ لپاره !=، او د اندازې لپاره >، <، >=، <= کاروي. شرطونه د and، or او not ټکو سره یوځای کړئ، چې نږدې د انګلیسي جملو په څېر لوستل کېږي.

لارښوونه: indentation یو شان وساتئ، معمولاً څلور واټنونه؛ د tabs او واټنونو ګډول تېروتنې رامنځته کوي.`,
        },
        code: `marks = 85
if marks >= 90:
    print("Excellent")
elif marks >= 60:
    print("Passed")
else:
    print("Keep practising")`,
        output: `Passed`,
        exercise: {
          en: "Write a condition that prints \"Hot\" if temperature is above 30, otherwise \"Pleasant\".",
          ps: "یو شرط ولیکئ چې که temperature له 30 څخه لوړ وي \"Hot\" چاپ کړي، که نه \"Pleasant\" چاپ کړي.",
        },
        answer: {
          en: 'if temperature > 30: print("Hot") else: print("Pleasant") with proper indentation.',
          ps: 'if temperature > 30: print("Hot") else: print("Pleasant") په سمه indentation سره.',
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (Loops)" },
        body: {
          en: `A for loop in Python walks through the items of a sequence, such as a list or a range of numbers. The range function generates numbers, so range(1, 6) gives 1, 2, 3, 4, 5. A while loop repeats while its condition is true.

Use break to stop a loop early and continue to skip the rest of the current round. Loops make it easy to total values, print every item, or repeat a task many times.

Tip: when you need both the position and the item, use enumerate instead of counting by hand.`,
          ps: `په Python کې for لوپ د یوې لړۍ په توکو تېرېږي، لکه list یا د شمېرو لړۍ. د range فنکشن شمېرې جوړوي، نو range(1, 6) به 1، 2، 3، 4، 5 ورکړي. د while لوپ تر هغه وخته تکرارېږي چې شرط یې سم وي.

د break په کارولو سره لوپ ژر ودروئ او د continue په کارولو سره د اوسني پړاو پاتې برخه پرېږدئ. لوپونه د ارزښتونو مجموعه، د هر توکي چاپول، یا د یوې دندې ډېر ځله تکرارول اسانه کوي.

لارښوونه: کله چې هم ځای او هم توکی پکار وي، د لاسي شمېرلو پر ځای enumerate وکاروئ.`,
        },
        code: `topics = ["Variables", "Conditions", "Loops"]
for topic in topics:
    print("Topic: " + topic)
total = 0
for number in range(1, 6):
    total += number
print("Total:", total)`,
        output: `Topic: Variables
Topic: Conditions
Topic: Loops
Total: 15`,
        exercise: {
          en: "Use a loop to print the numbers from 1 to 5, each on its own line.",
          ps: "یو لوپ وکاروئ چې له 1 څخه تر 5 پورې شمېرې چاپ کړي، هره په خپله کرښه کې.",
        },
        answer: {
          en: "for number in range(1, 6): print(number) with the print indented.",
          ps: "for number in range(1, 6): print(number) چې print indented وي.",
        },
      },
      {
        slug: "functions",
        title: { en: "Functions", ps: "فنکشنونه (Functions)" },
        body: {
          en: `You define a function with the def keyword, a name, and parameters in parentheses, followed by a colon. The indented body runs when you call the function, and return sends a value back to the caller.

Parameters can have default values, and you can pass arguments by name to make calls clearer. A short docstring at the top of the function explains what it does.

Tip: one function should do one job; small, well-named functions are easier to test and reuse.`,
          ps: `تاسو فنکشن د def کلمې، نوم او په قوسونو کې parameters سره تعریف کړئ، ورپسې کولون راځي. Indented بدن هغه وخت چلېږي چې فنکشن راوغواړئ، او return ارزښت بلونکي ته بېرته لېږي.

Parameters عادي ارزښتونه لرلای شي، او تاسو کولای شئ ارزښتونه په نوم ورکړئ ترڅو بلنې روښانه شي. د فنکشن په سر کې لنډ docstring تشریح کوي چې فنکشن څه کوي.

لارښوونه: یو فنکشن باید یوه دنده وکړي؛ کوچني او ښه نوم لرونکي فنکشنونه په اسانۍ ازمایل او بیا کارېږي.`,
        },
        code: `def greet(name, greeting="Hello"):
    return greeting + ", " + name + "!"

def square(number):
    return number * number

print(greet("Zahra"))
print(greet("Bilal", greeting="Welcome"))
print(square(7))`,
        output: `Hello, Zahra!
Welcome, Bilal!
49`,
        exercise: {
          en: "Write a function that takes a price and returns it with 10 percent added.",
          ps: "یو فنکشن ولیکئ چې بیه واخلي او 10 سلنه ور زیاته کړي او راګرځوي یې.",
        },
        answer: {
          en: "def with_tax(price): return price * 1.10, so with_tax(200) returns 220.0.",
          ps: "def with_tax(price): return price * 1.10، نو with_tax(200) به 220.0 راګرځوي.",
        },
      },
    ],
  },
  {
    slug: "java",
    name: "Java",
    tagline: {
      en: "A strong language for apps and systems",
      ps: "د اپونو او سیسټمونو لپاره پیاوړې ژبه",
    },
    color: "#ed8b00",
    category: "programming",
    lessons: [
      {
        slug: "introduction",
        title: { en: "Java Introduction", ps: "د Java پېژندنه" },
        body: {
          en: `Java is a widely used programming language for Android apps, business systems, and large web services. Its motto is "write once, run anywhere": Java code is compiled into bytecode that runs on the Java Virtual Machine, so the same program works on many operating systems.

Java is object-oriented, meaning programs are built from classes and objects. Every Java program starts running from a main method inside a class, and statements end with a semicolon.

Tip: install a JDK (Java Development Kit) so you can compile with javac and run with java from the terminal.`,
          ps: `Java یوه په پراخه توګه کارېدونکې د پروګرام کولو ژبه ده چې د Android اپونو، سوداګریزو سیسټمونو او لویو وېب خدمتونو لپاره کارېږي. شعار یې "یو ځل ولیکه، هر ځای یې وچلوه" دی: د Java کوډ په bytecode بدلېږي چې په Java Virtual Machine چلېږي، نو هماغه پروګرام په ډېرو عملیاتي سیسټمونو کار کوي.

Java object-oriented ده، یعنې پروګرامونه له کلاسونو او objects څخه جوړېږي. هر Java پروګرام د کلاس دننه له main مېتود څخه چلېدل پیلوي، او جملې په semicolon ختمېږي.

لارښوونه: یو JDK (Java Development Kit) نصب کړئ ترڅو له ټرمینل څخه په javac کمپایل او په java چلول وکړئ.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java!");
        System.out.println("Welcome to ATAL CODE ACADEMY");
    }
}`,
        output: `Hello from Java!
Welcome to ATAL CODE ACADEMY`,
        exercise: {
          en: "Modify the program to print your name and the name of your school on two lines.",
          ps: "پروګرام بدل کړئ چې ستاسو نوم او ستاسو د ښوونځي نوم په دوو کرښو کې چاپ کړي.",
        },
        answer: {
          en: "Add two System.out.println statements inside main, each with its own text in quotes and a semicolon at the end.",
          ps: "د main دننه دوې System.out.println جملې ور زیاتې کړئ، هره یې خپل متن په کوټېشن کې او په پای کې semicolon ولري.",
        },
      },
      {
        slug: "syntax",
        title: { en: "Java Syntax", ps: "د Java بڼه (Syntax)" },
        body: {
          en: `A Java file contains a class, and the file name must match the public class name. Code blocks are wrapped in curly braces, every statement ends with a semicolon, and Java is case-sensitive: Main and main are different names.

Comments explain code to readers. Use two slashes for a single-line comment and slash-star pairs for longer comments. The compiler ignores comments completely.

Tip: indent code inside braces consistently; most editors can format Java code automatically.`,
          ps: `د Java فایل یو کلاس لري، او د فایل نوم باید د public کلاس له نوم سره سمون ولري. د کوډ بلاکونه په غټو قوسونو کې رانغاړل کېږي، هره جمله په semicolon ختمېږي، او Java د لویو او کوچنیو تورو توپیر کوي: Main او main بېلابېل نومونه دي.

Comments لوستونکو ته کوډ تشریح کوي. د یوې کرښې comment لپاره دوه سلېشونه او د اوږدو comments لپاره سلېش-ستوری جوړې وکاروئ. کمپایلر comments په بشپړه توګه له پامه غورځوي.

لارښوونه: د قوسونو دننه کوډ په یو شان ډول indent کړئ؛ ډېری اېډیټرونه د Java کوډ په خپله بڼه ورکولای شي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        // This line prints a message
        System.out.println("Syntax matters in Java.");
        /* A longer comment
           can span lines. */
        System.out.println("Semicolons end statements.");
    }
}`,
        output: `Syntax matters in Java.
Semicolons end statements.`,
        exercise: {
          en: "What happens if you forget the semicolon at the end of a statement in Java?",
          ps: "که په Java کې د جملې په پای کې semicolon هېر کړئ څه پېښېږي؟",
        },
        answer: {
          en: "The compiler reports an error and the program does not compile until you add the semicolon.",
          ps: "کمپایلر تېروتنه ښيي او پروګرام تر هغه وخته نه کمپایل کېږي چې semicolon ور زیات کړئ.",
        },
      },
      {
        slug: "variables",
        title: { en: "Variables", ps: "متغیرونه (Variables)" },
        body: {
          en: `In Java every variable has a declared type. Common types are int for whole numbers, double for decimal numbers, boolean for true or false, char for a single character, and String for text.

You declare a variable by writing its type, a name, and optionally an initial value. Use final for values that must never change, like constants. Names usually start with a lowercase letter and use camelCase for multiple words.

Tip: declare variables close to where you first use them, and give them clear names.`,
          ps: `په Java کې هر variable اعلان شوی ډول لري. عام ډولونه دا دي: int د بشپړو شمېرو لپاره، double د لسیزو شمېرو لپاره، boolean د true یا false لپاره، char د یوه توري لپاره، او String د متن لپاره.

تاسو variable د ډول، نوم او په اختیاري توګه د پیل ارزښت په لیکلو سره اعلان کړئ. د هغو ارزښتونو لپاره final وکاروئ چې هېڅکله باید بدل نه شي، لکه ثابت ارزښتونه. نومونه معمولاً په کوچني توري پیلېږي او د څو ټکو لپاره camelCase کاروي.

لارښوونه: variables هلته نږدې اعلان کړئ چې لومړی یې کاروئ، او روښانه نومونه ورکړئ.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        String city = "Mazar-i-Sharif";
        int students = 60;
        double average = 87.5;
        boolean open = true;
        final int MAX_STUDENTS = 100;
        System.out.println(city);
        System.out.println(students);
        System.out.println(average);
        System.out.println(open);
        System.out.println(MAX_STUDENTS);
    }
}`,
        output: `Mazar-i-Sharif
60
87.5
true
100`,
        exercise: {
          en: "Declare variables for your name, your age, and your height, then print them.",
          ps: "د خپل نوم، عمر او قد لپاره variables اعلان کړئ، بیا یې چاپ کړئ.",
        },
        answer: {
          en: 'String name = "Yusuf"; int age = 19; double height = 1.72; then print each with System.out.println.',
          ps: 'String name = "Yusuf"; int age = 19; double height = 1.72; بیا هر یو په System.out.println چاپ کړئ.',
        },
      },
      {
        slug: "conditions",
        title: { en: "Conditions", ps: "شرطونه (Conditions)" },
        body: {
          en: `Java uses if, else if, and else to make decisions. The condition goes in parentheses and must be a boolean value; unlike some languages, a number cannot be used as a condition.

Compare numbers with ==, !=, >, <, >=, and <=. For text, use the equals method instead of ==, because == compares object references rather than the characters. Combine conditions with &&, ||, and !.

Tip: when comparing a string with a fixed value, write the fixed value first, such as "yes".equals(answer), to avoid errors if answer is null.`,
          ps: `Java د پرېکړو لپاره if، else if او else کاروي. شرط په قوسونو کې ځي او باید boolean ارزښت وي؛ د ځینو ژبو برعکس، شمېره د شرط په توګه نه شي کارېدای.

شمېرې په ==، !=، >، <، >= او <= سره پرتله کړئ. د متن لپاره د == پر ځای د equals مېتود وکاروئ، ځکه == د تورو پر ځای د object حوالې پرتله کوي. شرطونه د &&، || او ! سره یوځای کړئ.

لارښوونه: کله چې string له ثابت ارزښت سره پرتله کوئ، ثابت ارزښت لومړی ولیکئ، لکه "yes".equals(answer)، ترڅو که answer null وي له تېروتنې څخه مخنیوی وشي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int marks = 72;
        String result;
        if (marks >= 90) {
            result = "Excellent";
        } else if (marks >= 60) {
            result = "Passed";
        } else {
            result = "Keep practising";
        }
        System.out.println(result);
    }
}`,
        output: `Passed`,
        exercise: {
          en: "Write a condition that prints \"Even\" if a number variable n is divisible by 2, otherwise \"Odd\".",
          ps: "یو شرط ولیکئ چې که د شمېرې variable n په 2 وېشل کېږي \"Even\" چاپ کړي، که نه \"Odd\" چاپ کړي.",
        },
        answer: {
          en: 'if (n % 2 == 0) { System.out.println("Even"); } else { System.out.println("Odd"); }',
          ps: 'if (n % 2 == 0) { System.out.println("Even"); } else { System.out.println("Odd"); }',
        },
      },
      {
        slug: "loops",
        title: { en: "Loops", ps: "لوپونه (Loops)" },
        body: {
          en: `Java offers for, while, and do-while loops. A for loop packs its start, condition, and update into one line, which suits counting. A while loop checks its condition before each round, and do-while always runs at least once.

The enhanced for loop, written with a colon, visits every element of an array or collection without managing an index. Use break to exit early and continue to skip to the next round.

Tip: double-check loop boundaries; using <= instead of < is a very common source of off-by-one errors.`,
          ps: `Java د for، while او do-while لوپونه لري. د for لوپ خپل پیل، شرط او تازه کول په یوه کرښه کې راټولوي، چې د شمېرلو لپاره مناسب دی. د while لوپ له هر پړاو مخکې خپل شرط ګوري، او do-while تل لږ تر لږه یو ځل چلېږي.

پراخ شوی for لوپ، چې په کولون لیکل کېږي، د array یا ټولګې هر توکي ته ځي پرته له دې چې index سمبال کړئ. د break په کارولو سره ژر ووځئ او د continue په کارولو سره بل پړاو ته لاړ شئ.

لارښوونه: د لوپ پولې بیا وګورئ؛ د < پر ځای <= کارول د یوې شمېرې د تېروتنې ډېره عامه سرچینه ده.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int total = 0;
        for (int i = 1; i <= 5; i++) {
            total += i;
        }
        System.out.println("Total: " + total);
        String[] topics = {"Variables", "Conditions", "Loops"};
        for (String topic : topics) {
            System.out.println("Topic: " + topic);
        }
    }
}`,
        output: `Total: 15
Topic: Variables
Topic: Conditions
Topic: Loops`,
        exercise: {
          en: "Write a while loop that prints the numbers from 5 down to 1.",
          ps: "یو while لوپ ولیکئ چې شمېرې له 5 څخه تر 1 پورې ښکته چاپ کړي.",
        },
        answer: {
          en: "int i = 5; while (i >= 1) { System.out.println(i); i--; }",
          ps: "int i = 5; while (i >= 1) { System.out.println(i); i--; }",
        },
      },
      {
        slug: "methods",
        title: { en: "Methods", ps: "مېتودونه (Methods)" },
        body: {
          en: `A method is a named block of code inside a class that performs a task. Its declaration states the return type, the name, and the parameters it accepts. A method that returns nothing uses void.

Methods can be overloaded: several methods may share a name if their parameter lists differ. Static methods belong to the class itself and can be called without creating an object, which is why main is static.

Tip: keep each method focused on one job and name it with a verb, such as calculateTotal or printReport.`,
          ps: `مېتود د کلاس دننه د کوډ یو نومول شوی بلاک دی چې یوه دنده ترسره کوي. اعلان یې راګرځېدونکی ډول، نوم او هغه parameters بیانوي چې مني یې. هغه مېتود چې هېڅ نه راګرځوي void کاروي.

مېتودونه overloaded کېدای شي: څو مېتودونه یو نوم شریکولای شي که د parameters لېستونه یې بېلابېل وي. Static مېتودونه په خپله کلاس پورې اړه لري او پرته له object جوړولو بلل کېدای شي، همدا لامل دی چې main static دی.

لارښوونه: هر مېتود په یوه دنده متمرکز وساتئ او په فعل یې نوم کړئ، لکه calculateTotal یا printReport.`,
        },
        code: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }
    static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }
    public static void main(String[] args) {
        greet("Hana");
        System.out.println(add(12, 30));
    }
}`,
        output: `Hello, Hana!
42`,
        exercise: {
          en: "Write a static method that takes an int and returns its square, then call it from main.",
          ps: "یو static مېتود ولیکئ چې int واخلي او مربع یې راګرځوي، بیا یې له main څخه راوغواړئ.",
        },
        answer: {
          en: "static int square(int n) { return n * n; } and in main: System.out.println(square(9)); prints 81.",
          ps: "static int square(int n) { return n * n; } او په main کې: System.out.println(square(9)); به 81 چاپ کړي.",
        },
      },
    ],
  },
];
