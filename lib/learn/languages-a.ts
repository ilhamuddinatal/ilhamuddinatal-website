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
      {
        slug: "comments",
        title: { en: "HTML Comments", ps: "د HTML تبصرې (Comments)" },
        body: {
          en: `Comments let you leave notes inside your code that browsers ignore completely. Anything written between the opening comment marker and the closing marker never appears on the page. Developers use comments to explain sections, mark work that still needs attention, or temporarily hide code while testing.

- Use comments to label big sections of a long page
- Never put passwords or private notes in comments, because anyone can view the page source
- Keep comments short and update them when the code changes`,
          ps: `تبصرې تاسو ته اجازه درکوي چې په کوډ کې یادښتونه پرېږدئ چې براوزر یې په بشپړه توګه له پامه غورځوي. هر هغه څه چې د تبصرې د پیل او پای نښو ترمنځ لیکل شوي وي هېڅکله په پاڼه کې نه ښکاري. پراختیا ورکوونکي تبصرې د برخو تشریح کولو، نیمګړو کارونو نښه کولو، یا د ازموینې پر مهال د کوډ لنډمهاله پټولو لپاره کاروي.

- په اوږده پاڼه کې د لویو برخو نښه کولو لپاره تبصرې وکاروئ
- هېڅکله پاسورډ یا شخصي یادښت په تبصره کې مه اچوئ، ځکه هر څوک د پاڼې سرچینه لیدلای شي
- تبصرې لنډې وساتئ او کله چې کوډ بدلېږي، تبصره هم تازه کړئ`,
        },
        code: `<!-- Page header starts here -->
<h1>Our Courses</h1>
<!-- TODO: add the price list later -->
<p>Java, Python and Web Design.</p>`,
        output: `A heading "Our Courses" and a paragraph. The two comment lines are invisible to visitors.`,
        exercise: {
          en: "Add a comment above a heading explaining what the section below it contains.",
          ps: "د سرلیک پورته یوه تبصره ولیکئ چې تشریح کړي لاندې برخه څه لري.",
        },
        answer: {
          en: "Write the note between the comment markers, for example: <!-- About our teachers --> above the heading.",
          ps: "یادښت د تبصرې نښو ترمنځ ولیکئ، د بېلګې په توګه: <!-- About our teachers --> د سرلیک پورته.",
        },
      },
      {
        slug: "text-formatting",
        title: { en: "Text Formatting", ps: "د متن بڼه (Text Formatting)" },
        body: {
          en: `HTML has elements that give text special meaning and appearance. The strong element marks important text and usually shows it bold, while em marks emphasised text shown in italic. Other useful elements are mark for highlighted text, small for fine print, del for deleted text, and ins for inserted text.

Choose elements by meaning, not only by looks. Screen readers announce strong and em differently, which helps visitors who cannot see the styling. For pure decoration, CSS is the better tool.`,
          ps: `HTML داسې عناصر لري چې متن ته ځانګړې معنا او بڼه ورکوي. د strong عنصر مهم متن نښه کوي او معمولاً یې غټ ښيي، او em ټینګار شوی متن نښه کوي چې کږ ښکاري. نور ګټور عناصر mark د روښانه شوي متن لپاره، small د کوچنیو لیکونو لپاره، del د حذف شوي متن لپاره او ins د زیات شوي متن لپاره دي.

عناصر د معنا له مخې وټاکئ، نه یوازې د بڼې له مخې. سکرین لوستونکي strong او em په بېل ډول اعلانوي، چې هغو لیدونکو سره مرسته کوي چې سټایل نه شي لیدلای. د یوازې ښکلا لپاره CSS غوره وسیله ده.`,
        },
        code: `<p>Registration is <strong>open</strong> until Friday.</p>
<p>Please read <em>all</em> the instructions.</p>
<p>The exam is on <mark>Monday</mark> morning.</p>
<p>Old price: <del>500</del> New price: <ins>350</ins></p>`,
        output: `Four paragraphs: "open" in bold, "all" in italic, "Monday" highlighted in yellow, and 500 crossed out next to an underlined 350.`,
        exercise: {
          en: "Write a sentence where the most important word is strong and one word is highlighted with mark.",
          ps: "یوه جمله ولیکئ چې تر ټولو مهم ټکی یې strong وي او یو ټکی یې په mark روښانه شوی وي.",
        },
        answer: {
          en: "Wrap the important word in strong tags and the highlighted word in mark tags inside one p element.",
          ps: "مهم ټکی د strong ټګونو او روښانه ټکی د mark ټګونو دننه کېږدئ، دواړه د یوه p دننه.",
        },
      },
      {
        slug: "quotations-citations",
        title: { en: "Quotations and Citations", ps: "نقل قولونه او سرچینې" },
        body: {
          en: `When you quote someone, HTML gives you elements that describe the quotation correctly. A short inline quote goes inside q, and browsers usually add quotation marks around it automatically. A longer quotation that stands on its own uses blockquote, and cite names the title of a creative work such as a book or a course.

The abbr element explains abbreviations: write the full meaning in its title attribute and visitors see it when they hover. Using these elements makes your page clearer for readers, search engines, and assistive tools.`,
          ps: `کله چې د چا خبره نقل کوئ، HTML تاسو ته داسې عناصر درکوي چې نقل قول په سمه توګه تشریح کوي. لنډ نقل قول د q دننه ځي او براوزر معمولاً ورته په خپله د نقل نښې ورکوي. اوږد نقل قول چې جلا ولاړ وي blockquote کاروي، او cite د یوه تخلیقي اثر لکه کتاب یا کورس نوم ښيي.

د abbr عنصر لنډ نومونه تشریح کوي: بشپړه معنا یې په title attribute کې ولیکئ او لیدونکي یې د موږک په درولو سره ویني. د دې عناصرو کارول ستاسو پاڼه لوستونکو، د لټون انجنونو او مرستندویه وسیلو ته روښانه کوي.`,
        },
        code: `<p>Our teacher always says <q>practice a little every day</q>.</p>
<blockquote>
  <p>Learning to code is learning to solve problems step by step.</p>
</blockquote>
<p>We study from the book <cite>Java Basics</cite>.</p>
<p><abbr title="HyperText Markup Language">HTML</abbr> builds web pages.</p>`,
        output: `A sentence with the quote in quotation marks, an indented block quote, the book title in italic, and HTML with a tooltip explaining the abbreviation.`,
        exercise: {
          en: "Quote a short saying from a teacher using the q element inside a paragraph.",
          ps: "د ښوونکي یوه لنډه وینا د q عنصر په کارولو سره د پراګراف دننه نقل کړئ.",
        },
        answer: {
          en: "Put the saying between q tags inside a p element; the browser adds the quotation marks for you.",
          ps: "وینا د p عنصر دننه د q ټګونو ترمنځ کېږدئ؛ براوزر درته د نقل نښې په خپله ورکوي.",
        },
      },
      {
        slug: "colors",
        title: { en: "HTML Colors", ps: "د HTML رنګونه" },
        body: {
          en: `Colours on the web can be written in several ways. The simplest is a colour name such as tomato or steelblue, and HTML recognises more than a hundred of these names. Designers more often use a hex value like #0b3d91, where pairs of characters describe how much red, green, and blue to mix.

You can also write rgb(11, 61, 145) with numbers from 0 to 255, or rgba to add transparency. In modern pages colours are normally set with CSS, but understanding these formats helps you read and write CSS confidently.`,
          ps: `په وېب کې رنګونه په څو لارو لیکل کېدای شي. تر ټولو ساده یې د رنګ نوم دی لکه tomato یا steelblue، او HTML له سلو څخه ډېر داسې نومونه پېژني. ډیزاینران ډېر ځله hex ارزښت کاروي لکه #0b3d91، چېرې چې د تورو جوړې ښيي چې څومره سور، شین او آبي سره ګډ شي.

تاسو rgb(11, 61, 145) هم لیکلای شئ چې شمېرې یې له 0 تر 255 پورې وي، یا rgba د شفافیت لپاره. په عصري پاڼو کې رنګونه معمولاً په CSS کې ټاکل کېږي، خو د دې بڼو پوهېدل تاسو سره مرسته کوي چې CSS په ډاډ سره ولولئ او ولیکئ.`,
        },
        code: `<h2 style="color: tomato;">Course News</h2>
<p style="color: #0b3d91;">This text uses a hex colour.</p>
<p style="background-color: rgb(255, 243, 205);">A soft yellow background.</p>
<p style="color: rgba(0, 0, 0, 0.6);">Half-transparent black text.</p>`,
        output: `A tomato-red heading, dark blue text, a paragraph on a pale yellow background, and grey-looking semi-transparent text.`,
        exercise: {
          en: "Make a heading dark green using a hex value instead of a colour name.",
          ps: "سرلیک د رنګ نوم پر ځای د hex ارزښت په کارولو سره تیاره شین کړئ.",
        },
        answer: {
          en: "Use style=\"color: #006400;\" on the heading element.",
          ps: "په سرلیک عنصر کې style=\"color: #006400;\" وکاروئ.",
        },
      },
      {
        slug: "inline-styles",
        title: { en: "Inline Styles", ps: "دننه سټایلونه (Inline Styles)" },
        body: {
          en: `The style attribute lets you apply CSS directly to one element. Inside it you write property and value pairs separated by semicolons, for example color for text colour, font-size for size, and text-align for alignment. The browser applies these rules only to that single element.

Inline styles are handy for a quick test, but they become hard to manage when a site grows, because changing a colour means editing every element. For real projects, put styles in a CSS file and keep HTML focused on structure.`,
          ps: `د style attribute تاسو ته اجازه درکوي چې CSS مستقیماً په یوه عنصر پلي کړئ. دننه یې تاسو د ځانګړتیا او ارزښت جوړې لیکئ چې په سیمیکولون جلا شوي وي، د بېلګې په توګه color د متن رنګ لپاره، font-size د اندازې لپاره او text-align د برابرولو لپاره. براوزر دا قانونه یوازې په هماغه یوه عنصر پلي کوي.

دننه سټایلونه د چټکې ازموینې لپاره ګټور دي، خو کله چې سایټ لویېږي سمبالول یې ستونزمن کېږي، ځکه د رنګ بدلول یعنې هر عنصر بدلول. د اصلي پروژو لپاره سټایلونه په CSS فایل کې کېږدئ او HTML په جوړښت متمرکز وساتئ.`,
        },
        code: `<h1 style="color: navy; text-align: center;">ATAL CODE ACADEMY</h1>
<p style="font-size: 20px;">Learn programming in Pashto.</p>
<p style="background-color: #e8f4ff; padding: 10px;">New classes start soon.</p>`,
        output: `A centred navy heading, a larger paragraph, and a paragraph inside a light blue padded box.`,
        exercise: {
          en: "Centre a paragraph and make its text purple using the style attribute.",
          ps: "یو پراګراف په منځ کې راولئ او متن یې د style attribute په کارولو سره ارغواني کړئ.",
        },
        answer: {
          en: "Add style=\"text-align: center; color: purple;\" to the p element.",
          ps: "د p عنصر ته style=\"text-align: center; color: purple;\" ور اضافه کړئ.",
        },
      },
      {
        slug: "bookmarks",
        title: { en: "Bookmarks and Anchor Links", ps: "د پاڼې دننه لینکونه (Bookmarks)" },
        body: {
          en: `On a long page, visitors appreciate links that jump straight to a section. First give the target section an id, then create a link whose href is a hash followed by that id. When the link is clicked, the browser scrolls to the matching element.

This technique powers tables of contents, FAQ pages, and "back to top" links. Remember that each id must be unique on the page, otherwise the browser may jump to the wrong place.`,
          ps: `په اوږده پاڼه کې لیدونکي هغه لینکونه خوښوي چې مستقیماً یوې برخې ته ځي. لومړی هدف برخې ته id ورکړئ، بیا داسې لینک جوړ کړئ چې href یې hash او ورپسې هماغه id وي. کله چې په لینک کلیک وشي، براوزر هماغه عنصر ته ځي.

دا تخنیک د منځپانګې لېستونو، د پوښتنو پاڼو او «پورته ته ستنېدل» لینکونو لپاره کارېږي. په یاد ولرئ چې هر id باید په پاڼه کې ځانګړی وي، که نه براوزر ښايي ناسم ځای ته لاړ شي.`,
        },
        code: `<a href="#fees">Jump to course fees</a>
<h2 id="about">About the course</h2>
<p>We teach Java from zero.</p>
<h2 id="fees">Course fees</h2>
<p>The first lesson is free.</p>
<a href="#about">Back to about</a>`,
        output: `Clicking "Jump to course fees" scrolls the page down to the fees heading; the last link scrolls back up.`,
        exercise: {
          en: "Create a link at the bottom of a page that jumps back to the main heading.",
          ps: "د پاڼې په پای کې داسې لینک جوړ کړئ چې بېرته اصلي سرلیک ته لاړ شي.",
        },
        answer: {
          en: "Give the heading id=\"top\" and add <a href=\"#top\">Back to top</a> at the bottom.",
          ps: "سرلیک ته id=\"top\" ورکړئ او په پای کې <a href=\"#top\">Back to top</a> ور اضافه کړئ.",
        },
      },
      {
        slug: "head-and-meta",
        title: { en: "The Head and Meta Tags", ps: "Head او Meta ټګونه" },
        body: {
          en: `The head element holds information about the page rather than content visitors read. Inside it, title sets the text shown in the browser tab and in search results. Meta elements describe details such as the character encoding, a short page description, and how the page should scale on phones.

The viewport meta tag is essential for mobile design: without it, phones shrink your page like a desktop site. The description meta tag often becomes the summary text under your link in search results, so write it carefully.`,
          ps: `د head عنصر د پاڼې په اړه معلومات ساتي، نه هغه منځپانګه چې لیدونکي یې لولي. دننه یې title هغه متن ټاکي چې د براوزر په ټب او د لټون په پایلو کې ښکاري. Meta عناصر جزئیات تشریح کوي لکه د تورو کوډ کول، د پاڼې لنډه تشریح، او دا چې پاڼه په موبایل کې څنګه ښکاره شي.

د viewport meta ټګ د موبایل ډیزاین لپاره اړین دی: پرته له دې، موبایلونه ستاسو پاڼه د ډیسکټاپ سایټ په څېر کوچنۍ کوي. د description meta ټګ اکثراً د لټون په پایلو کې ستاسو د لینک لاندې لنډیز کېږي، نو په احتیاط یې ولیکئ.`,
        },
        code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Learn Java and web design in Pashto at ATAL CODE ACADEMY.">
  <title>ATAL CODE ACADEMY - Learn Programming</title>
</head>`,
        output: `The browser tab shows the title, phones display the page at a readable size, and search engines can use the description as a summary.`,
        exercise: {
          en: "Write a description meta tag for a page about your Java course in one sentence.",
          ps: "د خپل Java کورس پاڼې لپاره په یوه جمله کې description meta ټګ ولیکئ.",
        },
        answer: {
          en: "Use <meta name=\"description\" content=\"...\"> with a clear one-sentence summary of the course inside content.",
          ps: "<meta name=\"description\" content=\"...\"> وکاروئ چې content یې د کورس روښانه یوې جملې لنډیز وي.",
        },
      },
      {
        slug: "favicon",
        title: { en: "Favicons", ps: "Favicon (د پاڼې نښه)" },
        body: {
          en: `A favicon is the small icon shown in the browser tab next to the page title. It also appears in bookmarks and on phone home screens, so it helps visitors recognise your site quickly. You add it with a link element inside the head, pointing to an image file.

PNG or ICO files work well, and a square image of at least 32 by 32 pixels stays sharp. Keep the design very simple: a single letter or symbol reads better than a detailed picture at such a small size.`,
          ps: `Favicon هغه کوچنۍ نښه ده چې د براوزر په ټب کې د پاڼې د سرلیک څنګ ته ښکاري. دا په بک مارکونو او د موبایل په اصلي سکرین کې هم راځي، نو لیدونکو سره مرسته کوي چې ستاسو سایټ ژر وپېژني. تاسو یې د head دننه د link عنصر سره اضافه کوئ چې د انځور فایل ته اشاره کوي.

PNG یا ICO فایلونه ښه کار کوي، او لږ تر لږه 32 په 32 پکسل مربع انځور روښانه پاتې کېږي. ډیزاین ډېر ساده وساتئ: یو توری یا نښه په دومره کوچنۍ اندازه کې تر تفصیلي انځور ښه لوستل کېږي.`,
        },
        code: `<head>
  <title>ATAL CODE ACADEMY</title>
  <link rel="icon" type="image/png" href="favicon.png">
</head>`,
        output: `A small academy icon appears in the browser tab beside the title "ATAL CODE ACADEMY".`,
        exercise: {
          en: "Add a favicon named logo.png to a page.",
          ps: "یوې پاڼې ته logo.png نومې favicon ور اضافه کړئ.",
        },
        answer: {
          en: "Put <link rel=\"icon\" type=\"image/png\" href=\"logo.png\"> inside the head element.",
          ps: "<link rel=\"icon\" type=\"image/png\" href=\"logo.png\"> د head عنصر دننه کېږدئ.",
        },
      },
      {
        slug: "file-paths",
        title: { en: "File Paths", ps: "د فایل لارې (File Paths)" },
        body: {
          en: `A file path tells the browser where to find a file such as an image, a stylesheet, or another page. A relative path starts from the current file's folder: images/logo.png means an images folder beside the page. Two dots move one folder up, so ../logo.png looks in the parent folder.

An absolute path starts from the root of the website or gives a full web address. Relative paths are usually safer for your own project files because the site keeps working if you move it to another domain or test it on your computer.`,
          ps: `د فایل لاره براوزر ته وايي چې فایل چېرته ومومي، لکه انځور، سټایل شیټ یا بله پاڼه. نسبي لاره د اوسني فایل له فولډر څخه پیلېږي: images/logo.png یعنې د پاڼې څنګ ته images فولډر. دوه ټکي یو فولډر پورته ځي، نو ../logo.png په پلار فولډر کې ګوري.

مطلقه لاره د وېب پاڼې له ریښې پیلېږي یا بشپړه وېب پته ورکوي. نسبي لارې معمولاً ستاسو د خپلې پروژې فایلونو لپاره خوندي دي ځکه سایټ کار کوي که بل ډومین ته یې ولېږدوئ یا په خپل کمپیوټر یې وازمایئ.`,
        },
        code: `<img src="logo.png" alt="Logo in the same folder">
<img src="images/class.jpg" alt="Class photo in the images folder">
<img src="../banner.png" alt="Banner one folder up">
<a href="lessons/java.html">Java lessons</a>`,
        output: `Three images loaded from the same folder, a subfolder, and the parent folder, plus a link into a lessons subfolder.`,
        exercise: {
          en: "Write the path to a photo called team.jpg stored inside an images folder.",
          ps: "د team.jpg په نوم انځور ته لاره ولیکئ چې د images فولډر دننه ساتل شوی دی.",
        },
        answer: {
          en: "Use src=\"images/team.jpg\" in the img element.",
          ps: "د img په عنصر کې src=\"images/team.jpg\" وکاروئ.",
        },
      },
      {
        slug: "block-and-inline",
        title: { en: "Block and Inline Elements", ps: "Block او Inline عناصر" },
        body: {
          en: `Every HTML element is displayed as either block or inline by default. Block elements such as div, p, and headings start on a new line and stretch across the available width. Inline elements such as span, a, and strong sit inside a line of text and take only the space they need.

Understanding this difference explains many layout surprises, like why two paragraphs stack vertically but two links sit side by side. CSS can change the behaviour with the display property, which you will meet in the CSS lessons.`,
          ps: `هر HTML عنصر په ډیفالټ ډول یا block یا inline ښکاري. Block عناصر لکه div، p او سرلیکونه په نوې کرښه پیلېږي او په شته پلنوالي غځېږي. Inline عناصر لکه span، a او strong د متن په کرښه کې کېني او یوازې هومره ځای نیسي چې ورته اړتیا لري.

د دې توپیر پوهېدل ډېر د ډیزاین حیرانتیاوې تشریح کوي، لکه ولې دوه پراګرافونه عمودي سره ولاړ وي خو دوه لینکونه څنګ په څنګ وي. CSS کولای شي دا چلند د display ځانګړتیا سره بدل کړي، چې تاسو به یې د CSS په درسونو کې ووینئ.`,
        },
        code: `<p>This paragraph is a block.</p>
<p>Another block below it.</p>
<p>Inside this line, <span style="color: red;">red words</span>
and <a href="lessons.html">a link</a> flow inline.</p>`,
        output: `Two stacked paragraphs, then a third paragraph where red text and a link flow inside the same line.`,
        exercise: {
          en: "Name two block elements and two inline elements from memory.",
          ps: "له یاده دوه block عناصر او دوه inline عناصر ونوموئ.",
        },
        answer: {
          en: "Block: div and p. Inline: span and a (strong and em are also inline).",
          ps: "Block: div او p. Inline: span او a (strong او em هم inline دي).",
        },
      },
      {
        slug: "div-and-span",
        title: { en: "Div and Span", ps: "Div او Span" },
        body: {
          en: `The div element is a general container used to group block content so it can be styled or positioned together. It has no meaning of its own, which makes it flexible for layout wrappers, cards, and sections you design with CSS. The span element does the same job inside a line of text.

Because they carry no meaning, prefer semantic elements like header, nav, or article when one fits. Reach for div and span when you need a purely visual grouping, and give them clear class names so your CSS stays readable.`,
          ps: `د div عنصر یو عام کانټینر دی چې د block منځپانګې ډله کولو لپاره کارېږي ترڅو یوځای سټایل یا ځای پر ځای شي. دا خپله معنا نه لري، چې د ډیزاین پوښونو، کارتونو او هغو برخو لپاره یې انعطاف منونکی کوي چې تاسو یې په CSS ډیزاین کوئ. د span عنصر همدا کار د متن په کرښه کې کوي.

ځکه چې دوی معنا نه لري، کله چې semantic عنصر لکه header، nav یا article مناسب وي هماغه غوره کړئ. div او span هغه وخت وکاروئ چې یوازې بصري ډله کولو ته اړتیا لرئ، او روښانه class نومونه ورکړئ ترڅو ستاسو CSS د لوستلو وړ پاتې شي.`,
        },
        code: `<div class="card">
  <h3>Java Course</h3>
  <p>Price: <span class="price">Free</span> for the first lesson.</p>
</div>`,
        output: `A card box containing a heading and a paragraph where the word "Free" can be styled separately through its span.`,
        exercise: {
          en: "Group a heading and paragraph inside a div with the class name news.",
          ps: "سرلیک او پراګراف د div دننه ډله کړئ چې class نوم یې news وي.",
        },
        answer: {
          en: "Write <div class=\"news\"> ... </div> around the heading and paragraph.",
          ps: "<div class=\"news\"> ... </div> د سرلیک او پراګراف شاوخوا ولیکئ.",
        },
      },
      {
        slug: "class-and-id",
        title: { en: "Class and ID", ps: "Class او ID" },
        body: {
          en: `Class and id attributes give elements names that CSS and JavaScript can target. A class can be reused on many elements, and one element can carry several classes separated by spaces. An id must be unique on the page and is often used for bookmarks or a single special element.

Choose names that describe purpose, not appearance: class="warning" ages better than class="red-text" because the colour may change later. Keep names lowercase with hyphens between words for a clean, consistent style.`,
          ps: `د class او id attributes عناصرو ته نومونه ورکوي چې CSS او JavaScript یې په نښه کولای شي. یو class په ډېرو عناصرو بیا کارېدای شي، او یو عنصر څو classونه لرلای شي چې په واټن جلا شوي وي. id باید په پاڼه کې ځانګړی وي او اکثراً د بک مارکونو یا یوه ځانګړي عنصر لپاره کارېږي.

داسې نومونه وټاکئ چې موخه تشریح کړي، نه بڼه: class="warning" تر class="red-text" ښه پاتې کېږي ځکه رنګ ښايي وروسته بدل شي. نومونه په کوچنیو تورو او د ټکو ترمنځ په هایفن ولیکئ ترڅو پاک او یو شان سټایل ولرئ.`,
        },
        code: `<p class="note">First note for students.</p>
<p class="note important">Second note, also important.</p>
<div id="main-banner">
  <h2>Admissions open</h2>
</div>`,
        output: `Two note paragraphs share styling from the note class, the second has extra important styling, and the banner div is uniquely identified.`,
        exercise: {
          en: "Give three list items the same class so they can share one style.",
          ps: "درېیو لېست توکو ته یو class ورکړئ ترڅو یو سټایل شریک کړي.",
        },
        answer: {
          en: "Add class=\"topic\" to each li element; one CSS rule for .topic will style all three.",
          ps: "هر li عنصر ته class=\"topic\" ور اضافه کړئ؛ د .topic یو CSS قانون به درې واړه سټایل کړي.",
        },
      },
      {
        slug: "iframes",
        title: { en: "Iframes", ps: "Iframes (دننه پاڼې)" },
        body: {
          en: `An iframe embeds another web page inside your page, like a window showing a map, a video player, or a document. The src attribute holds the address of the embedded page, and width and height control its size. Always add a title attribute describing the frame for screen reader users.

Only embed content from sources you trust, because the framed page runs in your visitor's browser. Some sites refuse to be framed at all, in which case the iframe area stays empty.`,
          ps: `Iframe بله وېب پاڼه ستاسو د پاڼې دننه ځای پر ځای کوي، لکه کړکۍ چې نقشه، ویډیو پلیر یا سند ښيي. د src attribute د ځای پر ځای شوې پاڼې پته ساتي، او width او height یې اندازه کنټرولوي. تل title attribute ور اضافه کړئ چې چوکاټ د سکرین لوستونکو کاروونکو ته تشریح کړي.

یوازې له باوري سرچینو منځپانګه ځای پر ځای کړئ، ځکه چوکاټ شوې پاڼه ستاسو د لیدونکي په براوزر کې چلېږي. ځینې سایټونه په بشپړه توګه چوکاټ کېدل ردوي، په هغه صورت کې د iframe ځای تش پاتې کېږي.`,
        },
        code: `<iframe src="https://atal-code-academy.netlify.app/"
        width="600" height="400"
        title="ATAL CODE ACADEMY website">
</iframe>`,
        output: `A 600 by 400 pixel window inside the page showing the academy website, scrollable independently.`,
        exercise: {
          en: "Embed a page called map.html in an iframe 400 pixels wide with a helpful title.",
          ps: "map.html نومې پاڼه په 400 پکسل پلن iframe کې د ګټور title سره ځای پر ځای کړئ.",
        },
        answer: {
          en: "Use <iframe src=\"map.html\" width=\"400\" title=\"School map\"></iframe>.",
          ps: "<iframe src=\"map.html\" width=\"400\" title=\"School map\"></iframe> وکاروئ.",
        },
      },
      {
        slug: "semantic-layout",
        title: { en: "Semantic Layout", ps: "Semantic ډیزاین" },
        body: {
          en: `Semantic elements describe the role of each part of a page. Header holds introductory content, nav holds navigation links, main holds the unique central content, and footer holds closing information. Article marks a self-contained piece, section groups related content, and aside holds side notes.

Using these instead of plain div elements makes your code easier to read and helps search engines and screen readers understand the page. A visitor using assistive technology can jump straight to the main content or the navigation.`,
          ps: `Semantic عناصر د پاڼې د هرې برخې رول تشریح کوي. Header پېژندګلوي منځپانګه ساتي، nav د تګ راتګ لینکونه ساتي، main ځانګړې مرکزي منځپانګه ساتي، او footer پای معلومات ساتي. Article یوه خپلواکه ټوټه نښه کوي، section اړونده منځپانګه ډله کوي، او aside اړخ یادښتونه ساتي.

د ساده div پر ځای د دې کارول ستاسو کوډ د لوستلو اسانه کوي او د لټون انجنونو او سکرین لوستونکو سره مرسته کوي چې پاڼه درک کړي. هغه لیدونکی چې مرستندویه ټیکنالوژي کاروي کولای شي مستقیماً اصلي منځپانګې یا تګ راتګ ته لاړ شي.`,
        },
        code: `<header>
  <h1>ATAL CODE ACADEMY</h1>
</header>
<nav>
  <a href="index.html">Home</a>
  <a href="courses.html">Courses</a>
</nav>
<main>
  <article>
    <h2>Why learn Java?</h2>
    <p>Java runs on phones, servers and more.</p>
  </article>
</main>
<footer>
  <p>Copyright 2026 ATAL CODE ACADEMY</p>
</footer>`,
        output: `A page skeleton with a header, navigation links, a main article area, and a footer.`,
        exercise: {
          en: "Rebuild a page skeleton using header, main, and footer instead of div elements.",
          ps: "د پاڼې جوړښت د div پر ځای په header، main او footer سره بیا جوړ کړئ.",
        },
        answer: {
          en: "Wrap the title area in header, the central content in main, and the closing line in footer.",
          ps: "د سرلیک برخه په header، مرکزي منځپانګه په main، او پای کرښه په footer کې رانغاړئ.",
        },
      },
      {
        slug: "responsive-basics",
        title: { en: "Responsive Basics", ps: "Responsive بنسټونه" },
        body: {
          en: `Responsive design means one page works well on phones, tablets, and large screens. The first step is the viewport meta tag, which tells phones to use their real width. The second step is flexible sizing: images with max-width set to 100 percent shrink instead of overflowing.

The picture element goes further by letting the browser choose different image files for different screen sizes. Combined with CSS media queries, these tools let text stay readable and buttons stay easy to tap on every device.`,
          ps: `Responsive ډیزاین یعنې یوه پاڼه په موبایلونو، ټابلیټونو او لویو سکرینونو ښه کار کوي. لومړی ګام د viewport meta ټګ دی، چې موبایلونو ته وايي خپل اصلي پلنوالی وکاروي. دویم ګام انعطاف منونکې اندازه ده: هغه انځورونه چې max-width یې 100 سلنه وي کوچني کېږي، نه دا چې له سکرین ووځي.

د picture عنصر نور هم مخکې ځي او براوزر ته اجازه ورکوي چې د بېلابېلو سکرین اندازو لپاره بېلابېل انځور فایلونه وټاکي. د CSS media queries سره یوځای، دا وسیلې متن د لوستلو وړ او تڼۍ په هر وسیله کې د ټکولو اسانه ساتي.`,
        },
        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">
<img src="classroom.jpg" alt="Students in class"
     style="max-width: 100%; height: auto;">
<picture>
  <source media="(max-width: 600px)" srcset="banner-small.jpg">
  <img src="banner-large.jpg" alt="Academy banner" style="max-width: 100%;">
</picture>`,
        output: `Images shrink to fit narrow screens instead of causing sideways scrolling, and small screens load the smaller banner file.`,
        exercise: {
          en: "Make an image responsive so it never becomes wider than its container.",
          ps: "یو انځور responsive کړئ ترڅو هېڅکله له خپل کانټینر څخه پلن نه شي.",
        },
        answer: {
          en: "Add style=\"max-width: 100%; height: auto;\" to the img element.",
          ps: "د img عنصر ته style=\"max-width: 100%; height: auto;\" ور اضافه کړئ.",
        },
      },
      {
        slug: "code-and-pre",
        title: { en: "Code and Preformatted Text", ps: "کوډ او Pre متن" },
        body: {
          en: `When you teach programming, you need to show code exactly as written. The pre element preserves spaces and line breaks, so indented code keeps its shape. The code element marks a fragment of computer code, and together they are the standard way to display programs on a page.

Remember to escape angle brackets inside code samples, otherwise the browser treats them as real tags. Write &lt; for the less-than sign and &gt; for the greater-than sign when showing HTML code as text.`,
          ps: `کله چې پروګرامینګ ښوئ، اړتیا لرئ کوډ سم هماغسې وښایئ لکه لیکل شوی چې دی. د pre عنصر واټنونه او کرښې ماتېدل ساتي، نو منظم کوډ خپله بڼه ساتي. د code عنصر د کمپیوټر کوډ یوه ټوټه نښه کوي، او یوځای دوی په پاڼه کې د پروګرامونو ښودلو معیاري لاره ده.

په یاد ولرئ چې د کوډ په بېلګو کې زاویه قوسونه escape کړئ، که نه براوزر یې اصلي ټګونه ګڼي. کله چې HTML کوډ د متن په توګه ښایئ، د کوچني نښې لپاره &lt; او د لوی نښې لپاره &gt; ولیکئ.`,
        },
        code: `<p>Use the <code>print()</code> function in Python.</p>
<pre><code>for i in range(3):
    print("Lesson", i)</code></pre>
<p>An HTML tag looks like &lt;p&gt; in text.</p>`,
        output: `The word print() in monospace, a two-line Python sample keeping its indentation, and the text <p> shown literally.`,
        exercise: {
          en: "Show a two-line code sample that keeps its indentation on the page.",
          ps: "دوه کرښې کوډ بېلګه وښایئ چې په پاڼه کې خپل منظم واټن وساتي.",
        },
        answer: {
          en: "Wrap the sample in pre tags with code tags inside them.",
          ps: "بېلګه په pre ټګونو کې رانغاړئ چې دننه یې code ټګونه وي.",
        },
      },
      {
        slug: "entities-and-symbols",
        title: { en: "Entities and Symbols", ps: "Entities او نښې" },
        body: {
          en: `Some characters have special meaning in HTML or are hard to type on a keyboard. Entities are codes that stand for those characters, starting with an ampersand and ending with a semicolon. For example, &amp; shows an ampersand, &copy; shows the copyright sign, and &nbsp; inserts a space that never breaks across lines.

Entities also give you symbols like arrows, hearts, and currency signs without needing images. Use them sparingly and prefer real characters when your editor and encoding support them, as UTF-8 does for most languages including Pashto.`,
          ps: `ځینې توري په HTML کې ځانګړې معنا لري یا په کیبورډ یې ټایپ کول ستونزمن دي. Entities هغه کوډونه دي چې د هغو تورو ځای نیسي، په ampersand پیلېږي او په سیمیکولون ختمېږي. د بېلګې په توګه، &amp; ampersand ښيي، &copy; د کاپي رایټ نښه ښيي، او &nbsp; داسې واټن اچوي چې هېڅکله په کرښو نه ماتېږي.

Entities تاسو ته د غشو، زړونو او اسعارو نښو په څېر سمبولونه هم درکوي پرته له انځورونو. په کمه اندازه یې وکاروئ او اصلي توري غوره کړئ کله چې ستاسو اېډیټر او کوډ کول یې ملاتړ کوي، لکه UTF-8 چې د پښتو په ګډون ډېرو ژبو لپاره کوي.`,
        },
        code: `<p>HTML &amp; CSS go together.</p>
<p>&copy; 2026 ATAL CODE ACADEMY</p>
<p>Price:&nbsp;350&nbsp;AFN</p>
<p>Next lesson &#8594; Java arrays</p>`,
        output: `An ampersand in the first line, a copyright sign, a price whose parts stay together, and a right-arrow symbol.`,
        exercise: {
          en: "Write a footer line with a copyright sign and the year using an entity.",
          ps: "د entity په کارولو سره د کاپي رایټ نښې او کال سره د footer کرښه ولیکئ.",
        },
        answer: {
          en: "Use &copy; followed by the year and your name inside a p element.",
          ps: "&copy; ورپسې کال او خپل نوم د p عنصر دننه ولیکئ.",
        },
      },
      {
        slug: "forms-deep-dive",
        title: { en: "Forms Deep Dive", ps: "فورمې په ژوره توګه" },
        body: {
          en: `A form sends visitor data to a server or to JavaScript. The action attribute says where the data goes, and method chooses how: GET puts values in the address bar, while POST sends them in the request body and suits private or long data. Every field needs a name attribute, because the name becomes the key sent with its value.

Group related fields with fieldset and describe the group with legend. Labels connected with the for attribute make fields easier to click and understand, especially on small phone screens.`,
          ps: `فورمه د لیدونکي معلومات سرور یا JavaScript ته لېږي. د action attribute وايي معلومات چېرته ځي، او method ټاکي څنګه: GET ارزښتونه په پته بار کې اچوي، خو POST یې د غوښتنې په بدن کې لېږي او شخصي یا اوږدو معلوماتو لپاره مناسب دی. هره ساحه name attribute ته اړتیا لري، ځکه نوم هغه کیلي کېږي چې له ارزښت سره لېږل کېږي.

اړوندې ساحې په fieldset ډله کړئ او ډله په legend تشریح کړئ. هغه labelونه چې په for attribute تړل شوي وي ساحې د کلیک او پوهېدو اسانه کوي، په ځانګړې توګه په کوچنیو موبایل سکرینونو کې.`,
        },
        code: `<form action="/register" method="post">
  <fieldset>
    <legend>Student details</legend>
    <label for="fullname">Full name:</label>
    <input type="text" id="fullname" name="fullname">
    <label for="course">Course:</label>
    <select id="course" name="course">
      <option value="java">Java</option>
      <option value="python">Python</option>
    </select>
    <button type="submit">Register</button>
  </fieldset>
</form>`,
        output: `A bordered group titled "Student details" with a name field, a course dropdown, and a Register button that posts the data.`,
        exercise: {
          en: "Why does every form field need a name attribute?",
          ps: "ولې هره د فورمې ساحه name attribute ته اړتیا لري؟",
        },
        answer: {
          en: "The name becomes the key that is sent together with the field value, so the server knows what each value means.",
          ps: "نوم هغه کیلي کېږي چې د ساحې له ارزښت سره لېږل کېږي، ترڅو سرور پوه شي هر ارزښت څه معنا لري.",
        },
      },
      {
        slug: "input-types",
        title: { en: "Input Types", ps: "د Input ډولونه" },
        body: {
          en: `The type attribute of an input changes what the browser expects and which controls it shows. Email and url types check the format, number shows step arrows, date opens a calendar picker, and range gives a slider. Checkbox lets visitors tick several options, while radio buttons with the same name allow only one choice.

Choosing the right type improves the experience on phones, where the keyboard changes to match: an email field shows the @ key, and a number field shows digits. It also gives you free basic validation before any JavaScript runs.`,
          ps: `د input د type attribute بدلوي چې براوزر څه تمه لري او کوم کنټرولونه ښيي. Email او url ډولونه بڼه ګوري، number د ګام غشي ښيي، date د کلیزې ټاکونکی پرانيزي، او range سلایډر ورکوي. Checkbox لیدونکو ته اجازه ورکوي څو انتخابونه وټاکي، خو radio تڼۍ چې یو نوم لري یوازې یو انتخاب ته اجازه ورکوي.

سم ډول ټاکل په موبایلونو کې تجربه ښه کوي، چېرې چې کیبورډ بدلېږي: د email ساحه @ کیلي ښيي، او د number ساحه شمېرې ښيي. دا تاسو ته وړیا بنسټیزه کتنه هم درکوي مخکې له دې چې JavaScript وچلېږي.`,
        },
        code: `<form>
  <label>Email: <input type="email" name="email"></label>
  <label>Age: <input type="number" name="age" min="5" max="100"></label>
  <label>Start date: <input type="date" name="start"></label>
  <label><input type="checkbox" name="online"> Online class</label>
  <label><input type="radio" name="level" value="beginner"> Beginner</label>
  <label><input type="radio" name="level" value="advanced"> Advanced</label>
</form>`,
        output: `An email field, an age number field with limits, a date picker, a checkbox, and two radio options where only one can be selected.`,
        exercise: {
          en: "Which input type should you use for choosing exactly one course level?",
          ps: "د دقیقاً یوه کورس کچې ټاکلو لپاره کوم input ډول باید وکاروئ؟",
        },
        answer: {
          en: "Use radio inputs that share the same name; the browser then allows only one of them to be selected.",
          ps: "Radio inputونه وکاروئ چې یو نوم شریک کړي؛ براوزر بیا یوازې یوه ته د ټاکل کېدو اجازه ورکوي.",
        },
      },
      {
        slug: "input-attributes",
        title: { en: "Input Attributes", ps: "د Input ځانګړتیاوې" },
        body: {
          en: `Input attributes guide visitors and protect your data. Placeholder shows a grey hint inside an empty field, required blocks submission until the field is filled, and maxlength limits how many characters can be typed. Value sets a starting value, while readonly and disabled control whether a field can be edited or used at all.

The pattern attribute accepts a regular expression for custom formats such as phone numbers. Always pair these hints with clear labels, because a placeholder disappears as soon as typing starts and is not a label.`,
          ps: `د input attributes لیدونکي لارښوونه کوي او ستاسو معلومات ساتي. Placeholder په تشه ساحه کې خړه لارښوونه ښيي، required تر هغه وخته لېږل بندوي چې ساحه ډکه شي، او maxlength محدودوي چې څومره توري ټایپ کېدای شي. Value پیل ارزښت ټاکي، او readonly او disabled کنټرولوي چې ساحه سمېدای یا کارېدای شي که نه.

د pattern attribute د دودیزو بڼو لکه تلیفون شمېرو لپاره regular expression مني. دا لارښوونې تل له روښانه labelونو سره یوځای کړئ، ځکه placeholder سم چې ټایپ پیل شي ورکېږي او label نه دی.`,
        },
        code: `<form>
  <label for="phone">Phone:</label>
  <input type="tel" id="phone" name="phone"
         placeholder="07xx xxx xxx" required maxlength="12">
  <label for="city">City:</label>
  <input type="text" id="city" name="city" value="Kabul" readonly>
  <button type="submit">Save</button>
</form>`,
        output: `A required phone field with a grey hint and a 12-character limit, plus a city field pre-filled with Kabul that cannot be edited.`,
        exercise: {
          en: "Make a name field required and limit it to 30 characters.",
          ps: "د نوم ساحه required کړئ او په 30 تورو یې محدوده کړئ.",
        },
        answer: {
          en: "Add required and maxlength=\"30\" to the input element.",
          ps: "د input عنصر ته required او maxlength=\"30\" ور اضافه کړئ.",
        },
      },
      {
        slug: "canvas-and-svg",
        title: { en: "Canvas and SVG", ps: "Canvas او SVG" },
        body: {
          en: `HTML offers two ways to draw graphics. The canvas element is a blank rectangle that JavaScript paints on pixel by pixel, which suits games and charts that change constantly. SVG describes shapes with elements such as circle and rect, and the browser redraws them crisply at any size.

Choose SVG for logos and icons that must stay sharp when zoomed. Choose canvas when you draw thousands of moving objects and do not need each shape to be a separate element.`,
          ps: `HTML د ګرافیک رسمولو دوه لارې وړاندې کوي. د canvas عنصر یو تش مستطیل دی چې JavaScript پرې پکسل په پکسل رنګ کوي، چې لوبو او هغو چارټونو لپاره مناسب دی چې تل بدلېږي. SVG بڼې په عناصرو لکه circle او rect تشریح کوي، او براوزر یې په هره اندازه کې روښانه بیا رسموي.

SVG د لوګوګانو او نښو لپاره وټاکئ چې د لویولو پر مهال باید روښانه پاتې شي. Canvas هغه وخت وټاکئ چې زرګونه خوځنده شیان رسموئ او اړتیا نه لرئ هره بڼه جلا عنصر وي.`,
        },
        code: `<svg width="120" height="80">
  <rect x="10" y="10" width="100" height="60" fill="#0b3d91"></rect>
  <circle cx="60" cy="40" r="18" fill="white"></circle>
</svg>
<canvas id="board" width="200" height="100"></canvas>
<script>
  const ctx = document.getElementById("board").getContext("2d");
  ctx.fillStyle = "tomato";
  ctx.fillRect(20, 20, 80, 50);
</script>`,
        output: `A blue rectangle with a white circle drawn by SVG, and a tomato-red rectangle painted on the canvas by JavaScript.`,
        exercise: {
          en: "Which would you choose for a logo that must stay sharp at any size, canvas or SVG?",
          ps: "د لوګو لپاره چې په هره اندازه کې باید روښانه پاتې شي، canvas به وټاکئ که SVG؟",
        },
        answer: {
          en: "SVG, because it describes shapes mathematically and the browser redraws them crisply when scaled.",
          ps: "SVG، ځکه بڼې په ریاضي ډول تشریح کوي او براوزر یې د اندازې بدلولو پر مهال روښانه بیا رسموي.",
        },
      },
      {
        slug: "video-and-audio",
        title: { en: "Video and Audio", ps: "ویډیو او آډیو" },
        body: {
          en: `The video and audio elements play media directly in the browser without plugins. Add the controls attribute so visitors can play, pause, and adjust volume. Inside the element you can list several source files in different formats, and the browser picks the first one it supports.

For video, the poster attribute shows an image before playback starts, and width and height reserve space so the page does not jump while loading. Always include fallback text for very old browsers.`,
          ps: `د video او audio عناصر رسنۍ مستقیماً په براوزر کې غږوي پرته له پلګینونو. د controls attribute ور اضافه کړئ ترڅو لیدونکي غږول، درول او غږ تنظیم کولای شي. د عنصر دننه تاسو څو سرچینه فایلونه په بېلابېلو بڼو لېست کولای شئ، او براوزر لومړی هغه ټاکي چې ملاتړ یې کوي.

د ویډیو لپاره، د poster attribute د غږېدو پیل مخکې انځور ښيي، او width او height ځای ساتي ترڅو پاڼه د لوډ پر مهال ټوپ ونه وهي. تل د ډېرو زړو براوزرونو لپاره بدیل متن ور اضافه کړئ.`,
        },
        code: `<video width="480" height="270" controls poster="lesson-cover.jpg">
  <source src="java-lesson.mp4" type="video/mp4">
  Your browser does not support video.
</video>
<audio controls>
  <source src="pronunciation.mp3" type="audio/mpeg">
  Your browser does not support audio.
</audio>`,
        output: `A video player with a cover image and playback controls, and a simple audio player below it.`,
        exercise: {
          en: "Add controls and a poster image to a video element.",
          ps: "د video عنصر ته controls او poster انځور ور اضافه کړئ.",
        },
        answer: {
          en: "Write <video controls poster=\"cover.jpg\"> with a source element inside.",
          ps: "<video controls poster=\"cover.jpg\"> ولیکئ چې دننه یې source عنصر وي.",
        },
      },
      {
        slug: "accessibility",
        title: { en: "Accessibility Basics", ps: "د لاسرسي بنسټونه (Accessibility)" },
        body: {
          en: `Accessibility means everyone can use your page, including people who navigate by keyboard or listen with a screen reader. Start with the basics: meaningful alt text on images, labels on every form field, headings in logical order, and link text that describes the destination instead of saying "click here".

The lang attribute on the html element tells screen readers which language to pronounce, which matters greatly for Pashto pages. Good colour contrast and large enough tap targets help every visitor, not only those with disabilities.`,
          ps: `لاسرسی یعنې هر څوک ستاسو پاڼه کارولای شي، په ګډون هغه خلک چې په کیبورډ تګ کوي یا په سکرین لوستونکي اوري. له بنسټونو پیل وکړئ: په انځورونو معنا لرونکی alt متن، په هره فورمه ساحه label، په منطقي ترتیب سرلیکونه، او د لینک متن چې منزل تشریح کړي، نه دا چې «دلته کلیک وکړئ» ووايي.

د html په عنصر کې lang attribute سکرین لوستونکو ته وايي کومه ژبه تلفظ کړي، چې د پښتو پاڼو لپاره ډېر مهم دی. ښه د رنګ توپیر او کافي لوی ټکولو ځایونه هر لیدونکي سره مرسته کوي، نه یوازې معلولیت لرونکو سره.`,
        },
        code: `<html lang="ps">
<body>
  <h1>د Java کورس</h1>
  <img src="teacher.jpg" alt="ښوونکی په ټولګي کې درس ورکوي">
  <label for="email">برېښنالیک:</label>
  <input type="email" id="email" name="email">
  <a href="java-course.html">د Java کورس جزئیات وګورئ</a>
</body>
</html>`,
        output: `A Pashto page correctly declared with lang, an image with descriptive alt text, a labelled email field, and a descriptive link.`,
        exercise: {
          en: "Rewrite a link that says 'click here' so it is accessible.",
          ps: "هغه لینک چې «دلته کلیک وکړئ» وايي داسې بیا ولیکئ چې د لاسرسي وړ وي.",
        },
        answer: {
          en: "Describe the destination, for example: <a href=\"fees.html\">See course fees</a>.",
          ps: "منزل تشریح کړئ، د بېلګې په توګه: <a href=\"fees.html\">See course fees</a>.",
        },
      },
      {
        slug: "seo-basics",
        title: { en: "SEO Basics", ps: "د SEO بنسټونه" },
        body: {
          en: `Search engine optimisation helps people find your page. The strongest signals you control are a clear title element, a helpful meta description, and headings that match what the page is really about. Write for humans first: pages that answer a real question clearly tend to rank well.

Use descriptive file names and alt text, link related pages together with meaningful link text, and keep pages fast by compressing images. Avoid tricks like stuffing keywords or hiding text; search engines penalise them and visitors dislike them.`,
          ps: `د لټون انجن اصلاح کول خلکو سره مرسته کوي چې ستاسو پاڼه ومومي. تر ټولو قوي نښې چې تاسو یې کنټرولوئ روښانه title عنصر، ګټور meta description، او هغه سرلیکونه دي چې له پاڼې اصلي موضوع سره سمون خوري. لومړی د انسانانو لپاره ولیکئ: هغه پاڼې چې اصلي پوښتنې ته په روښانه توګه ځواب ورکوي ښه درجه اخلي.

تشریحي فایل نومونه او alt متن وکاروئ، اړوندې پاڼې په معنا لرونکي لینک متن سره ونښلوئ، او د انځورونو په کوچني کولو پاڼې چټکې وساتئ. له چلونو لکه د کلیدي ټکو ډکولو یا متن پټولو ډډه وکړئ؛ د لټون انجنونه ورته سزا ورکوي او لیدونکي یې نه خوښوي.`,
        },
        code: `<head>
  <title>Learn Java in Pashto - ATAL CODE ACADEMY</title>
  <meta name="description"
        content="Free beginner Java lessons explained in Pashto with examples and exercises.">
</head>
<body>
  <h1>Learn Java in Pashto</h1>
  <img src="java-course-kabul.jpg" alt="Students learning Java in Kabul">
</body>`,
        output: `A page whose title, description, heading, file name, and alt text all clearly describe beginner Java lessons in Pashto.`,
        exercise: {
          en: "Write a title element for a page teaching Python to beginners.",
          ps: "د هغې پاڼې لپاره title عنصر ولیکئ چې پیل کونکو ته Python ښيي.",
        },
        answer: {
          en: "For example: <title>Python for Beginners - ATAL CODE ACADEMY</title>.",
          ps: "د بېلګې په توګه: <title>Python for Beginners - ATAL CODE ACADEMY</title>.",
        },
      },
      {
        slug: "best-practices",
        title: { en: "HTML Best Practices", ps: "د HTML غوره عادتونه" },
        body: {
          en: `Good HTML is clean, consistent, and honest about meaning. Indent nested elements, use lowercase tag names, quote every attribute value, and close every element you open. Validate your page when something looks wrong; a validator finds mismatched tags faster than staring at the screen.

Keep structure in HTML, presentation in CSS, and behaviour in JavaScript. This separation means a redesign touches one file, and your content stays readable even if styles fail to load. Small habits like these separate hobby pages from professional work.`,
          ps: `ښه HTML پاک، یو شان او د معنا په اړه رښتینی وي. دننه عناصر منظم کړئ، د ټګ نومونه په کوچنیو تورو ولیکئ، هر attribute ارزښت په کوټېشن کې کېږدئ، او هر عنصر چې پرانیزئ وتړئ. کله چې یو څه ناسم ښکاري پاڼه وګورئ (validate)؛ validator ناسم ټګونه تر سکرین کتلو ژر مومي.

جوړښت په HTML، بڼه په CSS، او چلند په JavaScript کې وساتئ. دا جلا کول یعنې بیا ډیزاین یو فایل لمس کوي، او ستاسو منځپانګه د لوستلو وړ پاتې کېږي که سټایلونه لوډ نه شي. همدا کوچني عادتونه شوقي پاڼې له مسلکي کار څخه جلا کوي.`,
        },
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Clean Page</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main>
    <h1>Welcome</h1>
    <p>Structure here, style in CSS.</p>
  </main>
</body>
</html>`,
        output: `A tidy, valid page skeleton with lowercase tags, quoted attributes, and styling kept in an external CSS file.`,
        exercise: {
          en: "Name three habits that keep HTML clean and professional.",
          ps: "درې عادتونه ونوموئ چې HTML پاک او مسلکي ساتي.",
        },
        answer: {
          en: "Indent nested elements, quote attribute values, close every element, and keep styles in CSS instead of inline.",
          ps: "دننه عناصر منظم کړئ، attribute ارزښتونه په کوټېشن کې کېږدئ، هر عنصر وتړئ، او سټایلونه د inline پر ځای په CSS کې وساتئ.",
        },
      },
      {
        slug: "project-profile-page",
        title: { en: "Project: Personal Profile Page", ps: "پروژه: شخصي پروفایل پاڼه" },
        body: {
          en: `In this project you combine everything from the HTML lessons into one personal profile page. Plan the sections first: a header with your name, an about section, a list of skills, a small table of your study schedule, and a contact form. Use semantic elements so the structure is clear even before CSS.

Build it step by step and check the page in a browser after each section. Add a photo with alt text, links to your academy or social pages, and a footer with a copyright line. When the structure is solid, you are ready to style it in the CSS lessons.`,
          ps: `په دې پروژه کې تاسو د HTML درسونو هر څه په یوه شخصي پروفایل پاڼه کې یوځای کوئ. لومړی برخې پلان کړئ: ستاسو په نوم header، د ځان په اړه برخه، د مهارتونو لېست، ستاسو د مطالعې مهالوېش کوچنی جدول، او د اړیکې فورمه. Semantic عناصر وکاروئ ترڅو جوړښت له CSS مخکې هم روښانه وي.

ګام په ګام یې جوړ کړئ او له هرې برخې وروسته پاڼه په براوزر کې وګورئ. په alt متن سره انځور، ستاسو اکاډمۍ یا ټولنیزو پاڼو ته لینکونه، او په footer کې د کاپي رایټ کرښه ور اضافه کړئ. کله چې جوړښت ټینګ شي، تاسو چمتو یاست چې د CSS په درسونو کې یې سټایل کړئ.`,
        },
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ilhamuddin Atal - Web Developer</title>
</head>
<body>
  <header>
    <h1>Ilhamuddin Atal</h1>
    <p>Web Developer - Building Ideas Into Reality</p>
    <img src="profile.jpg" alt="Portrait of Ilhamuddin Atal" width="160">
  </header>
  <main>
    <section>
      <h2>About me</h2>
      <p>I study Computer Science and teach programming in Pashto.</p>
    </section>
    <section>
      <h2>Skills</h2>
      <ul>
        <li>Java</li>
        <li>C++</li>
        <li>HTML and CSS</li>
      </ul>
    </section>
    <section>
      <h2>Contact</h2>
      <form>
        <label for="msg">Message:</label>
        <input type="text" id="msg" name="msg" required>
        <button type="submit">Send</button>
      </form>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 Ilhamuddin Atal</p>
  </footer>
</body>
</html>`,
        output: `A complete profile page: header with name, slogan and photo, about and skills sections, a contact form, and a copyright footer.`,
        exercise: {
          en: "Add a study schedule table with two rows to your profile page.",
          ps: "خپل پروفایل پاڼې ته د مطالعې مهالوېش جدول په دوو کرښو ور اضافه کړئ.",
        },
        answer: {
          en: "Use a table with a header row (Day, Topic) and two data rows, placed inside its own section with an h2 heading.",
          ps: "جدول وکاروئ چې سرلیک کرښه (Day, Topic) او دوې د معلوماتو کرښې ولري، په خپله برخه کې د h2 سرلیک سره.",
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
      {
        slug: "syntax-and-comments",
        title: { en: "CSS Syntax and Comments", ps: "د CSS نحو او تبصرې" },
        body: {
          en: `A CSS rule has two parts: a selector that chooses elements, and a declaration block inside curly braces. Each declaration is a property, a colon, a value, and a semicolon. The semicolon separates declarations, so forgetting one can silently break the rule that follows.

Comments in CSS start with a slash and star and end with a star and slash. Use them to label sections of a stylesheet, such as header, cards, and footer, so future you can find things quickly.`,
          ps: `د CSS قانون دوې برخې لري: selector چې عناصر ټاکي، او د اعلان بلاک چې په غټو قوسونو کې وي. هر اعلان یوه ځانګړتیا، کولون، ارزښت او سیمیکولون دی. سیمیکولون اعلانونه جلا کوي، نو هېرول یې کولای شي ورپسې قانون په خاموشۍ مات کړي.

په CSS کې تبصرې په سلیش او ستوري پیلېږي او په ستوري او سلیش ختمېږي. د سټایل شیټ برخو نښه کولو لپاره یې وکاروئ، لکه header، کارتونه او footer، ترڅو راتلونکی تاسو شیان ژر ومومئ.`,
        },
        code: `/* Heading styles */
h1 {
  color: navy;
  font-size: 32px;
}

/* Paragraph styles */
p {
  color: #333333;
  line-height: 1.6;
}`,
        output: `Headings appear navy at 32 pixels, and paragraphs dark grey with comfortable line spacing. The comments are invisible on the page.`,
        exercise: {
          en: "Write a rule that makes all h2 headings teal and 24 pixels.",
          ps: "داسې قانون ولیکئ چې ټول h2 سرلیکونه teal او 24 پکسل کړي.",
        },
        answer: {
          en: "h2 { color: teal; font-size: 24px; }",
          ps: "h2 { color: teal; font-size: 24px; }",
        },
      },
      {
        slug: "adding-css",
        title: { en: "Adding CSS to a Page", ps: "پاڼې ته CSS اضافه کول" },
        body: {
          en: `There are three ways to add CSS. Inline styles sit in the style attribute of one element. Internal styles live in a style element in the head and affect one page. External styles live in a separate .css file linked with a link element, and one file can style the whole website.

External CSS is the professional choice: change one colour in one file and every page updates. Browsers also cache the file, so pages load faster. Use inline styles only for rare one-off tweaks.`,
          ps: `د CSS اضافه کولو درې لارې دي. Inline سټایلونه د یوه عنصر په style attribute کې وي. Internal سټایلونه د head دننه په style عنصر کې وي او په یوه پاڼه اغېزه کوي. External سټایلونه په جلا .css فایل کې وي چې په link عنصر تړل شوی وي، او یو فایل ټوله وېب پاڼه سټایل کولای شي.

External CSS مسلکي انتخاب دی: په یوه فایل کې یو رنګ بدل کړئ او هره پاڼه تازه کېږي. براوزرونه فایل هم ساتي، نو پاڼې چټکې لوډېږي. Inline سټایلونه یوازې د نادرو یو ځلي بدلونونو لپاره وکاروئ.`,
        },
        code: `<!-- In the HTML head -->
<link rel="stylesheet" href="styles.css">

/* styles.css */
body {
  font-family: Arial, sans-serif;
  margin: 0;
}`,
        output: `Every page that links styles.css uses the Arial font with no default body margin.`,
        exercise: {
          en: "Link an external stylesheet named main.css to a page.",
          ps: "یوې پاڼې ته main.css نومې بهرنی سټایل شیټ وتړئ.",
        },
        answer: {
          en: "Add <link rel=\"stylesheet\" href=\"main.css\"> inside the head element.",
          ps: "<link rel=\"stylesheet\" href=\"main.css\"> د head عنصر دننه ور اضافه کړئ.",
        },
      },
      {
        slug: "borders",
        title: { en: "Borders", ps: "پولې (Borders)" },
        body: {
          en: `The border property draws a line around an element. It takes three values: width, style, and colour, for example 2px solid navy. Styles include solid, dashed, dotted, and double, and you can set each side separately with border-top, border-right, and so on.

Border-radius rounds the corners, which instantly makes cards and buttons look modern. A radius of 50 percent on a square element creates a perfect circle, a trick often used for profile photos and badges.`,
          ps: `د border ځانګړتیا د عنصر شاوخوا کرښه رسموي. درې ارزښتونه اخلي: پلنوالی، سټایل او رنګ، د بېلګې په توګه 2px solid navy. سټایلونه solid، dashed، dotted او double دي، او تاسو هر اړخ جلا ټاکلای شئ په border-top، border-right او داسې نورو سره.

Border-radius کونجونه ګردوي، چې کارتونه او تڼۍ سمدستي عصري ښکاره کوي. په مربع عنصر کې 50 سلنه radius بشپړه دایره جوړوي، هغه چل چې اکثراً د پروفایل انځورونو او نښو لپاره کارېږي.`,
        },
        code: `.card {
  border: 2px solid #0b3d91;
  border-radius: 12px;
  padding: 16px;
}
.avatar {
  border: 3px solid gold;
  border-radius: 50%;
}`,
        output: `Cards get a blue border with rounded corners, and avatar images become gold-ringed circles.`,
        exercise: {
          en: "Give a box a dashed red border with slightly rounded corners.",
          ps: "یوه بکس ته dashed سوره پوله په لږ ګردو کونجونو ورکړئ.",
        },
        answer: {
          en: "border: 2px dashed red; border-radius: 8px;",
          ps: "border: 2px dashed red; border-radius: 8px;",
        },
      },
      {
        slug: "margins",
        title: { en: "Margins", ps: "بهرني واټنونه (Margins)" },
        body: {
          en: `Margin is the transparent space outside an element's border, pushing neighbours away. You can set all four sides at once, or each side with margin-top, margin-right, margin-bottom, and margin-left. Values can be pixels, percentages, or auto.

Setting left and right margins to auto centres a block element that has a defined width; this is the classic way to centre a page container. Vertical margins between stacked elements sometimes collapse into the larger one, which explains spacing that looks smaller than expected.`,
          ps: `Margin د عنصر د پولې بهر شفاف واټن دی، چې ګاونډیان لرې کوي. تاسو څلور واړه اړخونه یوځای ټاکلای شئ، یا هر اړخ په margin-top، margin-right، margin-bottom او margin-left سره. ارزښتونه پکسل، سلنه یا auto کېدای شي.

کیڼ او ښي margin auto ته ټاکل هغه block عنصر په منځ کې راولي چې ټاکلی پلنوالی ولري؛ دا د پاڼې کانټینر په منځ کې راوستلو کلاسیک لاره ده. د ولاړو عناصرو ترمنځ عمودي marginونه کله ناکله په لوی کې سره یوځای کېږي، چې هغه واټن تشریح کوي چې تر تمې کوچنی ښکاري.`,
        },
        code: `.container {
  width: 90%;
  max-width: 900px;
  margin: 0 auto;
}
h2 {
  margin-top: 32px;
  margin-bottom: 12px;
}`,
        output: `The container sits centred on the page with equal space on both sides, and headings have generous space above them.`,
        exercise: {
          en: "Centre a div that is 600 pixels wide using margins.",
          ps: "هغه div چې 600 پکسل پلن دی په marginونو سره په منځ کې راولئ.",
        },
        answer: {
          en: "Set width: 600px; and margin: 0 auto; on the div.",
          ps: "په div کې width: 600px; او margin: 0 auto; وټاکئ.",
        },
      },
      {
        slug: "padding",
        title: { en: "Padding", ps: "دننه واټن (Padding)" },
        body: {
          en: `Padding is the space inside an element, between its content and its border. It makes text breathe inside buttons and cards, and unlike margin it takes the element's background colour. You can set one value for all sides, two values for vertical and horizontal, or four values going clockwise from the top.

Remember the box model: content plus padding plus border plus margin equals the total space an element occupies. With box-sizing set to border-box, width includes padding and border, which makes layouts far easier to predict.`,
          ps: `Padding د عنصر دننه واټن دی، د منځپانګې او پولې ترمنځ. دا په تڼیو او کارتونو کې متن ته ساه ورکوي، او د margin برعکس د عنصر شالید رنګ اخلي. تاسو یو ارزښت د ټولو اړخونو لپاره، دوه ارزښتونه د عمودي او افقي لپاره، یا څلور ارزښتونه له پورته څخه د ساعت په لور ټاکلای شئ.

د بکس ماډل په یاد ولرئ: منځپانګه جمع padding جمع border جمع margin د عنصر ټول ځای دی. کله چې box-sizing په border-box وي، width padding او border رانغاړي، چې ډیزاینونه د وړاندوینې ډېر اسانه کوي.`,
        },
        code: `* {
  box-sizing: border-box;
}
.button {
  background-color: #0b3d91;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
}`,
        output: `Buttons get comfortable inner space, taller than wide, with the blue background filling the padded area.`,
        exercise: {
          en: "Give a card 20 pixels of padding on all sides.",
          ps: "یوه کارت ته په ټولو اړخونو 20 پکسل padding ورکړئ.",
        },
        answer: {
          en: "padding: 20px;",
          ps: "padding: 20px;",
        },
      },
      {
        slug: "height-and-width",
        title: { en: "Height and Width", ps: "لوړوالی او پلنوالی" },
        body: {
          en: `The width and height properties set an element's size. Fixed pixel sizes are precise but can overflow small screens, so percentages and max-width usually age better. A common pattern is width 100 percent with a max-width cap, letting the element shrink on phones but not stretch forever on large monitors.

Height needs care: content taller than a fixed height can spill out. Prefer min-height when you want at least a certain size but allow growth, and let most containers size themselves naturally from their content.`,
          ps: `د width او height ځانګړتیاوې د عنصر اندازه ټاکي. ټاکلي پکسل اندازې دقیقې دي خو په کوچنیو سکرینونو کې وتلای شي، نو سلنې او max-width معمولاً ښه پاتې کېږي. عام نمونه width 100 سلنه د max-width حد سره ده، چې عنصر په موبایل کې کوچنی شي خو په لویو مانیټرونو کې بې پایه ونه غځېږي.

لوړوالی احتیاط غواړي: هغه منځپانګه چې تر ټاکلي لوړوالي لوړه وي وتلای شي. min-height هغه وخت غوره کړئ چې لږ تر لږه یوه اندازه غواړئ خو وده ته اجازه ورکوئ، او ډېری کانټینرونه پرېږدئ چې له خپلې منځپانګې په طبیعي ډول اندازه واخلي.`,
        },
        code: `.banner {
  width: 100%;
  max-width: 1100px;
  min-height: 220px;
}
.sidebar {
  width: 30%;
}`,
        output: `The banner fills the width up to 1100 pixels and is at least 220 pixels tall; the sidebar takes 30 percent of its container.`,
        exercise: {
          en: "Make an image fill its container width but never exceed 500 pixels.",
          ps: "یو انځور د کانټینر پلنوالی ډک کړئ خو هېڅکله له 500 پکسل څخه زیات نه شي.",
        },
        answer: {
          en: "width: 100%; max-width: 500px; height: auto;",
          ps: "width: 100%; max-width: 500px; height: auto;",
        },
      },
      {
        slug: "text-styling",
        title: { en: "Text Styling", ps: "د متن سټایل" },
        body: {
          en: `Text properties control how words look and flow. Color sets the text colour, text-align aligns it left, right, centre, or justified, and text-decoration adds or removes underlines. Letter-spacing and word-spacing adjust the gaps, while line-height controls the space between lines and greatly affects readability.

Text-transform can uppercase, lowercase, or capitalise text without changing the HTML. For Pashto and other right-to-left languages, set direction to rtl and text-align to right so punctuation lands in the correct place.`,
          ps: `د متن ځانګړتیاوې کنټرولوي چې ټکي څنګه ښکاري او بهېږي. Color د متن رنګ ټاکي، text-align یې کیڼ، ښي، منځ یا برابر کوي، او text-decoration کرښې لاندې ور اضافه یا لرې کوي. Letter-spacing او word-spacing واټنونه تنظیموي، او line-height د کرښو ترمنځ واټن کنټرولوي او په لوستلو ډېر اغېزه کوي.

Text-transform کولای شي متن لوی، کوچنی یا لومړی توری لوی کړي پرته له HTML بدلولو. د پښتو او نورو ښي څخه کیڼ ژبو لپاره direction rtl او text-align right وټاکئ ترڅو ټکي نښې په سم ځای کې راشي.`,
        },
        code: `h1 {
  text-align: center;
  letter-spacing: 1px;
  text-transform: uppercase;
}
p {
  line-height: 1.8;
  color: #222222;
}
.pashto {
  direction: rtl;
  text-align: right;
}`,
        output: `Centred uppercase headings with slightly spaced letters, airy readable paragraphs, and correctly aligned Pashto text.`,
        exercise: {
          en: "Remove the underline from links and make headings centred.",
          ps: "له لینکونو لاندې کرښه لرې کړئ او سرلیکونه په منځ کې راولئ.",
        },
        answer: {
          en: "a { text-decoration: none; } and h1, h2 { text-align: center; }",
          ps: "a { text-decoration: none; } او h1, h2 { text-align: center; }",
        },
      },
      {
        slug: "fonts",
        title: { en: "Fonts", ps: "فونټونه" },
        body: {
          en: `The font-family property chooses the typeface. Always list fallback fonts after your first choice, ending with a generic family like sans-serif, so text still looks fine if the first font is missing. Font-size sets size, font-weight controls boldness from 100 to 900, and font-style switches italics on.

Web fonts from services like Google Fonts load through a link in the head, letting every visitor see the same design. Choose at most two families per site and make sure they support the scripts you publish, including Pashto characters.`,
          ps: `د font-family ځانګړتیا لیک بڼه ټاکي. تل له لومړي انتخاب وروسته بدیل فونټونه لېست کړئ، په عامې کورنۍ لکه sans-serif ختم کړئ، ترڅو متن ښه ښکاره شي که لومړی فونټ نه وي. Font-size اندازه ټاکي، font-weight غټوالی له 100 تر 900 کنټرولوي، او font-style کږوالی فعالوي.

د Google Fonts په څېر خدمتونو وېب فونټونه د head دننه په link لوډېږي، چې هر لیدونکی یو ډیزاین وګوري. په هر سایټ کې تر دوو کورنیو زیات مه ټاکئ او ډاډ ترلاسه کړئ چې ستاسو خپرېدونکي لیکونه ملاتړ کوي، د پښتو تورو په ګډون.`,
        },
        code: `body {
  font-family: "Segoe UI", Tahoma, sans-serif;
  font-size: 17px;
}
h1 {
  font-size: 36px;
  font-weight: 700;
}
.quote {
  font-style: italic;
}`,
        output: `Body text in a clean sans-serif at 17 pixels, large bold headings, and italic quotes.`,
        exercise: {
          en: "Make paragraph text 18 pixels with a fallback font list ending in sans-serif.",
          ps: "د پراګراف متن 18 پکسل کړئ د بدیل فونټ لېست سره چې په sans-serif ختم شي.",
        },
        answer: {
          en: "p { font-family: Arial, Helvetica, sans-serif; font-size: 18px; }",
          ps: "p { font-family: Arial, Helvetica, sans-serif; font-size: 18px; }",
        },
      },
      {
        slug: "links-styling",
        title: { en: "Styling Links", ps: "د لینکونو سټایل" },
        body: {
          en: `Links have states you can style separately. The link pseudo-class targets unvisited links, visited targets ones already opened, hover applies while the mouse is over the link, and active applies during the click. Order matters: write them in the order link, visited, hover, active so later rules win correctly.

A smooth hover effect, such as a colour change with a short transition, makes a site feel polished. Keep links recognisable: if you remove the underline, use a distinct colour so visitors still know what is clickable.`,
          ps: `لینکونه حالتونه لري چې تاسو یې جلا سټایل کولای شئ. د link pseudo-class نه لیدل شوي لینکونه په نښه کوي، visited هغه چې پرانېستل شوي وي، hover هغه وخت پلي کېږي چې موږک په لینک وي، او active د کلیک پر مهال. ترتیب مهم دی: په link، visited، hover، active ترتیب یې ولیکئ ترڅو وروستي قانونه سم وګټي.

نرم hover اغېز، لکه په لنډ transition سره د رنګ بدلون، سایټ ښکلی احساسوي. لینکونه د پېژندلو وړ وساتئ: که لاندې کرښه لرې کوئ، ځانګړی رنګ وکاروئ ترڅو لیدونکي پوه شي څه د کلیک وړ دي.`,
        },
        code: `a:link {
  color: #0b3d91;
  text-decoration: none;
}
a:visited {
  color: #5b4a8a;
}
a:hover {
  color: #e34f26;
  text-decoration: underline;
}
a:active {
  color: darkred;
}`,
        output: `Links are blue without underlines, turn purple after visiting, orange with an underline on hover, and dark red while clicked.`,
        exercise: {
          en: "Make links green normally and bold when hovered.",
          ps: "لینکونه په عادي ډول شنه او د hover پر مهال غټ کړئ.",
        },
        answer: {
          en: "a { color: green; } a:hover { font-weight: bold; }",
          ps: "a { color: green; } a:hover { font-weight: bold; }",
        },
      },
      {
        slug: "lists-styling",
        title: { en: "Styling Lists", ps: "د لېستونو سټایل" },
        body: {
          en: `The list-style-type property changes list markers: disc, circle, and square for unordered lists; decimal, lower-alpha, and upper-roman for ordered ones. Setting it to none removes markers entirely, which is the first step in turning a list into a navigation menu.

List-style-position controls whether markers sit outside or inside the text block. Combined with padding and margin adjustments, you can build anything from a tidy syllabus outline to a horizontal menu bar.`,
          ps: `د list-style-type ځانګړتیا د لېست نښې بدلوي: disc، circle او square د بې ترتیبه لېستونو لپاره؛ decimal، lower-alpha او upper-roman د ترتیب شویو لپاره. None ته یې ټاکل نښې په بشپړه توګه لرې کوي، چې لېست د تګ راتګ مینو ته اړولو لومړی ګام دی.

List-style-position کنټرولوي چې نښې د متن بلاک بهر وي که دننه. د padding او margin تنظیمونو سره یوځای، تاسو هر څه جوړولای شئ له منظم نصاب جوړښت څخه تر افقي مینو بار پورې.`,
        },
        code: `ul.topics {
  list-style-type: square;
}
ol.steps {
  list-style-type: upper-roman;
}
nav ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}`,
        output: `Square bullets for topics, Roman numerals for steps, and a marker-free list ready to become a menu.`,
        exercise: {
          en: "Remove the bullets and default spacing from a menu list.",
          ps: "له مینو لېست څخه ټکي او ډیفالټ واټن لرې کړئ.",
        },
        answer: {
          en: "list-style-type: none; margin: 0; padding: 0;",
          ps: "list-style-type: none; margin: 0; padding: 0;",
        },
      },
      {
        slug: "tables-styling",
        title: { en: "Styling Tables", ps: "د جدولونو سټایل" },
        body: {
          en: `Raw HTML tables look plain, but a few CSS rules transform them. Border-collapse set to collapse merges neighbouring cell borders into single clean lines. Padding inside th and td cells gives the data room to breathe, and text-align controls how values line up.

Striped rows, made by styling every even row with a light background, help eyes track across wide tables. A hover highlight on rows adds feedback, and a coloured header row separates titles from data at a glance.`,
          ps: `خام HTML جدولونه ساده ښکاري، خو څو CSS قانونه یې بدلوي. Border-collapse په collapse ټاکل ګاونډي د خانو پولې په یوو پاکو کرښو بدلوي. د th او td خانو دننه padding معلوماتو ته ساه ورکوي، او text-align کنټرولوي چې ارزښتونه څنګه برابر شي.

پټې کرښې، چې هره جفت کرښه په سپک شالید سټایل شي، سترګو سره مرسته کوي چې په پراخو جدولونو کې لار تعقیب کړي. په کرښو hover روښانه کول غبرګون ور اضافه کوي، او رنګینه سرلیک کرښه سرلیکونه له معلوماتو په یو نظر جلا کوي.`,
        },
        code: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border: 1px solid #cccccc;
  padding: 10px;
  text-align: left;
}
th {
  background-color: #0b3d91;
  color: white;
}
tr:nth-child(even) {
  background-color: #f2f6fc;
}`,
        output: `A full-width table with single clean borders, a dark blue header row, and alternating pale row stripes.`,
        exercise: {
          en: "Make table cells have 8 pixels of padding and collapsed borders.",
          ps: "د جدول خانو ته 8 پکسل padding او یوځای شوې پولې ورکړئ.",
        },
        answer: {
          en: "table { border-collapse: collapse; } th, td { padding: 8px; }",
          ps: "table { border-collapse: collapse; } th, td { padding: 8px; }",
        },
      },
      {
        slug: "display",
        title: { en: "The Display Property", ps: "د Display ځانګړتیا" },
        body: {
          en: `Display is one of the most important CSS properties because it controls how elements behave in layout. Block elements take a full line, inline elements flow within text, and inline-block elements flow like text but accept width and height like blocks. None hides an element completely, as if it were not in the page.

Menus often turn list items into inline-block or flex items. Hiding with display none also removes the element from screen readers, so use it only for content that should truly disappear.`,
          ps: `Display د CSS تر ټولو مهمو ځانګړتیاوو څخه ده ځکه کنټرولوي چې عناصر په ډیزاین کې څنګه چلند کوي. Block عناصر بشپړه کرښه نیسي، inline عناصر په متن کې بهېږي، او inline-block عناصر د متن په څېر بهېږي خو د block په څېر width او height مني. None عنصر په بشپړه توګه پټوي، لکه په پاڼه کې چې نه وي.

مینوګانې اکثراً د لېست توکي inline-block یا flex توکي کوي. په display none پټول عنصر له سکرین لوستونکو هم لرې کوي، نو یوازې د هغې منځپانګې لپاره یې وکاروئ چې واقعاً باید ورکه شي.`,
        },
        code: `nav li {
  display: inline-block;
  margin-right: 16px;
}
.hidden-note {
  display: none;
}
span.badge {
  display: inline-block;
  width: 90px;
  text-align: center;
}`,
        output: `Menu items sit side by side, the hidden note vanishes, and badges become fixed-width boxes flowing within text.`,
        exercise: {
          en: "Hide an element completely so it takes no space on the page.",
          ps: "یو عنصر په بشپړه توګه پټ کړئ ترڅو په پاڼه کې هېڅ ځای ونه نیسي.",
        },
        answer: {
          en: "display: none;",
          ps: "display: none;",
        },
      },
      {
        slug: "position",
        title: { en: "Positioning", ps: "ځای پر ځای کول (Position)" },
        body: {
          en: `Position controls how an element is placed. Static is the normal flow. Relative moves an element from its normal spot while keeping its original space. Absolute removes it from the flow and positions it against the nearest positioned ancestor. Fixed pins it to the screen even while scrolling, and sticky sticks after scrolling past a point.

Top, right, bottom, and left offsets work with these values. A classic pattern is a relative card containing an absolute badge in its corner, and a fixed or sticky header that keeps navigation always reachable.`,
          ps: `Position کنټرولوي چې عنصر څنګه ځای پر ځای شي. Static عادي بهیر دی. Relative عنصر له خپل عادي ځای څخه خوځوي خو اصلي ځای یې ساتي. Absolute یې له بهیر څخه لرې کوي او د نږدې positioned نیکه په وړاندې یې ځای پر ځای کوي. Fixed یې په سکرین نښلوي حتی د سکرول پر مهال، او sticky له یوې نقطې تېرېدو وروسته نښلي.

د top، right، bottom او left واټنونه له دې ارزښتونو سره کار کوي. کلاسیکه نمونه relative کارت دی چې په کونج کې یې absolute نښه وي، او fixed یا sticky header چې تګ راتګ تل د لاسرسي وړ ساتي.`,
        },
        code: `.card {
  position: relative;
}
.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}
header {
  position: sticky;
  top: 0;
}`,
        output: `The badge sits in the top-right corner of its card, and the header sticks to the top of the screen while scrolling.`,
        exercise: {
          en: "Pin a chat button to the bottom-right corner of the screen.",
          ps: "د چټ تڼۍ د سکرین په لاندې ښي کونج کې ونښلوئ.",
        },
        answer: {
          en: "position: fixed; bottom: 20px; right: 20px;",
          ps: "position: fixed; bottom: 20px; right: 20px;",
        },
      },
      {
        slug: "overflow-and-z-index",
        title: { en: "Overflow and Z-Index", ps: "Overflow او Z-Index" },
        body: {
          en: `Overflow decides what happens when content is bigger than its box. Visible lets it spill out, hidden clips it, scroll always shows scrollbars, and auto shows them only when needed. Auto is usually the friendly choice for code blocks and side panels.

Z-index controls stacking order for positioned elements: higher numbers appear in front. It only works on elements with a position other than static, which is the most common reason a z-index seems to be ignored.`,
          ps: `Overflow پرېکړه کوي چې څه وشي کله چې منځپانګه تر خپل بکس لویه وي. Visible یې بهر ته پرېږدي، hidden یې پرې کوي، scroll تل سکرول بارونه ښيي، او auto یې یوازې د اړتیا پر مهال ښيي. Auto معمولاً د کوډ بلاکونو او اړخ پینلونو لپاره دوستانه انتخاب دی.

Z-index د positioned عناصرو د پرت ترتیب کنټرولوي: لوړې شمېرې مخکې ښکاري. دا یوازې په هغو عناصرو کار کوي چې position یې static نه وي، چې تر ټولو عام لامل دی چې z-index له پامه غورځېدلی ښکاري.`,
        },
        code: `pre {
  overflow-x: auto;
}
.modal {
  position: fixed;
  z-index: 100;
}
header {
  position: sticky;
  z-index: 50;
}`,
        output: `Long code lines scroll sideways inside their block, and the modal window stacks above the sticky header.`,
        exercise: {
          en: "Make a box scroll vertically when its content is too tall.",
          ps: "یو بکس عمودي سکرول کړئ کله چې منځپانګه یې ډېره لوړه وي.",
        },
        answer: {
          en: "Set a max-height and overflow-y: auto; on the box.",
          ps: "په بکس کې max-height او overflow-y: auto; وټاکئ.",
        },
      },
      {
        slug: "float-and-clear",
        title: { en: "Float and Clear", ps: "Float او Clear" },
        body: {
          en: `Float was designed to let text wrap around images, and for years it was also used for whole layouts. A floated element moves to the left or right while following content flows around it. The clear property forces an element below floated neighbours.

Modern layout tools like flexbox and grid have replaced float for page structure, but float is still perfect for its original job: a photo inside an article with text wrapping beside it. Knowing float also helps you maintain older websites.`,
          ps: `Float د دې لپاره ډیزاین شوی و چې متن د انځورونو شاوخوا وبهېږي، او کلونه د بشپړو ډیزاینونو لپاره هم کارېده. Float شوی عنصر کیڼ یا ښي ته ځي او ورپسې منځپانګه یې شاوخوا بهېږي. د clear ځانګړتیا عنصر د float شویو ګاونډیانو لاندې اړ کوي.

عصري ډیزاین وسیلو لکه flexbox او grid د پاڼې جوړښت لپاره float بدل کړی، خو float لا هم د خپل اصلي کار لپاره بشپړ دی: په مقاله کې انځور چې متن یې څنګ ته بهېږي. د float پوهېدل تاسو سره د زړو وېب پاڼو په ساتلو کې هم مرسته کوي.`,
        },
        code: `img.article-photo {
  float: right;
  margin: 0 0 12px 16px;
  width: 220px;
}
.footer-note {
  clear: both;
}`,
        output: `The article photo sits at the right with text wrapping around it, and the footer note starts below the photo.`,
        exercise: {
          en: "Float an image to the left with space between it and the text.",
          ps: "یو انځور کیڼ ته float کړئ د هغه او متن ترمنځ په واټن سره.",
        },
        answer: {
          en: "float: left; margin-right: 16px; margin-bottom: 10px;",
          ps: "float: left; margin-right: 16px; margin-bottom: 10px;",
        },
      },
      {
        slug: "combinators",
        title: { en: "Combinators", ps: "Combinators (اړیکې)" },
        body: {
          en: `Combinators select elements based on their relationship to other elements. A space means descendant: nav a selects every link inside nav at any depth. The greater-than sign means direct child only. A plus sign selects the very next sibling, and a tilde selects all following siblings.

These selectors keep your HTML clean because you do not need a class on every element. For example, article p styles paragraphs only inside articles, leaving other paragraphs untouched.`,
          ps: `Combinators عناصر د نورو عناصرو سره د اړیکې پر بنسټ ټاکي. واټن یعنې اولاد: nav a په nav کې هر لینک په هر ژوروالي ټاکي. د لوی نښه یعنې یوازې مستقیم ماشوم. جمع نښه سم ورپسې ورور ټاکي، او tilde ټول ورپسې وروڼه ټاکي.

دا selectors ستاسو HTML پاک ساتي ځکه په هر عنصر class ته اړتیا نه لرئ. د بېلګې په توګه، article p یوازې د مقالو دننه پراګرافونه سټایل کوي، نور پراګرافونه نه لمس کوي.`,
        },
        code: `nav a {
  color: white;
}
ul > li {
  font-weight: bold;
}
h2 + p {
  margin-top: 0;
}
h2 ~ p {
  color: #444444;
}`,
        output: `White links inside navigation, bold direct list items, no top margin on the paragraph right after a heading, and grey paragraphs after headings.`,
        exercise: {
          en: "Select only the paragraphs that are direct children of a section.",
          ps: "یوازې هغه پراګرافونه وټاکئ چې د section مستقیم ماشومان وي.",
        },
        answer: {
          en: "section > p { ... }",
          ps: "section > p { ... }",
        },
      },
      {
        slug: "pseudo-classes",
        title: { en: "Pseudo-Classes", ps: "Pseudo-Classes" },
        body: {
          en: `A pseudo-class selects elements in a particular state or position, written with a colon after the selector. Hover and focus react to the user, first-child and last-child target ends of a group, and nth-child targets patterns like every second row. Not selects everything except what you describe.

Focus styling deserves special attention: keyboard users rely on a visible outline to know where they are. Never remove the focus outline without replacing it with something equally clear.`,
          ps: `Pseudo-class عناصر په ځانګړي حالت یا ځای کې ټاکي، د selector وروسته په کولون لیکل کېږي. Hover او focus کارونکي ته غبرګون ښيي، first-child او last-child د ډلې پایونه په نښه کوي، او nth-child نمونې لکه هره دویمه کرښه په نښه کوي. Not هر څه ټاکي پرته له هغه چې تاسو یې تشریح کوئ.

د focus سټایل ځانګړې پاملرنې وړ دی: کیبورډ کاروونکي په ښکاره پوله تکیه کوي چې پوه شي چېرته دي. هېڅکله د focus پوله مه لرې کوئ پرته له دې چې په همدومره روښانه څه یې بدل کړئ.`,
        },
        code: `button:hover {
  background-color: #1256c4;
}
input:focus {
  outline: 3px solid #ffd166;
}
li:first-child {
  font-weight: bold;
}
li:nth-child(odd) {
  background-color: #f7f9fc;
}`,
        output: `Buttons brighten on hover, focused inputs get a clear yellow outline, the first list item is bold, and odd items are shaded.`,
        exercise: {
          en: "Bold the last item of a list using a pseudo-class.",
          ps: "د pseudo-class په کارولو سره د لېست وروستی توکی غټ کړئ.",
        },
        answer: {
          en: "li:last-child { font-weight: bold; }",
          ps: "li:last-child { font-weight: bold; }",
        },
      },
      {
        slug: "pseudo-elements",
        title: { en: "Pseudo-Elements", ps: "Pseudo-Elements" },
        body: {
          en: `Pseudo-elements style a part of an element, written with a double colon. First-line and first-letter target the opening of a paragraph, selection styles text the visitor highlights, and marker styles list bullets. Before and after insert generated content at the start or end of an element.

Generated content is decorative, so never hide essential information in it; screen readers may or may not announce it. A common use is adding a small arrow or quote mark without extra HTML.`,
          ps: `Pseudo-elements د عنصر یوه برخه سټایل کوي، په دوه کولونونو لیکل کېږي. First-line او first-letter د پراګراف پیل په نښه کوي، selection هغه متن سټایل کوي چې لیدونکی یې روښانه کوي، او marker د لېست ټکي سټایل کوي. Before او after د عنصر په پیل یا پای کې جوړه شوې منځپانګه اچوي.

جوړه شوې منځپانګه ښکلایي ده، نو اړین معلومات هېڅکله پکې مه پټوئ؛ سکرین لوستونکي ښايي اعلان یې کړي یا نه. عامه کارونه یې د کوچني غشي یا نقل نښې ور اضافه کول دي پرته له اضافي HTML څخه.`,
        },
        code: `p.intro::first-letter {
  font-size: 32px;
  font-weight: bold;
  color: #0b3d91;
}
::selection {
  background-color: #ffd166;
}
a.external::after {
  content: " ↗";
}`,
        output: `A large decorative first letter, yellow highlighted text when selected, and a small arrow after external links.`,
        exercise: {
          en: "Style the first line of every article paragraph in small caps effect using bold.",
          ps: "د pseudo-element په کارولو سره د هرې مقالې پراګراف لومړۍ کرښه غټه کړئ.",
        },
        answer: {
          en: "article p::first-line { font-weight: bold; }",
          ps: "article p::first-line { font-weight: bold; }",
        },
      },
      {
        slug: "opacity-and-shadows",
        title: { en: "Opacity and Shadows", ps: "شفافیت او سیوري" },
        body: {
          en: `Opacity makes an entire element transparent, from 1 fully solid to 0 invisible, including its text and children. If you only want a transparent background, use an rgba colour instead so the text stays solid. This difference is a frequent source of washed-out headings.

Box-shadow adds depth with horizontal offset, vertical offset, blur, and colour. Text-shadow does the same for letters. Subtle shadows lift cards off the page; heavy shadows look dated, so keep them soft and light.`,
          ps: `Opacity بشپړ عنصر شفاف کوي، له 1 بشپړ کلک څخه تر 0 نه لیدل کېدونکي پورې، د متن او ماشومانو په ګډون. که یوازې شفاف شالید غواړئ، rgba رنګ وکاروئ ترڅو متن کلک پاتې شي. دا توپیر د مړو سرلیکونو پرله پسې سرچینه ده.

Box-shadow په افقي واټن، عمودي واټن، blur او رنګ سره ژوروالی ور اضافه کوي. Text-shadow همدا کار تورو ته کوي. نرم سیوري کارتونه له پاڼې پورته کوي؛ درانه سیوري زاړه ښکاري، نو نرم او سپک یې وساتئ.`,
        },
        code: `.card {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}
.overlay {
  background-color: rgba(11, 61, 145, 0.85);
  color: white;
}
h1 {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);
}`,
        output: `Cards float with a soft shadow, the overlay is mostly-opaque blue with solid white text, and headings carry a gentle shadow.`,
        exercise: {
          en: "Add a soft shadow under a card.",
          ps: "د کارت لاندې نرم سیوری ور اضافه کړئ.",
        },
        answer: {
          en: "box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);",
          ps: "box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);",
        },
      },
      {
        slug: "navigation-bar",
        title: { en: "Navigation Bar", ps: "د تګ راتګ بار" },
        body: {
          en: `A navigation bar is usually a list of links styled into a horizontal bar. Remove the list markers, lay the items out with flexbox, and give each link padding so the clickable area is generous. A background colour and a hover effect complete the familiar pattern.

On small screens, allow the bar to wrap or stack vertically with a media query so links never squeeze or overflow. Mark the current page link with an active class so visitors know where they are.`,
          ps: `د تګ راتګ بار معمولاً د لینکونو لېست دی چې په افقي بار سټایل شوی وي. د لېست نښې لرې کړئ، توکي په flexbox کېږدئ، او هر لینک ته padding ورکړئ ترڅو د کلیک ځای لوی وي. شالید رنګ او hover اغېز پېژندل شوې نمونه بشپړوي.

په کوچنیو سکرینونو کې، بار ته اجازه ورکړئ چې په media query سره وپېچل شي یا عمودي ولاړ شي ترڅو لینکونه هېڅکله ونه نښتي یا ونه وځي. د اوسنۍ پاڼې لینک په active class نښه کړئ ترڅو لیدونکي پوه شي چېرته دي.`,
        },
        code: `nav ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  display: flex;
  background-color: #0b3d91;
}
nav a {
  display: block;
  color: white;
  padding: 14px 18px;
  text-decoration: none;
}
nav a:hover, nav a.active {
  background-color: #1256c4;
}`,
        output: `A dark blue horizontal menu bar with white padded links that brighten on hover and on the current page.`,
        exercise: {
          en: "Why give navigation links padding instead of margins?",
          ps: "ولې د تګ راتګ لینکونو ته د margin پر ځای padding ورکوئ؟",
        },
        answer: {
          en: "Padding grows the clickable area of the link itself, making it easier to tap, while margin only adds space outside it.",
          ps: "Padding په خپله د لینک د کلیک ځای لویوي، چې ټکول یې اسانه کوي، خو margin یوازې بهر واټن ور اضافه کوي.",
        },
      },
      {
        slug: "grid-layout",
        title: { en: "Grid Layout", ps: "Grid ډیزاین" },
        body: {
          en: `CSS grid arranges items in rows and columns at the same time, which makes it ideal for galleries, dashboards, and page layouts. You define columns with grid-template-columns, often using the fr unit to share free space, and gap controls the spacing between tracks.

The repeat function with auto-fit and minmax creates responsive columns without media queries: cards flow into as many columns as fit. Grid items can also span several columns or rows for featured content.`,
          ps: `CSS grid توکي په یو وخت کې په کرښو او ستنو کې تنظیموي، چې د ګالریو، ډشبورډونو او پاڼې ډیزاینونو لپاره یې مثالی کوي. تاسو ستنې په grid-template-columns تعریفوئ، اکثراً fr واحد کاروئ چې ازاد ځای شریک کړي، او gap د لارو ترمنځ واټن کنټرولوي.

د repeat فنکشن له auto-fit او minmax سره پرته له media queries responsive ستنې جوړوي: کارتونه هومره ستنو کې بهېږي چې ځای شي. Grid توکي کولای شي د ځانګړې منځپانګې لپاره څو ستنې یا کرښې هم ونیسي.`,
        },
        code: `.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.featured {
  grid-column: span 2;
}`,
        output: `Gallery cards arrange themselves into as many 220-pixel-minimum columns as the screen allows, with the featured card twice as wide.`,
        exercise: {
          en: "Create a three-column grid with equal columns and 20 pixel gaps.",
          ps: "درې ستنې grid جوړ کړئ چې ستنې یې برابرې وي او 20 پکسل واټن ولري.",
        },
        answer: {
          en: "display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px;",
          ps: "display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px;",
        },
      },
      {
        slug: "transforms",
        title: { en: "Transforms", ps: "Transforms (بدلونونه)" },
        body: {
          en: `Transform moves, rotates, scales, or skews an element without affecting the layout around it. Translate shifts it, rotate turns it by degrees, and scale grows or shrinks it. Because transforms are visual only, neighbours do not move, which makes them perfect for hover effects.

A common pattern scales a card slightly on hover so it feels alive. Combine transform with transition and the movement becomes smooth instead of jumping.`,
          ps: `Transform عنصر خوځوي، څرخوي، لویوي یا کږوي پرته له دې چې شاوخوا ډیزاین اغېزمن کړي. Translate یې لېږدوي، rotate یې په درجو څرخوي، او scale یې لویوي یا کوچنی کوي. ځکه transforms یوازې بصري دي، ګاونډیان نه خوځېږي، چې د hover اغېزو لپاره یې بشپړ کوي.

عامه نمونه کارت په hover لږ لویوي ترڅو ژوندی احساس شي. Transform له transition سره یوځای کړئ او خوځښت نرم کېږي، نه ټوپ وهي.`,
        },
        code: `.card {
  transition: transform 0.3s ease;
}
.card:hover {
  transform: translateY(-6px) scale(1.02);
}
.badge {
  transform: rotate(-8deg);
}`,
        output: `Cards lift and grow slightly on hover with a smooth motion, and badges sit at a playful angle.`,
        exercise: {
          en: "Rotate an element by 45 degrees.",
          ps: "یو عنصر 45 درجې وڅرخوئ.",
        },
        answer: {
          en: "transform: rotate(45deg);",
          ps: "transform: rotate(45deg);",
        },
      },
      {
        slug: "transitions",
        title: { en: "Transitions", ps: "Transitions (لېږدونه)" },
        body: {
          en: `Transitions animate property changes smoothly over time. You name the property, the duration, and optionally a timing function such as ease or linear. When the property later changes, for example on hover, the browser interpolates between the old and new values.

Only some properties animate well; colours, sizes, opacity, and transforms are smooth, while display switches instantly. Keep durations short, around 0.2 to 0.4 seconds, so the interface feels responsive rather than slow.`,
          ps: `Transitions د ځانګړتیاوو بدلونونه په وخت کې په نرمۍ حرکت کوي. تاسو ځانګړتیا، موده، او په خوښه د وخت فنکشن لکه ease یا linear نوموئ. کله چې ځانګړتیا وروسته بدلېږي، د بېلګې په توګه په hover، براوزر د زړو او نویو ارزښتونو ترمنځ منځګړیتوب کوي.

یوازې ځینې ځانګړتیاوې ښه حرکت کوي؛ رنګونه، اندازې، opacity او transforms نرم دي، خو display سمدستي بدلېږي. مودې لنډې وساتئ، شاوخوا 0.2 تر 0.4 ثانیو، ترڅو انټرفېس ځواب ویونکی احساس شي، نه ورو.`,
        },
        code: `.button {
  background-color: #0b3d91;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.button:hover {
  background-color: #1256c4;
  transform: translateY(-2px);
}`,
        output: `Buttons fade to a brighter blue and rise slightly over a third of a second when hovered.`,
        exercise: {
          en: "Make a colour change animate over half a second.",
          ps: "د رنګ بدلون په نیمه ثانیه کې حرکت وکړئ.",
        },
        answer: {
          en: "transition: color 0.5s ease;",
          ps: "transition: color 0.5s ease;",
        },
      },
      {
        slug: "animations",
        title: { en: "Animations", ps: "Animations (حرکتونه)" },
        body: {
          en: `Keyframes describe an animation as a series of steps, each with property values at a percentage of the total time. You then attach the animation to an element with a name, duration, and optional repetition such as infinite. This powers loaders, pulsing buttons, and entrance effects.

Use animation sparingly and respect visitors who prefer reduced motion by checking the prefers-reduced-motion media query. Constant movement distracts from reading and can make some people feel unwell.`,
          ps: `Keyframes حرکت د ګامونو لړۍ په توګه تشریح کوي، هر یو یې د ټول وخت په سلنه کې د ځانګړتیا ارزښتونه لري. بیا تاسو حرکت عنصر ته په نوم، موده او په خوښه تکرار لکه infinite سره تړئ. دا لوډرونه، ټک وهونکې تڼۍ او د ننوتلو اغېزې چلوي.

حرکت په کمه اندازه وکاروئ او هغو لیدونکو ته درناوی وکړئ چې کم حرکت غوره کوي د prefers-reduced-motion media query په کتلو سره. پرله پسې خوځښت له لوستلو پام اړوي او ځینې خلک ناروغ احساسولای شي.`,
        },
        code: `@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.hero {
  animation: fade-up 0.8s ease both;
}`,
        output: `The hero section fades in while rising gently into place over 0.8 seconds.`,
        exercise: {
          en: "Create keyframes that fade an element from invisible to visible.",
          ps: "داسې keyframes جوړ کړئ چې عنصر له نه لیدل کېدونکي څخه لیدل کېدونکي ته راولي.",
        },
        answer: {
          en: "@keyframes fade { from { opacity: 0; } to { opacity: 1; } } then apply animation: fade 1s;",
          ps: "@keyframes fade { from { opacity: 0; } to { opacity: 1; } } بیا animation: fade 1s; پلي کړئ.",
        },
      },
      {
        slug: "variables",
        title: { en: "CSS Variables", ps: "د CSS متغیرات" },
        body: {
          en: `CSS variables, officially custom properties, store reusable values. You define them with two dashes, usually on the root selector so they are available everywhere, and use them with the var function. Changing one variable updates every rule that uses it, which makes theme colours easy to manage.

Variables can be redefined inside a class or a media query, enabling dark mode with a few lines. They also accept a fallback value in case the variable is not defined.`,
          ps: `د CSS متغیرات، په رسمي ډول custom properties، بیا کارېدونکي ارزښتونه ساتي. تاسو یې په دوو هایفنونو تعریفوئ، معمولاً په root selector کې ترڅو هر ځای شته وي، او په var فنکشن یې کاروئ. یو متغیر بدلول هر قانون تازه کوي چې کاروي یې، چې د موضوع رنګونه اسانه سمبالوي.

متغیرات په class یا media query دننه بیا تعریفېدای شي، چې په څو کرښو dark mode فعالوي. دوی بدیل ارزښت هم مني که متغیر تعریف شوی نه وي.`,
        },
        code: `:root {
  --brand: #0b3d91;
  --accent: #e34f26;
  --radius: 12px;
}
.button {
  background-color: var(--brand);
  border-radius: var(--radius);
}
h2 {
  color: var(--accent, tomato);
}`,
        output: `Buttons and headings take their colours and corner radius from shared variables; editing one line re-themes the site.`,
        exercise: {
          en: "Define a variable for your main colour and use it on headings.",
          ps: "د خپل اصلي رنګ لپاره متغیر تعریف کړئ او په سرلیکونو یې وکاروئ.",
        },
        answer: {
          en: ":root { --main: teal; } h1, h2 { color: var(--main); }",
          ps: ":root { --main: teal; } h1, h2 { color: var(--main); }",
        },
      },
      {
        slug: "project-landing-page",
        title: { en: "Project: Academy Landing Page", ps: "پروژه: د اکاډمۍ پاڼه" },
        body: {
          en: `In this project you style a complete landing page for an academy. Combine a sticky navigation bar, a hero section with a large heading and button, a grid of course cards with shadows and hover lifts, and a footer. Define your colours once as variables and reuse them everywhere.

Add a media query so the navigation stacks and cards become one column on phones. Test at several widths by resizing the browser, and check that text stays readable and buttons stay easy to tap. This single page practices nearly every CSS lesson so far.`,
          ps: `په دې پروژه کې تاسو د اکاډمۍ بشپړه پاڼه سټایل کوئ. Sticky د تګ راتګ بار، په لوی سرلیک او تڼۍ سره hero برخه، د کورس کارتونو grid په سیورو او hover پورته کېدو سره، او footer یوځای کړئ. خپل رنګونه یو ځل د متغیراتو په توګه تعریف کړئ او هر ځای یې بیا وکاروئ.

Media query ور اضافه کړئ ترڅو تګ راتګ په موبایلونو کې ولاړ شي او کارتونه یوې ستنې ته شي. د براوزر اندازې بدلولو سره په څو پلنوالیو کې وازمایئ، او وګورئ چې متن د لوستلو وړ او تڼۍ د ټکولو اسانه پاتې شي. دا یوه پاڼه نږدې هر CSS درس تمرینوي.`,
        },
        code: `:root {
  --brand: #0b3d91;
  --ink: #1c2733;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: var(--ink);
}
header {
  position: sticky;
  top: 0;
  background-color: var(--brand);
}
.hero {
  text-align: center;
  padding: 64px 20px;
  background-color: #e8f4ff;
}
.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
  padding: 24px;
}
.course-card {
  border: 1px solid #d7e3f2;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}
.course-card:hover {
  transform: translateY(-5px);
}
@media (max-width: 600px) {
  .hero { padding: 40px 16px; }
}`,
        output: `A sticky blue header, a centred hero, and a responsive grid of course cards that lift on hover and stack on phones.`,
        exercise: {
          en: "Change the whole page theme by editing only the variable values.",
          ps: "یوازې د متغیراتو ارزښتونو بدلولو سره د ټولې پاڼې موضوع بدله کړئ.",
        },
        answer: {
          en: "Edit --brand and --ink inside :root; every rule using var() updates automatically.",
          ps: "د :root دننه --brand او --ink بدل کړئ؛ هر قانون چې var() کاروي په خپله تازه کېږي.",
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
      {
        slug: "syntax",
        title: { en: "JavaScript Syntax", ps: "د JavaScript نحو" },
        body: {
          en: `Syntax is the set of grammar rules a language follows. In JavaScript, statements usually end with a semicolon, blocks of code sit inside curly braces, and names are case sensitive, so total and Total are different variables. Keywords such as let, const, and function have fixed meanings and cannot be used as names.

JavaScript ignores extra spaces and line breaks, which lets you format code for readability. Consistent indentation is not required by the language, but it is required by every team you will ever work with.`,
          ps: `نحو د ګرامر قانونو ټولګه ده چې ژبه یې تعقیبوي. په JavaScript کې، جملې معمولاً په سیمیکولون ختمېږي، د کوډ بلاکونه په غټو قوسونو کې وي، او نومونه د لویو کوچنیو تورو حساس دي، نو total او Total بېلابېل متغیرات دي. کلیدي ټکي لکه let، const او function ټاکلې معناوې لري او د نومونو په توګه نه شي کارېدای.

JavaScript اضافي واټنونه او کرښې ماتېدل له پامه غورځوي، چې تاسو ته اجازه درکوي کوډ د لوستلو لپاره تنظیم کړئ. یو شان منظم کول د ژبې اړتیا نه ده، خو د هرې ډلې اړتیا ده چې تاسو به ورسره کار کوئ.`,
        },
        code: `let studentName = "Hana";
const course = "JavaScript";

if (studentName) {
  console.log(studentName + " studies " + course);
}`,
        output: `Hana studies JavaScript`,
        exercise: {
          en: "Why must variable names match their capitalisation exactly when used later?",
          ps: "ولې د متغیر نومونه باید وروسته کارولو کې سم هماغه لوی کوچني توري ولري؟",
        },
        answer: {
          en: "JavaScript is case sensitive, so studentName and StudentName are treated as two different variables.",
          ps: "JavaScript د لویو کوچنیو تورو حساس دی، نو studentName او StudentName دوه بېلابېل متغیرات ګڼل کېږي.",
        },
      },
      {
        slug: "comments",
        title: { en: "JavaScript Comments", ps: "د JavaScript تبصرې" },
        body: {
          en: `Comments explain code to humans and are ignored when the program runs. Two slashes start a single-line comment, while slash-star and star-slash wrap multi-line comments. Good comments explain why something is done, not what the code obviously does.

Use comments to note tricky decisions, mark unfinished work, or temporarily disable a line while debugging. Delete commented-out code before sharing; version control remembers the old version for you.`,
          ps: `تبصرې کوډ انسانانو ته تشریح کوي او کله چې پروګرام چلېږي له پامه غورځول کېږي. دوه سلیشونه یوې کرښې تبصره پیلوي، او سلیش ستوری او ستوری سلیش څو کرښې تبصرې رانغاړي. ښې تبصرې تشریح کوي ولې یو څه کېږي، نه هغه څه چې کوډ یې په ښکاره کوي.

تبصرې د سختو پرېکړو یادولو، نیمګړي کار نښه کولو، یا د ډیبګ پر مهال کرښې لنډمهاله بندولو لپاره وکاروئ. تبصره شوی کوډ له شریکولو مخکې حذف کړئ؛ version control زړه نسخه درته ساتي.`,
        },
        code: `// Prices are in Afghan afghani
let price = 350;

/*
  Discount applies only
  during the first week.
*/
let discount = 50;

console.log(price - discount); // 300`,
        output: `300`,
        exercise: {
          en: "Write a single-line comment above a variable explaining what it stores.",
          ps: "د متغیر پورته یوې کرښې تبصره ولیکئ چې تشریح کړي څه ساتي.",
        },
        answer: {
          en: "For example: // Number of enrolled students, followed by the let statement.",
          ps: "د بېلګې په توګه: // Number of enrolled students، ورپسې let جمله.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي (Operators)" },
        body: {
          en: `Operators perform actions on values. Arithmetic operators add, subtract, multiply, divide, and give remainders with the percent sign. Assignment operators such as += update a variable in place, and comparison operators test equality and order, returning true or false.

Always compare with triple equals, which checks both value and type, instead of double equals which converts types and causes surprises. Logical operators combine conditions: && means and, || means or, and ! means not.`,
          ps: `عمل کوونکي په ارزښتونو کړنې ترسره کوي. حسابي عمل کوونکي جمع، منفي، ضرب، تقسیم کوي او په سلنه نښه پاتې شونی ورکوي. د ټاکلو عمل کوونکي لکه += متغیر په خپل ځای تازه کوي، او د پرتله کولو عمل کوونکي برابري او ترتیب ازمايي، true یا false راګرځوي.

تل په درې مساوي پرتله وکړئ، چې ارزښت او ډول دواړه ګوري، نه په دوه مساوي چې ډولونه بدلوي او حیرانتیاوې رامنځته کوي. منطقي عمل کوونکي شرایط یوځای کوي: && یعنې او، || یعنې یا، او ! یعنې نه.`,
        },
        code: `let score = 80;
score += 10;              // score is now 90
let passed = score >= 50; // true
let perfect = score === 100; // false
let remainder = 17 % 5;   // 2

console.log(score, passed, perfect, remainder);`,
        output: `90 true false 2`,
        exercise: {
          en: "What is the difference between == and === in JavaScript?",
          ps: "په JavaScript کې د == او === ترمنځ څه توپیر دی؟",
        },
        answer: {
          en: "=== checks value and type without conversion, while == converts types first, so 5 === \"5\" is false but 5 == \"5\" is true.",
          ps: "=== ارزښت او ډول پرته له بدلولو ګوري، خو == لومړی ډولونه بدلوي، نو 5 === \"5\" false دی خو 5 == \"5\" true دی.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "متنونه (Strings)" },
        body: {
          en: `A string is text wrapped in single quotes, double quotes, or backticks. Backtick strings are template literals: they can span several lines and embed values with a dollar sign and braces. The length property tells you how many characters a string contains.

Strings are immutable, meaning methods return new strings instead of changing the original. You join strings with the plus operator or, more readably, with template literals. Escape special characters with a backslash when a quote must appear inside its own string.`,
          ps: `String هغه متن دی چې په یوو کوټېشنونو، دوو کوټېشنونو یا backtickونو کې وي. Backtick متنونه template literals دي: په څو کرښو غځېدای شي او ارزښتونه په ډالر نښه او قوسونو کې ځای پر ځای کولای شي. د length ځانګړتیا درته وايي چې string څومره توري لري.

Stringونه نه بدلېدونکي دي، یعنې مېتودونه نوي stringونه راګرځوي، اصلي نه بدلوي. تاسو stringونه په جمع عمل کوونکي یا، په لوستلو وړ ډول، په template literals سره یوځای کوئ. ځانګړي توري په backslash escape کړئ کله چې کوټېشن باید په خپل string کې راښکاره شي.`,
        },
        code: `let name = "Bilal";
let course = 'JavaScript';
let message = \`Hello \${name}, welcome to \${course}!\`;

console.log(message);
console.log(message.length);`,
        output: `Hello Bilal, welcome to JavaScript!
36`,
        exercise: {
          en: "Build a greeting with a template literal that includes a name variable.",
          ps: "په template literal سره سلام جوړ کړئ چې د نوم متغیر پکې وي.",
        },
        answer: {
          en: "Use backticks and embed the variable: `Hello ${name}!`",
          ps: "Backtickونه وکاروئ او متغیر ځای پر ځای کړئ: `Hello ${name}!`",
        },
      },
      {
        slug: "string-methods",
        title: { en: "String Methods", ps: "د String مېتودونه" },
        body: {
          en: `String methods transform and inspect text. ToUpperCase and toLowerCase change casing, trim removes surrounding spaces, and includes tests whether a piece of text exists inside. Slice extracts part of a string by position, and replace swaps one piece for another.

Split breaks a string into an array at a separator, which is perfect for turning a comma-separated list into items. Remember that positions start at zero, so the first character is at index 0.`,
          ps: `د string مېتودونه متن بدلوي او ګوري. ToUpperCase او toLowerCase لوی کوچني توري بدلوي، trim شاوخوا واټنونه لرې کوي، او includes ازمايي چې د متن ټوټه دننه شته که نه. Slice د ځای له مخې د string برخه راوباسي، او replace یوه ټوټه په بله بدلوي.

Split string په جلا کوونکي په array ماتوي، چې د کاما جلا لېست توکو ته اړولو لپاره بشپړ دی. په یاد ولرئ چې ځایونه له صفر پیلېږي، نو لومړی توری په index 0 کې دی.`,
        },
        code: `let text = "  Learn JavaScript daily  ";
console.log(text.trim().toUpperCase());
console.log(text.includes("JavaScript"));
console.log("java,python,css".split(","));`,
        output: `LEARN JAVASCRIPT DAILY
true
[ 'java', 'python', 'css' ]`,
        exercise: {
          en: "Turn the string \"kabul,herat\" into an array of two city names.",
          ps: "\"kabul,herat\" string د دوو ښارونو نومونو array ته واړوئ.",
        },
        answer: {
          en: "Use split with a comma: \"kabul,herat\".split(\",\") gives ['kabul', 'herat'].",
          ps: "په کاما split وکاروئ: \"kabul,herat\".split(\",\") ['kabul', 'herat'] ورکوي.",
        },
      },
      {
        slug: "numbers-and-math",
        title: { en: "Numbers and Math", ps: "شمېرې او ریاضي" },
        body: {
          en: `JavaScript has one number type for integers and decimals. Division by zero gives Infinity rather than an error, and invalid maths gives NaN, meaning not a number. The Math object provides rounding, powers, square roots, minimum and maximum, and random numbers.

Math.random returns a decimal from 0 up to but not including 1; multiply and floor it to simulate dice and random choices. For money, beware floating point rounding and consider storing whole units such as paisa or cents.`,
          ps: `JavaScript د بشپړو او لسیزو شمېرو لپاره یو number ډول لري. په صفر تقسیم د تېروتنې پر ځای Infinity ورکوي، او ناسمه ریاضي NaN ورکوي، یعنې شمېره نه ده. د Math object ګردول، توان، مربع ریښې، لږ تر لږه او ډېر تر ډېره، او تصادفي شمېرې وړاندې کوي.

Math.random له 0 څخه تر 1 پورې (1 نه شامل) لسیزه راګرځوي؛ ضرب او floor یې کړئ چې ډایس او تصادفي انتخابونه جوړ کړئ. د پیسو لپاره، د floating point ګردولو څخه ځان وساتئ او بشپړ واحدونه لکه پیسې یا سینټونه ساتل په پام کې ونیسئ.`,
        },
        code: `console.log(Math.round(4.6));   // 5
console.log(Math.floor(4.9));   // 4
console.log(Math.max(12, 45, 7)); // 45
let dice = Math.floor(Math.random() * 6) + 1;
console.log(dice >= 1 && dice <= 6); // true`,
        output: `5
4
45
true`,
        exercise: {
          en: "Generate a random whole number from 1 to 10.",
          ps: "له 1 تر 10 پورې تصادفي بشپړه شمېره جوړه کړئ.",
        },
        answer: {
          en: "Math.floor(Math.random() * 10) + 1",
          ps: "Math.floor(Math.random() * 10) + 1",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: `An array stores an ordered list of values in one variable, written with square brackets. Items are reached by index starting at zero, and the length property counts them. Arrays can hold mixed types, though keeping one type per array makes code clearer.

You can change an item by assigning to its index, and loop through all items with for...of or forEach. Nested arrays model tables and grids, where each inner array is a row.`,
          ps: `Array په یوه متغیر کې د ارزښتونو ترتیب شوی لېست ساتي، په مربع قوسونو لیکل کېږي. توکو ته په index رسېږئ چې له صفر پیلېږي، او length ځانګړتیا یې شمېري. Arrayګانې ګډ ډولونه ساتلای شي، خو په هر array کې یو ډول ساتل کوډ روښانه کوي.

تاسو توکی د index ته په ټاکلو بدلاولای شئ، او په for...of یا forEach سره په ټولو توکو لوپ کولای شئ. دننه arrayګانې جدولونه او gridونه جوړوي، چېرې چې هره دننه array یوه کرښه ده.`,
        },
        code: `let courses = ["Java", "Python", "CSS"];
console.log(courses[0]);      // Java
console.log(courses.length);  // 3
courses[1] = "JavaScript";
for (let course of courses) {
  console.log(course);
}`,
        output: `Java
3
Java
JavaScript
CSS`,
        exercise: {
          en: "Print the last item of an array without knowing its length.",
          ps: "د array وروستی توکی چاپ کړئ پرته له دې چې اوږدوالی یې وپېژنئ.",
        },
        answer: {
          en: "Use courses[courses.length - 1], because indexes end one below the length.",
          ps: "courses[courses.length - 1] وکاروئ، ځکه indexونه تر اوږدوالي یو کم ختمېږي.",
        },
      },
      {
        slug: "array-methods",
        title: { en: "Array Methods", ps: "د Array مېتودونه" },
        body: {
          en: `Array methods add, remove, search, and transform items. Push adds to the end, pop removes from the end, unshift and shift work at the start, and includes tests membership. Map builds a new array by transforming each item, filter keeps items that pass a test, and reduce combines items into one value.

These three transforming methods are the heart of modern JavaScript data work. They do not change the original array, which makes code easier to reason about and debug.`,
          ps: `د array مېتودونه توکي ور اضافه کوي، لرې کوي، لټوي او بدلوي. Push پای ته ور اضافه کوي، pop له پای څخه لرې کوي، unshift او shift په پیل کې کار کوي، او includes غړیتوب ازمايي. Map هر توکی په بدلولو نوی array جوړوي، filter هغه توکي ساتي چې ازموینه تېروي، او reduce توکي په یوه ارزښت یوځای کوي.

دا درې بدلونکي مېتودونه د عصري JavaScript معلوماتو کار زړه دی. دوی اصلي array نه بدلوي، چې کوډ د پوهېدو او ډیبګ اسانه کوي.`,
        },
        code: `let scores = [45, 80, 62, 95];
scores.push(70);
let passed = scores.filter(s => s >= 50);
let doubled = passed.map(s => s * 2);
let total = scores.reduce((sum, s) => sum + s, 0);
console.log(passed);
console.log(doubled);
console.log(total);`,
        output: `[ 80, 62, 95, 70 ]
[ 160, 124, 190, 140 ]
352`,
        exercise: {
          en: "Use filter to keep only numbers greater than 10 from [4, 15, 8, 22].",
          ps: "Filter وکاروئ چې له [4, 15, 8, 22] څخه یوازې تر 10 لویې شمېرې وساتئ.",
        },
        answer: {
          en: "[4, 15, 8, 22].filter(n => n > 10) gives [15, 22].",
          ps: "[4, 15, 8, 22].filter(n => n > 10) [15, 22] ورکوي.",
        },
      },
      {
        slug: "objects",
        title: { en: "Objects", ps: "Objectونه" },
        body: {
          en: `An object groups related data as name and value pairs inside curly braces. You read values with dot notation or bracket notation, and you can add or change properties at any time. Objects model real things: a student has a name, an age, and a course.

Functions stored inside objects are called methods and can use this to refer to their own object. Arrays of objects are how most real data arrives from servers, so this pattern appears everywhere in web development.`,
          ps: `Object اړوند معلومات د نوم او ارزښت جوړو په توګه په غټو قوسونو کې ډله کوي. تاسو ارزښتونه په ټکي نښې یا قوس نښې لولئ، او هر وخت ځانګړتیاوې ور اضافه یا بدلاولای شئ. Objectونه اصلي شیان جوړوي: زده کوونکی نوم، عمر او کورس لري.

هغه فنکشنونه چې د objectونو دننه ساتل شوي وي مېتودونه بلل کېږي او کولای شي this وکاروي چې خپل object ته اشاره وکړي. د objectونو arrayګانې هغه لاره ده چې ډېری اصلي معلومات له سرورونو راځي، نو دا نمونه د وېب پراختیا هر ځای راځي.`,
        },
        code: `let student = {
  name: "Maryam",
  age: 19,
  course: "Java",
  greet() {
    return "Hello, I am " + this.name;
  }
};
console.log(student.name);
console.log(student.greet());
student.city = "Kabul";
console.log(student.city);`,
        output: `Maryam
Hello, I am Maryam
Kabul`,
        exercise: {
          en: "Create an object for a book with title and pages, then print the title.",
          ps: "د کتاب لپاره object جوړ کړئ چې title او pages ولري، بیا title چاپ کړئ.",
        },
        answer: {
          en: "let book = { title: \"Java Basics\", pages: 240 }; console.log(book.title);",
          ps: "let book = { title: \"Java Basics\", pages: 240 }; console.log(book.title);",
        },
      },
      {
        slug: "dates",
        title: { en: "Dates", ps: "نېټې (Dates)" },
        body: {
          en: `The Date object represents a moment in time. Creating one with no arguments gives the current date and time, and methods such as getFullYear, getMonth, and getDate extract the parts. Months count from zero, so January is 0 and December is 11, a classic beginner trap.

To display a date for humans, toLocaleDateString formats it for a language and region. Subtracting two dates gives the difference in milliseconds, which you can convert into days for countdowns and ages.`,
          ps: `د Date object په وخت کې یوه شېبه ښيي. پرته له argumentونو جوړول یې اوسنۍ نېټه او وخت ورکوي، او مېتودونه لکه getFullYear، getMonth او getDate برخې راوباسي. میاشتې له صفر شمېرل کېږي، نو جنوري 0 او ډسمبر 11 ده، کلاسیک د پیل کونکي جال.

انسانانو ته نېټه ښودلو لپاره، toLocaleDateString یې د ژبې او سیمې لپاره تنظیموي. دوې نېټې منفي کول توپیر په ملی ثانیو کې ورکوي، چې تاسو یې د شمېرنې او عمرونو لپاره په ورځو بدلاولای شئ.`,
        },
        code: `let today = new Date();
console.log(today.getFullYear());
let exam = new Date(2026, 0, 15); // 15 January 2026
console.log(exam.toDateString());`,
        output: `The current year, then: Thu Jan 15 2026`,
        exercise: {
          en: "Why does new Date(2026, 0, 15) mean January, not December of the previous year?",
          ps: "ولې new Date(2026, 0, 15) جنوري معنا لري، نه د تېر کال ډسمبر؟",
        },
        answer: {
          en: "Months are zero-based in JavaScript, so 0 is January and 11 is December.",
          ps: "میاشتې په JavaScript کې له صفر پیلېږي، نو 0 جنوري او 11 ډسمبر دی.",
        },
      },
      {
        slug: "switch",
        title: { en: "Switch Statements", ps: "Switch جملې" },
        body: {
          en: `A switch statement compares one value against many cases and runs the matching block. Each case ends with break; without it, execution falls through into the next case, which is occasionally useful but usually a bug. The default case runs when nothing matches.

Switch reads better than a long chain of else-if tests when you compare the same variable against fixed values, such as menu choices or day names. For ranges and complex conditions, if-else remains the right tool.`,
          ps: `Switch جمله یو ارزښت له ډېرو caseونو سره پرتله کوي او سمون لرونکی بلاک چلوي. هر case په break ختمېږي؛ پرته له دې، اجرا بل case ته لوېږي، چې کله ناکله ګټور وي خو معمولاً تېروتنه وي. Default case هغه وخت چلېږي چې هېڅ سمون ونه لري.

Switch تر اوږدې else-if لړۍ ښه لوستل کېږي کله چې تاسو یو متغیر له ټاکلو ارزښتونو سره پرتله کوئ، لکه د مینو انتخابونه یا د ورځو نومونه. د حدونو او پېچلو شرایطو لپاره، if-else سمه وسیله پاتې کېږي.`,
        },
        code: `let day = 3;
let name;
switch (day) {
  case 1: name = "Monday"; break;
  case 2: name = "Tuesday"; break;
  case 3: name = "Wednesday"; break;
  default: name = "Another day";
}
console.log(name);`,
        output: `Wednesday`,
        exercise: {
          en: "What happens if you forget break at the end of a case?",
          ps: "څه کېږي که د case په پای کې break هېر کړئ؟",
        },
        answer: {
          en: "Execution falls through and also runs the next case's code until it reaches a break.",
          ps: "اجرا لوېږي او د بل case کوډ هم چلوي تر هغه چې break ته ورسېږي.",
        },
      },
      {
        slug: "break-and-continue",
        title: { en: "Break and Continue", ps: "Break او Continue" },
        body: {
          en: `Break exits a loop immediately, while continue skips the rest of the current round and moves to the next item. Together they let you stop early when you find what you need, or skip values that do not interest you, without wrapping everything in extra conditions.

Use them with care: a loop with many breaks can be hard to follow. Often a clear condition in the loop header or a filter expresses the same idea more readably.`,
          ps: `Break له لوپ څخه سمدستي وځي، خو continue د اوسني پړاو پاتې برخه پرېږدي او بل توکي ته ځي. یوځای دوی تاسو ته اجازه درکوي ژر ودرېږئ کله چې اړین شی ومومئ، یا هغه ارزښتونه پرېږدئ چې علاقه ورسره نه لرئ، پرته له دې چې هر څه په اضافي شرایطو کې رانغاړئ.

په احتیاط یې وکاروئ: هغه لوپ چې ډېر breakونه لري تعقیبول یې ستونزمن کېدای شي. اکثراً د لوپ په سر کې روښانه شرط یا filter همدا مفکوره په لوستلو وړ ډول بیانوي.`,
        },
        code: `for (let i = 1; i <= 10; i++) {
  if (i === 3) continue; // skip 3
  if (i === 7) break;    // stop at 7
  console.log(i);
}`,
        output: `1
2
4
5
6`,
        exercise: {
          en: "Print numbers 1 to 20 but skip multiples of 5 using continue.",
          ps: "له 1 تر 20 شمېرې چاپ کړئ خو د 5 ضربونه په continue سره پرېږدئ.",
        },
        answer: {
          en: "Inside the loop: if (i % 5 === 0) continue; then console.log(i).",
          ps: "د لوپ دننه: if (i % 5 === 0) continue; بیا console.log(i).",
        },
      },
      {
        slug: "scope",
        title: { en: "Scope", ps: "Scope (ساحه)" },
        body: {
          en: `Scope decides where a variable can be used. Variables declared with let and const inside a block exist only in that block. Variables declared outside any block are global and visible everywhere, which is convenient but risky because any code can change them.

Function scope means variables declared inside a function stay private to it. Prefer the smallest scope possible: declare variables where they are used, and your code becomes easier to test and harder to break by accident.`,
          ps: `Scope پرېکړه کوي چې متغیر چېرته کارېدای شي. هغه متغیرات چې په بلاک کې په let او const اعلان شوي وي یوازې په هماغه بلاک کې وي. هغه متغیرات چې له هر بلاک بهر اعلان شوي وي global دي او هر ځای لیدل کېږي، چې اسانه دی خو خطرناک دی ځکه هر کوډ یې بدلاولای شي.

د فنکشن scope یعنې هغه متغیرات چې د فنکشن دننه اعلان شوي وي ورته شخصي پاتې کېږي. تر ټولو کوچنی ممکن scope غوره کړئ: متغیرات هلته اعلان کړئ چې کارېږي، او ستاسو کوډ د ازموینې اسانه او په تصادفي ډول ماتېدو سخت کېږي.`,
        },
        code: `let course = "Java"; // global

function show() {
  let room = "Lab 2"; // function scope
  console.log(course, room);
}
show();
// console.log(room); // Error: room is not defined here`,
        output: `Java Lab 2`,
        exercise: {
          en: "Why is declaring many global variables risky?",
          ps: "ولې ډېر global متغیرات اعلانول خطرناک دي؟",
        },
        answer: {
          en: "Any part of the program can change them, so bugs become hard to trace and names can collide.",
          ps: "د پروګرام هره برخه یې بدلاولای شي، نو تېروتنې تعقیبول ستونزمن کېږي او نومونه سره ټکر کولای شي.",
        },
      },
      {
        slug: "arrow-functions",
        title: { en: "Arrow Functions", ps: "Arrow فنکشنونه" },
        body: {
          en: `Arrow functions are a shorter way to write functions, using an equals sign and greater-than sign. With one parameter the parentheses are optional, and with a single expression the return keyword and braces can be omitted. They shine as short callbacks inside map, filter, and event handlers.

One important difference: arrow functions do not have their own this; they borrow it from the surrounding code. That behaviour is helpful inside objects' methods and timers, but it means arrows should not be used as object methods themselves.`,
          ps: `Arrow فنکشنونه د فنکشنونو لیکلو لنډه لاره ده، مساوي نښه او لوی نښه کاروي. په یوه parameter سره قوسونه اختیاري دي، او په یوه بیان سره return کلیدي ټکی او قوسونه پرېښودل کېدای شي. دوی د map، filter او event handlerونو دننه لنډ callbackونه ځلېږي.

یو مهم توپیر: arrow فنکشنونه خپل this نه لري؛ له شاوخوا کوډ څخه یې پور اخلي. دا چلند د objectونو مېتودونو او ټایمرونو دننه ګټور دی، خو یعنې arrowونه باید پخپله د object مېتودونو په توګه ونه کارېږي.`,
        },
        code: `const square = n => n * n;
const greet = (name) => "Hello " + name;
let prices = [100, 250, 400];
let withTax = prices.map(p => p * 1.1);

console.log(square(9));
console.log(greet("Sara"));
console.log(withTax);`,
        output: `81
Hello Sara
[ 110, 275, 440 ]`,
        exercise: {
          en: "Rewrite function double(n) { return n * 2; } as an arrow function.",
          ps: "function double(n) { return n * 2; } د arrow فنکشن په توګه بیا ولیکئ.",
        },
        answer: {
          en: "const double = n => n * 2;",
          ps: "const double = n => n * 2;",
        },
      },
      {
        slug: "classes",
        title: { en: "Classes", ps: "کلاسونه (Classes)" },
        body: {
          en: `A class is a blueprint for creating objects with the same structure. The constructor method runs when you create an object with new, and it sets the starting properties. Other methods describe what objects of this class can do.

Classes keep related data and behaviour together and make large programs manageable. Inheritance with extends lets a specialised class reuse a general one, adding or overriding methods as needed.`,
          ps: `کلاس د هغو objectونو جوړولو نقشه ده چې یو جوړښت لري. د constructor مېتود هغه وخت چلېږي چې تاسو په new سره object جوړوئ، او پیل ځانګړتیاوې ټاکي. نور مېتودونه تشریح کوي چې د دې کلاس objectونه څه کولای شي.

کلاسونه اړوند معلومات او چلند یوځای ساتي او لوی پروګرامونه سمبالېدونکي کوي. په extends سره میراث ځانګړي کلاس ته اجازه ورکوي چې عام کلاس بیا وکاروي، د اړتیا سره سم مېتودونه ور اضافه یا بدل کړي.`,
        },
        code: `class Student {
  constructor(name, course) {
    this.name = name;
    this.course = course;
  }
  introduce() {
    return this.name + " studies " + this.course;
  }
}
let s1 = new Student("Omar", "Python");
let s2 = new Student("Laila", "Java");
console.log(s1.introduce());
console.log(s2.introduce());`,
        output: `Omar studies Python
Laila studies Java`,
        exercise: {
          en: "Create a class Book with a constructor taking title and author.",
          ps: "Book کلاس جوړ کړئ چې constructor یې title او author اخلي.",
        },
        answer: {
          en: "class Book { constructor(title, author) { this.title = title; this.author = author; } }",
          ps: "class Book { constructor(title, author) { this.title = title; this.author = author; } }",
        },
      },
      {
        slug: "dom-basics",
        title: { en: "DOM Basics", ps: "د DOM بنسټونه" },
        body: {
          en: `The Document Object Model is the browser's live map of your page: every element becomes an object JavaScript can read and change. You find elements with querySelector using CSS selector syntax, or getElementById for a single id. Then you can change text, styles, classes, and attributes.

Because the DOM is live, changes appear instantly without reloading. This is how menus open, counters update, and error messages appear. Keep a reference to elements you use often instead of searching the page repeatedly.`,
          ps: `Document Object Model د براوزر ژوندۍ نقشه ده ستاسو د پاڼې: هر عنصر هغه object کېږي چې JavaScript یې لوستلای او بدلاولای شي. تاسو عناصر په querySelector سره د CSS selector نحو په کارولو مومئ، یا د یوه id لپاره getElementById. بیا تاسو متن، سټایلونه، classونه او attributes بدلاولای شئ.

ځکه DOM ژوندی دی، بدلونونه سمدستي ښکاري پرته له بیا لوډولو. همداسې مینوګانې پرانېستل کېږي، شمېرونکي تازه کېږي، او د تېروتنې پیغامونه راځي. د هغو عناصرو حواله وساتئ چې ډېر یې کاروئ، نه دا چې پاڼه بیا بیا ولټوئ.`,
        },
        code: `<h1 id="title">Old heading</h1>
<p class="note">First note</p>
<script>
  let title = document.getElementById("title");
  title.textContent = "Welcome to ATAL CODE ACADEMY";
  let note = document.querySelector(".note");
  note.style.color = "teal";
</script>`,
        output: `The heading text changes instantly to the welcome message, and the note paragraph turns teal.`,
        exercise: {
          en: "Select an element with the class card and change its text to \"Done\".",
          ps: "هغه عنصر وټاکئ چې class یې card وي او متن یې \"Done\" ته بدل کړئ.",
        },
        answer: {
          en: "document.querySelector(\".card\").textContent = \"Done\";",
          ps: "document.querySelector(\".card\").textContent = \"Done\";",
        },
      },
      {
        slug: "events",
        title: { en: "Events", ps: "پېښې (Events)" },
        body: {
          en: `Events are things that happen on a page: clicks, key presses, form submissions, and mouse movements. You react by registering a handler with addEventListener, naming the event and the function to run. The handler receives an event object with details such as which key was pressed.

For forms, preventDefault stops the browser from reloading the page so your code can validate and respond. Listening on a parent element and checking the target, called event delegation, handles many children with one handler.`,
          ps: `پېښې هغه شیان دي چې په پاڼه کې کېږي: کلیکونه، کیلي ټکول، د فورمې لېږل، او د موږک خوځښتونه. تاسو په addEventListener سره handler ثبتولو غبرګون ښایئ، پېښه او چلېدونکی فنکشن نوموئ. Handler د پېښې object ترلاسه کوي چې جزئیات لري لکه کومه کیلي وټکول شوه.

د فورمو لپاره، preventDefault براوزر له پاڼې بیا لوډولو دروي ترڅو ستاسو کوډ وګوري او ځواب ورکړي. په پلار عنصر اورېدل او هدف کتل، چې event delegation بلل کېږي، ډېر ماشومان په یوه handler سمبالوي.`,
        },
        code: `<button id="joinBtn">Join course</button>
<p id="msg"></p>
<script>
  let button = document.getElementById("joinBtn");
  button.addEventListener("click", function () {
    document.getElementById("msg").textContent = "Welcome aboard!";
  });
</script>`,
        output: `Clicking the button shows the message "Welcome aboard!" without reloading the page.`,
        exercise: {
          en: "Why call preventDefault in a form submit handler?",
          ps: "ولې د فورمې submit handler کې preventDefault وغواړئ؟",
        },
        answer: {
          en: "It stops the browser's default page reload so your JavaScript can validate the data and respond itself.",
          ps: "دا د براوزر ډیفالټ پاڼه بیا لوډول دروي ترڅو ستاسو JavaScript معلومات وګوري او پخپله ځواب ورکړي.",
        },
      },
      {
        slug: "error-handling",
        title: { en: "Error Handling", ps: "د تېروتنو سمبالول" },
        body: {
          en: `Errors stop a program unless you handle them. Wrapping risky code in try lets you catch failures in the catch block and respond gracefully, such as showing a friendly message. The finally block runs either way, which suits cleanup work.

You can throw your own errors when data is invalid, turning silent wrong results into clear signals. Handle errors at the level where you can actually do something useful; catching and ignoring everything hides bugs.`,
          ps: `تېروتنې پروګرام دروي که تاسو یې سمبال نه کړئ. خطرناک کوډ په try کې رانغاړل تاسو ته اجازه درکوي ناکامۍ په catch بلاک کې ونیسئ او په ښه ډول ځواب ورکړئ، لکه دوستانه پیغام ښودل. Finally بلاک په هر صورت چلېږي، چې پاکولو کار لپاره مناسب دی.

تاسو خپلې تېروتنې throw کولای شئ کله چې معلومات ناسم وي، خاموشې ناسمې پایلې په روښانه نښو بدلوي. تېروتنې په هغه کچه سمبال کړئ چې واقعاً ګټور څه کولای شئ؛ هر څه نیول او له پامه غورځول تېروتنې پټوي.`,
        },
        code: `function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}
try {
  console.log(divide(10, 0));
} catch (error) {
  console.log("Problem:", error.message);
}`,
        output: `Problem: Cannot divide by zero`,
        exercise: {
          en: "Wrap JSON.parse of invalid text in try/catch and print a friendly message.",
          ps: "د ناسم متن JSON.parse په try/catch کې رانغاړئ او دوستانه پیغام چاپ کړئ.",
        },
        answer: {
          en: "try { JSON.parse(\"not json\"); } catch (e) { console.log(\"Invalid data\"); }",
          ps: "try { JSON.parse(\"not json\"); } catch (e) { console.log(\"Invalid data\"); }",
        },
      },
      {
        slug: "json",
        title: { en: "JSON", ps: "JSON" },
        body: {
          en: `JSON is a text format for exchanging data, built from objects and arrays with quoted keys. Servers send JSON, files store JSON, and JavaScript converts between JSON text and live objects with JSON.parse and JSON.stringify. Almost every web API you will use speaks JSON.

JSON allows only strings, numbers, booleans, null, arrays, and objects; functions and undefined disappear during stringify. Always parse incoming JSON inside try/catch, because a malformed response should not crash your page.`,
          ps: `JSON د معلوماتو تبادلې لپاره متن بڼه ده، له objectونو او arrayګانو جوړه شوې چې کیلي یې په کوټېشن کې وي. سرورونه JSON لېږي، فایلونه JSON ساتي، او JavaScript د JSON متن او ژوندیو objectونو ترمنځ په JSON.parse او JSON.stringify بدلوي. نږدې هر وېب API چې تاسو به یې وکاروئ JSON خبرې کوي.

JSON یوازې stringونه، شمېرې، booleanونه، null، arrayګانې او objectونه اجازه ورکوي؛ فنکشنونه او undefined د stringify پر مهال ورکېږي. راتلونکی JSON تل په try/catch کې parse کړئ، ځکه ناسم ځواب باید ستاسو پاڼه ماته نه کړي.`,
        },
        code: `let student = { name: "Hana", course: "Java", score: 92 };
let text = JSON.stringify(student);
console.log(text);
let back = JSON.parse(text);
console.log(back.name, back.score);`,
        output: `{"name":"Hana","course":"Java","score":92}
Hana 92`,
        exercise: {
          en: "Convert the object {city: \"Herat\"} into a JSON string.",
          ps: "{city: \"Herat\"} object په JSON string بدل کړئ.",
        },
        answer: {
          en: "JSON.stringify({ city: \"Herat\" }) gives '{\"city\":\"Herat\"}'.",
          ps: "JSON.stringify({ city: \"Herat\" }) '{\"city\":\"Herat\"}' ورکوي.",
        },
      },
      {
        slug: "callbacks",
        title: { en: "Callbacks and Timers", ps: "Callbacks او ټایمرونه" },
        body: {
          en: `A callback is a function passed to another function to be called later. Timers are the simplest example: setTimeout runs a function once after a delay, and setInterval runs it repeatedly until you clear it. Delays are measured in milliseconds.

Callbacks also power event handlers and older asynchronous APIs. When callbacks nest inside callbacks many levels deep, code becomes hard to read; promises, covered next, were created to flatten that pyramid.`,
          ps: `Callback هغه فنکشن دی چې بل فنکشن ته ورکول کېږي ترڅو وروسته وبلل شي. ټایمرونه تر ټولو ساده بېلګه ده: setTimeout فنکشن یو ځل له ځنډ وروسته چلوي، او setInterval یې بیا بیا چلوي تر هغه چې تاسو یې پاک کړئ. ځنډونه په ملی ثانیو اندازه کېږي.

Callbackونه event handlerونه او زاړه asynchronous APIګانې هم چلوي. کله چې callbackونه په callbackونو کې ډېرې کچې دننه شي، کوډ لوستل ستونزمن کېږي؛ promises، چې بل درس دی، د دې هرم هوارولو لپاره جوړ شول.`,
        },
        code: `console.log("Start");
setTimeout(function () {
  console.log("Two seconds later");
}, 2000);
let count = 0;
let timer = setInterval(function () {
  count++;
  console.log("Tick", count);
  if (count === 3) clearInterval(timer);
}, 1000);`,
        output: `Start
Tick 1
Two seconds later (about the same time as Tick 2)
Tick 3, then the interval stops`,
        exercise: {
          en: "Show a message after 3 seconds using setTimeout.",
          ps: "په setTimeout سره له 3 ثانیو وروسته پیغام وښایئ.",
        },
        answer: {
          en: "setTimeout(() => console.log(\"Time up\"), 3000);",
          ps: "setTimeout(() => console.log(\"Time up\"), 3000);",
        },
      },
      {
        slug: "promises",
        title: { en: "Promises", ps: "Promises (ژمنې)" },
        body: {
          en: `A promise represents a value that will arrive later: it is pending, then either fulfilled with a result or rejected with an error. You react with then for success and catch for failure, and you can chain steps where each returns a new promise.

Promises flatten asynchronous code into a readable sequence instead of nested callbacks. Always attach a catch, because an unhandled rejection can fail silently in production while users stare at a spinner.`,
          ps: `Promise هغه ارزښت ښيي چې وروسته به راشي: pending وي، بیا یا په پایله fulfilled کېږي یا په تېروتنه rejected کېږي. تاسو په then سره بریا او په catch سره ناکامۍ ته غبرګون ښایئ، او ګامونه لړۍ کولای شئ چې هر یو نوی promise راګرځوي.

Promises asynchronous کوډ په لوستلو وړ لړۍ هواروي، نه دننه callbackونه. تل catch ور اضافه کړئ، ځکه نه سمبال شوی rejection په تولید کې په خاموشۍ ناکامېدای شي او کاروونکي spinner ته ګوري.`,
        },
        code: `function loadCourse() {
  return new Promise(function (resolve, reject) {
    setTimeout(() => resolve("Java course loaded"), 1000);
  });
}
loadCourse()
  .then(message => console.log(message))
  .catch(error => console.log("Failed:", error));`,
        output: `After about one second: Java course loaded`,
        exercise: {
          en: "Which method handles a rejected promise?",
          ps: "کوم مېتود rejected promise سمبالوي؟",
        },
        answer: {
          en: "The catch method receives the rejection reason and lets you respond to the failure.",
          ps: "Catch مېتود د rejection لامل ترلاسه کوي او تاسو ته اجازه درکوي ناکامۍ ته ځواب ورکړئ.",
        },
      },
      {
        slug: "async-await",
        title: { en: "Async and Await", ps: "Async او Await" },
        body: {
          en: `Async and await let you write promise-based code that reads like ordinary step-by-step code. Marking a function async makes it return a promise, and await pauses inside it until another promise settles, without blocking the rest of the page.

Wrap awaited calls in try/catch to handle rejections. Await only works inside async functions, and sequential awaits run one after another; when tasks are independent, Promise.all runs them together and waits for all.`,
          ps: `Async او await تاسو ته اجازه درکوي promise پر بنسټ کوډ ولیکئ چې د عادي ګام په ګام کوډ په څېر لوستل کېږي. فنکشن async نښه کول یې promise راګرځوي، او await دننه درېږي تر هغه چې بل promise پرېکړه وکړي، پرته له دې چې د پاڼې پاتې برخه بنده کړي.

Await شوي غوښتنې په try/catch کې رانغاړئ چې rejectionونه سمبال کړئ. Await یوازې د async فنکشنونو دننه کار کوي، او پرله پسې awaitونه یو په بل پسې چلېږي؛ کله چې دندې خپلواکې وي، Promise.all یې یوځای چلوي او ټولو ته انتظار کوي.`,
        },
        code: `function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
async function lesson() {
  console.log("Loading...");
  await wait(1000);
  console.log("Lesson ready");
}
lesson();`,
        output: `Loading...
(after one second) Lesson ready`,
        exercise: {
          en: "Why wrap await calls in try/catch?",
          ps: "ولې await غوښتنې په try/catch کې رانغاړئ؟",
        },
        answer: {
          en: "A rejected promise throws at the await point, so catch lets you show an error message instead of crashing.",
          ps: "Rejected promise د await په نقطه کې throw کوي، نو catch تاسو ته اجازه درکوي د ماتېدو پر ځای د تېروتنې پیغام وښایئ.",
        },
      },
      {
        slug: "fetch-api",
        title: { en: "Fetch API", ps: "Fetch API" },
        body: {
          en: `Fetch loads data from a server without reloading the page. It returns a promise that resolves to a response; calling response.json parses the body as JSON, which is another promise. Checking response.ok tells you whether the server answered with a success status.

Fetch only rejects on network failure, not on HTTP errors like 404, so always check the status yourself. Combined with async/await and try/catch, fetch is the standard way modern pages load courses, messages, and search results.`,
          ps: `Fetch له سرور څخه معلومات لوډوي پرته له پاڼې بیا لوډولو. دا promise راګرځوي چې په response پرېکړه کوي؛ response.json غوښتل بدن د JSON په توګه parse کوي، چې بل promise دی. Response.ok کتل درته وايي چې سرور په بریا حالت ځواب ورکړ که نه.

Fetch یوازې په شبکې ناکامۍ کې reject کوي، نه په HTTP تېروتنو لکه 404 کې، نو تل حالت پخپله وګورئ. له async/await او try/catch سره یوځای، fetch معیاري لاره ده چې عصري پاڼې کورسونه، پیغامونه او د لټون پایلې لوډوي.`,
        },
        code: `async function loadCourses() {
  try {
    let response = await fetch("https://example.com/api/courses");
    if (!response.ok) {
      throw new Error("Server error " + response.status);
    }
    let courses = await response.json();
    console.log(courses.length + " courses loaded");
  } catch (error) {
    console.log("Could not load courses:", error.message);
  }
}
loadCourses();`,
        output: `Either a message like "12 courses loaded", or a clear error message if the request fails.`,
        exercise: {
          en: "Why must you check response.ok after fetch?",
          ps: "ولې له fetch وروسته response.ok باید وګورئ؟",
        },
        answer: {
          en: "Fetch resolves even for HTTP errors such as 404, so ok is how you detect a failed response.",
          ps: "Fetch حتی د HTTP تېروتنو لکه 404 لپاره هم resolve کوي، نو ok هغه لاره ده چې ناکام ځواب ومومئ.",
        },
      },
      {
        slug: "modules",
        title: { en: "Modules", ps: "Modules (ماډولونه)" },
        body: {
          en: `Modules split JavaScript into files that export and import pieces of each other. A file exports named values or one default value, and another file imports exactly what it needs. This keeps each file focused and prevents name collisions between files.

In the browser, module scripts use type module and run in strict mode automatically. Bundlers and frameworks build on the same idea, so understanding import and export prepares you for React, Vue, and Node projects.`,
          ps: `Modules JavaScript په فایلونو وېشي چې د یو بل ټوټې export او import کوي. فایل نومول شوي ارزښتونه یا یو default ارزښت export کوي، او بل فایل سم هغه import کوي چې ورته اړتیا لري. دا هر فایل متمرکز ساتي او د فایلونو ترمنځ د نوم ټکر مخنیوی کوي.

په براوزر کې، module سکریپټونه type module کاروي او په خپله په strict mode کې چلېږي. Bundlerونه او frameworkونه په همدې مفکوره جوړېږي، نو د import او export پوهېدل تاسو React، Vue او Node پروژو ته چمتو کوي.`,
        },
        code: `// math.js
export function add(a, b) {
  return a + b;
}
export const PI = 3.14159;

// app.js
import { add, PI } from "./math.js";
console.log(add(2, 3));
console.log(PI);`,
        output: `5
3.14159`,
        exercise: {
          en: "Export a function named greet from a file and import it elsewhere.",
          ps: "له فایل څخه greet نومې فنکشن export کړئ او بل ځای یې import کړئ.",
        },
        answer: {
          en: "Write export function greet() { ... } in one file and import { greet } from \"./greet.js\"; in the other.",
          ps: "په یوه فایل کې export function greet() { ... } ولیکئ او په بل کې import { greet } from \"./greet.js\";",
        },
      },
      {
        slug: "local-storage",
        title: { en: "Local Storage", ps: "Local Storage (ځايي ساتنه)" },
        body: {
          en: `Local storage lets a page save small amounts of text data in the browser that survive reloads and restarts. You store with setItem, read with getItem, and remove with removeItem. Because only strings are stored, objects go through JSON.stringify on the way in and JSON.parse on the way out.

It suits preferences, drafts, and simple app state such as a to-do list. Never store passwords or secrets there: any script on the page can read local storage.`,
          ps: `Local storage پاڼې ته اجازه ورکوي چې په براوزر کې لږ متن معلومات وساتي چې له بیا لوډولو او بیا پیلولو ژوندي پاتې شي. تاسو په setItem ساتئ، په getItem لولئ، او په removeItem لرې کوئ. ځکه یوازې stringونه ساتل کېږي، objectونه په ننوتلو کې JSON.stringify او په وتلو کې JSON.parse تېرېږي.

دا غوره توبونو، مسودو او ساده app حالت لکه to-do لېست لپاره مناسب دی. هېڅکله پاسورډ یا رازونه هلته مه ساتئ: په پاڼه کې هر سکریپټ local storage لوستلای شي.`,
        },
        code: `let settings = { theme: "dark", language: "ps" };
localStorage.setItem("settings", JSON.stringify(settings));

let saved = JSON.parse(localStorage.getItem("settings"));
console.log(saved.theme);
console.log(saved.language);`,
        output: `dark
ps`,
        exercise: {
          en: "Save a username in local storage and read it back.",
          ps: "کارن نوم په local storage کې وساتئ او بېرته یې ولولئ.",
        },
        answer: {
          en: "localStorage.setItem(\"username\", \"atal\"); then localStorage.getItem(\"username\") returns \"atal\".",
          ps: "localStorage.setItem(\"username\", \"atal\"); بیا localStorage.getItem(\"username\") \"atal\" راګرځوي.",
        },
      },
      {
        slug: "project-todo-app",
        title: { en: "Project: To-Do App", ps: "پروژه: To-Do اپ" },
        body: {
          en: `In this project you build a small to-do app that ties the JavaScript lessons together. An array holds the tasks, a render function draws them into the page, and a form adds new tasks without reloading. Clicking a task marks it done, and local storage keeps the list between visits.

Build it in layers: first add and display, then complete and delete, then saving. Test each layer before adding the next. This pattern of state, rendering, and events is the foundation of every larger web app.`,
          ps: `په دې پروژه کې تاسو کوچنی to-do اپ جوړوئ چې د JavaScript درسونه سره تړي. Array دندې ساتي، render فنکشن یې په پاڼه کې رسموي، او فورمه نوې دندې ور اضافه کوي پرته له بیا لوډولو. په دنده کلیک کول یې بشپړه نښه کوي، او local storage لېست د لیدنو ترمنځ ساتي.

په پرتونو یې جوړ کړئ: لومړی ور اضافه کول او ښودل، بیا بشپړول او حذف کول، بیا ساتل. هر پرت له بل ور اضافه کولو مخکې وازمایئ. د حالت، رسمولو او پېښو دا نمونه د هر لوی وېب اپ بنسټ دی.`,
        },
        code: `<form id="taskForm">
  <input id="taskInput" placeholder="New task" required>
  <button>Add</button>
</form>
<ul id="taskList"></ul>
<script>
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  let list = document.getElementById("taskList");

  function render() {
    list.innerHTML = "";
    tasks.forEach(function (task, index) {
      let li = document.createElement("li");
      li.textContent = task;
      li.addEventListener("click", function () {
        tasks.splice(index, 1);
        save();
      });
      list.appendChild(li);
    });
  }
  function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    render();
  }
  document.getElementById("taskForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let input = document.getElementById("taskInput");
    tasks.push(input.value.trim());
    input.value = "";
    save();
  });
  render();
</script>`,
        output: `Typing a task and pressing Add shows it in the list; clicking a task removes it; reloading the page keeps the remaining tasks.`,
        exercise: {
          en: "Extend the app so empty tasks cannot be added.",
          ps: "اپ وغځوئ ترڅو تشې دندې ور اضافه نه شي.",
        },
        answer: {
          en: "Check input.value.trim() and return early if it is an empty string before pushing.",
          ps: "input.value.trim() وګورئ او که تش string وي له push مخکې وختي راستون شئ.",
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
      {
        slug: "setup-and-compiler",
        title: { en: "Setup and the Compiler", ps: "تنظیم او Compiler" },
        body: {
          en: `TypeScript is JavaScript plus a type system, and browsers cannot run it directly. The TypeScript compiler, tsc, checks your types and translates the code into plain JavaScript. A tsconfig.json file holds project settings such as the output folder and how strict checking should be.

You install TypeScript through npm and run tsc to build, or use a bundler that handles it for you. Type errors appear at build time, long before a user could hit them, which is the whole point of the language.`,
          ps: `TypeScript JavaScript جمع د ډولونو سیسټم دی، او براوزرونه یې مستقیماً نه شي چلولای. د TypeScript compiler، tsc، ستاسو ډولونه ګوري او کوډ په ساده JavaScript بدلوي. د tsconfig.json فایل د پروژې تنظیمات ساتي لکه د وتلو فولډر او کتنه څومره سخته وي.

تاسو TypeScript په npm نصب کوئ او tsc د جوړولو لپاره چلوئ، یا bundler کاروئ چې درته یې سمبالوي. د ډول تېروتنې د جوړولو پر مهال راځي، ډېر مخکې له دې چې کارونکی ورسره مخ شي، چې د ژبې ټوله موخه ده.`,
        },
        code: `// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "outDir": "dist",
    "strict": true
  }
}

// Terminal:
// npx tsc            -> compiles the project into dist/
// npx tsc --noEmit   -> only checks types, writes nothing`,
        output: `Running tsc produces JavaScript files in the dist folder, or reports type errors with file and line numbers.`,
        exercise: {
          en: "What does tsc --noEmit do?",
          ps: "tsc --noEmit څه کوي؟",
        },
        answer: {
          en: "It type-checks the project without writing any JavaScript output files.",
          ps: "دا پروژه د ډولونو له مخې ګوري پرته له دې چې JavaScript وتلو فایلونه ولیکي.",
        },
      },
      {
        slug: "type-annotations",
        title: { en: "Type Annotations", ps: "د ډول نښې (Annotations)" },
        body: {
          en: `A type annotation states what kind of value a variable, parameter, or return value must hold, written after a colon. Common annotations are string, number, boolean, and arrays such as string[]. Once annotated, assigning a wrong type is an error the editor underlines immediately.

Annotate function parameters and return types especially, because they form the contract other code depends on. Local variables usually need no annotation since TypeScript infers their type from the starting value.`,
          ps: `د ډول نښه بیانوي چې متغیر، parameter یا راګرځېدونکی ارزښت باید کوم ډول ولري، له کولون وروسته لیکل کېږي. عامې نښې string، number، boolean او arrayګانې لکه string[] دي. کله چې نښه شي، ناسم ډول ټاکل هغه تېروتنه ده چې اېډیټر یې سمدستي لاندې کرښه کوي.

په ځانګړې توګه د فنکشن parameterونه او راګرځېدونکي ډولونه نښه کړئ، ځکه دوی هغه تړون جوړوي چې نور کوډ پرې تکیه کوي. ځايي متغیرات معمولاً نښې ته اړتیا نه لري ځکه TypeScript یې ډول له پیل ارزښت څخه اټکل کوي.`,
        },
        code: `let studentName: string = "Hana";
let age: number = 20;
let enrolled: boolean = true;
let courses: string[] = ["Java", "CSS"];

function greet(name: string): string {
  return "Hello, " + name;
}
console.log(greet(studentName));`,
        output: `Hello, Hana`,
        exercise: {
          en: "Annotate a variable price that must hold a number.",
          ps: "price متغیر نښه کړئ چې باید شمېره وساتي.",
        },
        answer: {
          en: "let price: number = 350;",
          ps: "let price: number = 350;",
        },
      },
      {
        slug: "type-inference",
        title: { en: "Type Inference", ps: "د ډول اټکل (Inference)" },
        body: {
          en: `Type inference means TypeScript deduces types from context so you write fewer annotations. A variable initialised with a string is known to be a string, and a function returning a number expression is known to return a number. The checking is just as strict; only the writing is lighter.

Inference also flows through arrays and objects: an array of numbers rejects a string push. Lean on inference for local values and write annotations at boundaries such as function signatures and exported values.`,
          ps: `د ډول اټکل یعنې TypeScript ډولونه له شرایطو څخه اټکل کوي ترڅو تاسو لږې نښې ولیکئ. هغه متغیر چې په string پیل شوی وي پېژندل کېږي چې string دی، او هغه فنکشن چې شمېرې بیان راګرځوي پېژندل کېږي چې شمېره راګرځوي. کتنه همدومره سخته ده؛ یوازې لیکل سپک دي.

اټکل په arrayګانو او objectونو کې هم بهېږي: د شمېرو array د string push ردوي. د ځايي ارزښتونو لپاره په اټکل تکیه وکړئ او نښې په پولو کې ولیکئ لکه د فنکشن لاسلیکونه او export شوي ارزښتونه.`,
        },
        code: `let city = "Kabul";        // inferred string
let students = 120;        // inferred number
let scores = [80, 92, 75]; // inferred number[]

// city = 42;        // Error: number is not a string
// scores.push("A"); // Error: string is not a number

console.log(city, students, scores.length);`,
        output: `Kabul 120 3`,
        exercise: {
          en: "Why does scores.push(\"A\") fail even without an annotation?",
          ps: "ولې scores.push(\"A\") ناکامېږي حتی پرته له نښې؟",
        },
        answer: {
          en: "TypeScript infers number[] from the initial values, so pushing a string breaks the inferred type.",
          ps: "TypeScript له پیل ارزښتونو څخه number[] اټکل کوي، نو string push کول اټکل شوی ډول ماتوي.",
        },
      },
      {
        slug: "any-unknown-never",
        title: { en: "Any, Unknown and Never", ps: "Any، Unknown او Never" },
        body: {
          en: `Three special types describe uncertainty. Any switches type checking off for a value, which is sometimes a migration shortcut but removes safety. Unknown accepts any value too, yet forces you to check the type before using it, making it the safe choice for data from outside.

Never represents values that cannot occur, such as a function that always throws or a branch that logic makes impossible. Prefer unknown over any, and treat any in a codebase as a marker of unfinished work.`,
          ps: `درې ځانګړي ډولونه ناڅرګندتیا تشریح کوي. Any د ارزښت لپاره د ډول کتنه بندوي، چې کله ناکله د لېږد لنډه لاره وي خو خوندیتوب لرې کوي. Unknown هر ارزښت هم مني، خو تاسو اړ کوي چې له کارولو مخکې ډول وګورئ، چې له بهر معلوماتو لپاره یې خوندي انتخاب کوي.

Never هغه ارزښتونه ښيي چې نه شي کېدای، لکه هغه فنکشن چې تل throw کوي یا هغه څانګه چې منطق یې ناشونې کوي. Unknown تر any غوره کړئ، او په کوډ کې any د نیمګړي کار نښه وګڼئ.`,
        },
        code: `let data: unknown = JSON.parse('{"name":"Sara"}');

if (typeof data === "object" && data !== null && "name" in data) {
  console.log("Received an object with a name");
}

function fail(message: string): never {
  throw new Error(message);
}`,
        output: `Received an object with a name`,
        exercise: {
          en: "Why is unknown safer than any for API responses?",
          ps: "ولې unknown د API ځوابونو لپاره تر any خوندي دی؟",
        },
        answer: {
          en: "Unknown forces a type check before use, while any lets you use the value blindly and crash at runtime.",
          ps: "Unknown له کارولو مخکې د ډول کتنه اړ کوي، خو any تاسو پرېږدي ارزښت په ړندو وکاروئ او په چلېدو کې مات شئ.",
        },
      },
      {
        slug: "arrays-and-tuples",
        title: { en: "Arrays and Tuples", ps: "Arrayګانې او Tuples" },
        body: {
          en: `A typed array declares the type of every item: number[] or Array of number. Tuples go further by fixing the length and the type at each position, which suits pairs like coordinates or a name with a score. Optional and rest elements make tuples flexible when needed.

Readonly arrays promise not to change, which protects shared data from accidental mutation. Choosing between an array and a tuple is choosing between a list of similar things and a fixed record.`,
          ps: `ډول لرونکی array د هر توکي ډول اعلانوي: number[] یا Array of number. Tuples نور مخکې ځي او اوږدوالی او په هر ځای کې ډول ټاکي، چې جوړو لکه همغږو یا نوم له نمرو سره مناسب دی. اختیاري او rest عناصر tuples د اړتیا پر مهال انعطاف منونکي کوي.

Readonly arrayګانې ژمنه کوي چې بدلې به نه شي، چې شریک معلومات له تصادفي بدلون ساتي. د array او tuple ترمنځ ټاکل د ورته شیانو لېست او ټاکلي ریکارډ ترمنځ ټاکل دي.`,
        },
        code: `let scores: number[] = [80, 92, 75];
let student: [string, number] = ["Hana", 92];
let point: readonly [number, number] = [34.5, 69.2];

console.log(scores.length);
console.log(student[0], student[1]);
console.log(point);`,
        output: `3
Hana 92
[ 34.5, 69.2 ]`,
        exercise: {
          en: "Declare a tuple for a city name and its population.",
          ps: "د ښار نوم او نفوس لپاره tuple اعلان کړئ.",
        },
        answer: {
          en: "let city: [string, number] = [\"Kabul\", 4000000];",
          ps: "let city: [string, number] = [\"Kabul\", 4000000];",
        },
      },
      {
        slug: "enums",
        title: { en: "Enums", ps: "Enums" },
        body: {
          en: `An enum names a fixed set of related constants, such as course levels or order statuses. By default members receive numeric values starting at zero, but string enums give each member a readable text value that shows up clearly in logs and saved data.

Enums prevent typos: passing a raw string where a status is expected fails, while the enum member is checked. Many teams prefer union types of string literals for the same job; both beat free-form strings.`,
          ps: `Enum د اړوندو ثابتونو ټاکلې ټولګه نوموي، لکه د کورس کچې یا د امر حالتونه. په ډیفالټ ډول غړي له صفر پیل شمېرې ارزښتونه اخلي، خو string enumونه هر غړي ته د لوستلو وړ متن ارزښت ورکوي چې په لاګونو او ساتل شویو معلوماتو کې روښانه ښکاري.

Enumونه ټایپي تېروتنې مخنیوی کوي: خام string ورکول چېرې چې حالت تمه کېږي ناکامېږي، خو د enum غړی کتل کېږي. ډېرې ډلې د همدې کار لپاره د string literalونو union ډولونه غوره کوي؛ دواړه تر ازادو stringونو ښه دي.`,
        },
        code: `enum Level {
  Beginner = "BEGINNER",
  Intermediate = "INTERMEDIATE",
  Advanced = "ADVANCED",
}

let myLevel: Level = Level.Beginner;
console.log(myLevel);`,
        output: `BEGINNER`,
        exercise: {
          en: "Create a string enum for order statuses: pending, paid, shipped.",
          ps: "د امر حالتونو لپاره string enum جوړ کړئ: pending، paid، shipped.",
        },
        answer: {
          en: "enum Status { Pending = \"PENDING\", Paid = \"PAID\", Shipped = \"SHIPPED\" }",
          ps: "enum Status { Pending = \"PENDING\", Paid = \"PAID\", Shipped = \"SHIPPED\" }",
        },
      },
      {
        slug: "union-types",
        title: { en: "Union Types", ps: "Union ډولونه" },
        body: {
          en: `A union type allows a value to be one of several types, written with a vertical bar. A parameter of type string or number accepts either, and the compiler then requires you to handle both cases before using type-specific methods. Unions model real data, such as an id that may be numeric or textual.

Literal unions restrict a value to specific options, like the strings beginner, intermediate, or advanced. This gives enum-like safety with plain values that serialise naturally to JSON.`,
          ps: `Union ډول ارزښت ته اجازه ورکوي چې له څو ډولونو څخه یو وي، په عمودي کرښه لیکل کېږي. د string یا number ډول parameter دواړه مني، او compiler بیا تاسو اړ کوي چې دواړه حالتونه سمبال کړئ مخکې له ډول ځانګړو مېتودونو کارولو. Unionونه اصلي معلومات جوړوي، لکه id چې شمېره یا متن کېدای شي.

Literal unionونه ارزښت ځانګړو انتخابونو ته محدودوي، لکه beginner، intermediate یا advanced stringونه. دا د enum په څېر خوندیتوب په ساده ارزښتونو ورکوي چې په طبیعي ډول JSON ته بدلېږي.`,
        },
        code: `type Level = "beginner" | "intermediate" | "advanced";

function formatId(id: string | number): string {
  return "ID-" + id.toString();
}

let level: Level = "beginner";
console.log(formatId(42), formatId("A7"), level);`,
        output: `ID-42 ID-A7 beginner`,
        exercise: {
          en: "Declare a variable that can hold a string or null.",
          ps: "داسې متغیر اعلان کړئ چې string یا null ساتلای شي.",
        },
        answer: {
          en: "let nickname: string | null = null;",
          ps: "let nickname: string | null = null;",
        },
      },
      {
        slug: "literal-types",
        title: { en: "Literal Types", ps: "Literal ډولونه" },
        body: {
          en: `Literal types narrow a value to one exact option. A variable declared with a literal type accepts only that value, and unions of literals create small, safe vocabularies for statuses, directions, and modes. The editor autocompletes the allowed options, which speeds up writing code.

Const assertions freeze an object or array into literal, readonly form with as const. This is handy for configuration objects whose values should be treated as exact choices rather than general strings.`,
          ps: `Literal ډولونه ارزښت یوه دقیق انتخاب ته تنګوي. هغه متغیر چې په literal ډول اعلان شوی وي یوازې هماغه ارزښت مني، او د literalونو unionونه د حالتونو، لوریو او حالتونو لپاره کوچني خوندي لغتونه جوړوي. اېډیټر اجازه لرونکي انتخابونه په خپله بشپړوي، چې کوډ لیکل چټکوي.

Const assertions object یا array په literal، readonly بڼه کنګل کوي په as const سره. دا د تنظیم objectونو لپاره ګټور دی چې ارزښتونه یې باید دقیق انتخابونه وګڼل شي، نه عام stringونه.`,
        },
        code: `type Direction = "left" | "right";

function move(direction: Direction): string {
  return "Moving " + direction;
}

const config = { theme: "dark", language: "ps" } as const;
console.log(move("left"), config.theme);`,
        output: `Moving left dark`,
        exercise: {
          en: "What error appears if you call move(\"up\") with the Direction type above?",
          ps: "څه تېروتنه راځي که move(\"up\") د پورته Direction ډول سره وغواړئ؟",
        },
        answer: {
          en: "TypeScript reports that \"up\" is not assignable to Direction, because only \"left\" and \"right\" are allowed.",
          ps: "TypeScript راپور ورکوي چې \"up\" Direction ته نه ټاکل کېږي، ځکه یوازې \"left\" او \"right\" اجازه لري.",
        },
      },
      {
        slug: "type-aliases",
        title: { en: "Type Aliases", ps: "د ډول مستعار نومونه" },
        body: {
          en: `A type alias gives a name to any type, from a simple union to a complex object shape. Naming types documents intent: a function accepting a Student reads better than one accepting an anonymous object shape repeated in five places. Aliases can also describe function signatures and tuples.

Aliases and interfaces overlap for object shapes. A common convention is interfaces for object contracts that may be extended, and aliases for unions, tuples, and everything else.`,
          ps: `د ډول مستعار نوم هر ډول ته نوم ورکوي، له ساده union څخه تر پېچلي object بڼې پورې. ډولونو ته نوم ورکول موخه مستند کوي: هغه فنکشن چې Student مني تر هغه ښه لوستل کېږي چې بې نومه object بڼه مني چې په پنځو ځایونو کې تکرار شوې وي. مستعار نومونه د فنکشن لاسلیکونه او tuples هم تشریح کولای شي.

مستعار نومونه او interfaces د object بڼو لپاره سره ګډېږي. عامه دود دا دی چې interfaces د object تړونونو لپاره چې غځېدای شي، او مستعار نومونه د unionونو، tuples او نورو هر څه لپاره.`,
        },
        code: `type Student = {
  name: string;
  course: string;
  score: number;
};

type Id = string | number;

function describe(student: Student): string {
  return student.name + " scored " + student.score;
}
console.log(describe({ name: "Omar", course: "Java", score: 88 }));`,
        output: `Omar scored 88`,
        exercise: {
          en: "Create a type alias Point with numeric x and y properties.",
          ps: "Point مستعار ډول جوړ کړئ چې شمېره x او y ځانګړتیاوې ولري.",
        },
        answer: {
          en: "type Point = { x: number; y: number };",
          ps: "type Point = { x: number; y: number };",
        },
      },
      {
        slug: "optional-and-readonly",
        title: { en: "Optional and Readonly Properties", ps: "اختیاري او Readonly ځانګړتیاوې" },
        body: {
          en: `A question mark after a property name makes it optional, meaning objects may omit it entirely. Code reading an optional property must handle the undefined case, and the compiler reminds you. This models real data where some fields, like a middle name or discount, are sometimes absent.

Readonly properties can be set when the object is created but never reassigned afterwards. That protects identifiers and configuration from accidental changes deep inside a program.`,
          ps: `د ځانګړتیا نوم وروسته پوښتنې نښه یې اختیاري کوي، یعنې objectونه یې په بشپړه توګه پرېښودلای شي. هغه کوډ چې اختیاري ځانګړتیا لولي باید undefined حالت سمبال کړي، او compiler درته یادونه کوي. دا اصلي معلومات جوړوي چېرې چې ځینې ساحې، لکه منځنی نوم یا تخفیف، کله ناکله نه وي.

Readonly ځانګړتیاوې هغه وخت ټاکل کېدای شي چې object جوړېږي خو وروسته هېڅکله بیا نه ټاکل کېږي. دا پېژندونکي او تنظیمات د پروګرام ژورو کې له تصادفي بدلونونو ساتي.`,
        },
        code: `interface Course {
  readonly id: number;
  title: string;
  discount?: number;
}

let java: Course = { id: 1, title: "Java Basics" };
console.log(java.title, java.discount ?? "no discount");
// java.id = 2; // Error: id is readonly`,
        output: `Java Basics no discount`,
        exercise: {
          en: "How do you mark a property as optional in an interface?",
          ps: "په interface کې ځانګړتیا څنګه اختیاري نښه کوئ؟",
        },
        answer: {
          en: "Add a question mark after the property name, for example discount?: number.",
          ps: "د ځانګړتیا نوم وروسته پوښتنې نښه ور اضافه کړئ، د بېلګې په توګه discount?: number.",
        },
      },
      {
        slug: "intersection-types",
        title: { en: "Intersection Types", ps: "Intersection ډولونه" },
        body: {
          en: `An intersection combines several types into one that has all their properties, written with an ampersand. It is how you compose small, focused shapes into larger ones: a Person intersected with an Employee gives someone with both sets of fields. This favours composition over deep inheritance trees.

Intersections also merge function overloads and mixin-style features. If two combined properties conflict in type, the result becomes never for that property, which the compiler flags when you try to assign it.`,
          ps: `Intersection څو ډولونه په یوه کې یوځای کوي چې ټولې ځانګړتیاوې یې ولري، په ampersand لیکل کېږي. همداسې تاسو کوچنۍ متمرکزې بڼې په لویو کې جوړوئ: Person له Employee سره یوځای هغه څوک ورکوي چې دواړه ساحې ولري. دا ترکیب تر ژورو میراث ونو غوره کوي.

Intersectionونه د فنکشن overloadونه او mixin بڼې هم یوځای کوي. که دوې یوځای شوې ځانګړتیاوې په ډول کې ټکر وکړي، پایله د هغې ځانګړتیا لپاره never کېږي، چې compiler یې نښه کوي کله چې تاسو یې ټاکئ.`,
        },
        code: `interface Person {
  name: string;
}
interface Employee {
  salary: number;
}
type Staff = Person & Employee;

let teacher: Staff = { name: "Laila", salary: 45000 };
console.log(teacher.name, teacher.salary);`,
        output: `Laila 45000`,
        exercise: {
          en: "Combine interfaces A {a: string} and B {b: number} into one type.",
          ps: "A {a: string} او B {b: number} interfaces په یوه ډول کې یوځای کړئ.",
        },
        answer: {
          en: "type AB = A & B; values must provide both a and b.",
          ps: "type AB = A & B; ارزښتونه باید a او b دواړه ورکړي.",
        },
      },
      {
        slug: "narrowing",
        title: { en: "Narrowing", ps: "تنګول (Narrowing)" },
        body: {
          en: `Narrowing is how TypeScript refines a broad type inside a check. After testing typeof value === string, the compiler knows value is a string within that block and allows string methods. Truthiness checks remove null and undefined, and equality checks narrow literal unions to one option.

This flow-sensitive analysis is why well-written checks feel like the compiler is reading your mind. Write the checks you would write in JavaScript anyway, and the types follow along for free.`,
          ps: `تنګول هغه لاره ده چې TypeScript پراخ ډول د کتنې دننه ښه کوي. له typeof value === string ازموینې وروسته، compiler پوهېږي چې value په هغه بلاک کې string دی او د string مېتودونو اجازه ورکوي. د رښتینولۍ کتنې null او undefined لرې کوي، او د برابرۍ کتنې literal unionونه یوه انتخاب ته تنګوي.

دا بهیر حساس تحلیل دی چې ولې ښې لیکل شوې کتنې داسې احساسېږي لکه compiler ستاسو ذهن لولي. هغه کتنې ولیکئ چې په JavaScript کې به مو هم لیکلې، او ډولونه په وړیا توګه ورپسې راځي.`,
        },
        code: `function printLength(value: string | string[]): void {
  if (typeof value === "string") {
    console.log("Text length:", value.length);
  } else {
    console.log("Items:", value.length);
  }
}
printLength("Kabul");
printLength(["Java", "CSS", "HTML"]);`,
        output: `Text length: 5
Items: 3`,
        exercise: {
          en: "How does a typeof check help with a string | number parameter?",
          ps: "د typeof کتنه د string | number parameter سره څنګه مرسته کوي؟",
        },
        answer: {
          en: "Inside the check the compiler narrows the type to string, so string methods become available and safe.",
          ps: "د کتنې دننه compiler ډول string ته تنګوي، نو د string مېتودونه شته او خوندي کېږي.",
        },
      },
      {
        slug: "type-guards",
        title: { en: "Type Guards", ps: "Type Guards" },
        body: {
          en: `A type guard is a check that narrows a type, and you can write your own as a function returning a type predicate. The predicate syntax value is Student tells the compiler that a true result means the value really is a Student. Guards are essential when data arrives as unknown from an API.

Built-in guards include typeof for primitives, instanceof for classes, and the in operator for checking properties. A well-tested guard at the border of your program keeps the inside code clean and confident.`,
          ps: `Type guard هغه کتنه ده چې ډول تنګوي، او تاسو خپل د فنکشن په توګه لیکلای شئ چې type predicate راګرځوي. د predicate نحو value is Student compiler ته وايي چې true پایله یعنې ارزښت واقعاً Student دی. Guards هغه وخت اړین دي چې معلومات له API څخه د unknown په توګه راشي.

دننه جوړ شوي guards typeof د primitiveونو لپاره، instanceof د کلاسونو لپاره، او in عمل کوونکی د ځانګړتیاوو کتلو لپاره دي. ستاسو د پروګرام په پوله کې ښه ازمېل شوی guard دننه کوډ پاک او ډاډمن ساتي.`,
        },
        code: `interface Student {
  name: string;
  score: number;
}
function isStudent(value: unknown): value is Student {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    "score" in value
  );
}
let data: unknown = { name: "Sara", score: 95 };
if (isStudent(data)) {
  console.log(data.name, data.score);
}`,
        output: `Sara 95`,
        exercise: {
          en: "What does the return type value is Student promise the compiler?",
          ps: "value is Student راګرځېدونکی ډول compiler ته څه ژمنه کوي؟",
        },
        answer: {
          en: "That when the function returns true, the value can safely be treated as a Student.",
          ps: "چې کله فنکشن true راګرځوي، ارزښت په خوندي ډول Student ګڼل کېدای شي.",
        },
      },
      {
        slug: "discriminated-unions",
        title: { en: "Discriminated Unions", ps: "Discriminated Unions" },
        body: {
          en: `A discriminated union is a union of object shapes that share a literal tag property, such as kind or status. Switching on the tag narrows each case to exactly one shape, so fields unique to that shape become available. This models states cleanly: loading, success with data, or error with a message.

Adding a never check in the default case makes the compiler warn you when a new variant is added but not handled. Few patterns prevent as many bugs per line as this one.`,
          ps: `Discriminated union د object بڼو union دی چې literal ټګ ځانګړتیا شریکوي، لکه kind یا status. په ټګ switch کول هر case دقیقاً یوې بڼې ته تنګوي، نو هغه ساحې چې یوازې هغې بڼې ته ځانګړې دي شته کېږي. دا حالتونه په پاک ډول جوړوي: loading، په معلوماتو بریا، یا په پیغام تېروتنه.

په default case کې never کتنه ور اضافه کول compiler درته خبرداری ورکوي کله چې نوی ډول ور اضافه شي خو سمبال نه شي. لږې نمونې په هره کرښه دومره تېروتنې مخنیوی کوي لکه دا.`,
        },
        code: `type Result =
  | { status: "loading" }
  | { status: "success"; courses: string[] }
  | { status: "error"; message: string };

function show(result: Result): string {
  switch (result.status) {
    case "loading":
      return "Please wait...";
    case "success":
      return result.courses.length + " courses";
    case "error":
      return "Error: " + result.message;
  }
}
console.log(show({ status: "success", courses: ["Java", "CSS"] }));`,
        output: `2 courses`,
        exercise: {
          en: "Why does result.courses work only inside the success case?",
          ps: "ولې result.courses یوازې د success case دننه کار کوي؟",
        },
        answer: {
          en: "Switching on the status tag narrows the union to the success shape, which is the only shape with a courses field.",
          ps: "په status ټګ switch کول union د success بڼې ته تنګوي، چې یوازینۍ بڼه ده چې courses ساحه لري.",
        },
      },
      {
        slug: "function-types",
        title: { en: "Function Types", ps: "د فنکشن ډولونه" },
        body: {
          en: `Functions have types too: parameter types and a return type. You can annotate a variable that holds a function, describe callbacks precisely, and let the compiler verify that any function you pass matches the expected signature. Optional parameters use a question mark, and default values fill in when arguments are omitted.

Rest parameters collect extra arguments into a typed array. Precise function types turn callbacks from a guessing game into a contract, which matters in event systems and data pipelines.`,
          ps: `فنکشنونه هم ډولونه لري: د parameter ډولونه او راګرځېدونکی ډول. تاسو هغه متغیر نښه کولای شئ چې فنکشن ساتي، callbackونه دقیق تشریح کولای شئ، او compiler ته اجازه ورکوئ چې وګوري هر فنکشن چې تاسو ورکوئ له تمه شوي لاسلیک سره سمون خوري. اختیاري parameterونه پوښتنې نښه کاروي، او ډیفالټ ارزښتونه هغه وخت ډکېږي چې argumentونه پرېښودل شي.

Rest parameterونه اضافي argumentونه په ډول لرونکي array کې راټولوي. دقیق د فنکشن ډولونه callbackونه له اټکل لوبې څخه په تړون بدلوي، چې په پېښو سیسټمونو او معلوماتو پایپ لاینونو کې مهم دی.`,
        },
        code: `type Formatter = (value: number) => string;

const asPrice: Formatter = (value) => value + " AFN";

function total(...prices: number[]): number {
  return prices.reduce((sum, p) => sum + p, 0);
}
console.log(asPrice(total(100, 250, 50)));`,
        output: `400 AFN`,
        exercise: {
          en: "Write a function type for a callback that receives a string and returns void.",
          ps: "د هغه callback لپاره د فنکشن ډول ولیکئ چې string اخلي او void راګرځوي.",
        },
        answer: {
          en: "type Handler = (message: string) => void;",
          ps: "type Handler = (message: string) => void;",
        },
      },
      {
        slug: "function-overloads",
        title: { en: "Function Overloads", ps: "د فنکشن Overloads" },
        body: {
          en: `Overloads describe a function that accepts different argument shapes and returns different types accordingly. You write several signatures, then one implementation that handles all cases. Callers see only the clean signatures, so misuse is caught with clear errors.

A typical case is a function that takes either a single value or an array and mirrors the shape in its result. Use overloads when a union return type would force every caller into awkward checks.`,
          ps: `Overloads هغه فنکشن تشریح کوي چې بېلابېل argument بڼې مني او سم بېلابېل ډولونه راګرځوي. تاسو څو لاسلیکونه لیکئ، بیا یو پلي کول چې ټول حالتونه سمبالوي. غوښتونکي یوازې پاک لاسلیکونه ویني، نو ناسم کارول په روښانه تېروتنو نیول کېږي.

عامه بېلګه هغه فنکشن دی چې یا یو ارزښت یا array اخلي او بڼه په پایله کې منعکس کوي. Overloads هغه وخت وکاروئ چې union راګرځېدونکی ډول هر غوښتونکی په سختو کتنو اړ کړي.`,
        },
        code: `function wrap(value: string): string[];
function wrap(value: string[]): string[];
function wrap(value: string | string[]): string[] {
  return Array.isArray(value) ? value : [value];
}

console.log(wrap("Java"));
console.log(wrap(["Java", "CSS"]));`,
        output: `[ 'Java' ]
[ 'Java', 'CSS' ]`,
        exercise: {
          en: "How many implementation bodies does an overloaded function have?",
          ps: "Overloaded فنکشن څومره پلي کولو بدنونه لري؟",
        },
        answer: {
          en: "Exactly one implementation; the other signatures only describe the allowed call shapes.",
          ps: "دقیقاً یو پلي کول؛ نور لاسلیکونه یوازې اجازه لرونکي غوښتنې بڼې تشریح کوي.",
        },
      },
      {
        slug: "access-modifiers",
        title: { en: "Access Modifiers", ps: "د لاسرسي بدلونکي" },
        body: {
          en: `Access modifiers control who can use class members. Public members are open to everyone, private members only work inside the class, and protected members also open to subclasses. Hiding internal state behind private fields forces outside code through methods you control.

TypeScript also supports parameter properties: declaring a modifier in the constructor creates and assigns the field in one step. Combined with readonly, this gives compact, safe class definitions.`,
          ps: `د لاسرسي بدلونکي کنټرولوي چې څوک د کلاس غړي کارولای شي. Public غړي ټولو ته پرانېستي دي، private غړي یوازې د کلاس دننه کار کوي، او protected غړي فرعي کلاسونو ته هم پرانېستي دي. دننه حالت د private ساحو شاته پټول بهر کوډ اړ کوي چې ستاسو کنټرول شویو مېتودونو تېر شي.

TypeScript parameter properties هم ملاتړ کوي: په constructor کې بدلونکی اعلانول ساحه په یوه ګام کې جوړوي او ټاکي. له readonly سره یوځای، دا لنډ خوندي کلاس تعریفونه ورکوي.`,
        },
        code: `class Account {
  private balance: number;

  constructor(private owner: string, starting: number) {
    this.balance = starting;
  }
  deposit(amount: number): void {
    this.balance += amount;
  }
  summary(): string {
    return this.owner + ": " + this.balance + " AFN";
  }
}
let account = new Account("Hana", 1000);
account.deposit(250);
console.log(account.summary());`,
        output: `Hana: 1250 AFN`,
        exercise: {
          en: "Why make balance private instead of public?",
          ps: "ولې balance private کړئ، نه public؟",
        },
        answer: {
          en: "Outside code then cannot set it directly; changes must go through methods like deposit that can validate them.",
          ps: "بهر کوډ بیا مستقیماً نه شي ټاکلای؛ بدلونونه باید په مېتودونو لکه deposit تېر شي چې وګوري یې.",
        },
      },
      {
        slug: "abstract-classes",
        title: { en: "Abstract Classes", ps: "Abstract کلاسونه" },
        body: {
          en: `An abstract class is a partial blueprint that cannot be instantiated directly. It can provide shared implemented methods while declaring abstract methods that subclasses must fill in. This captures a family resemblance: every shape has an area, but each shape computes it differently.

Abstract classes suit frameworks and shared base behaviour. When you only need a contract with no shared code, an interface is lighter.`,
          ps: `Abstract کلاس نیمګړې نقشه ده چې مستقیماً نه شي جوړېدای. دا شریک پلي شوي مېتودونه ورکولای شي او abstract مېتودونه اعلانولای شي چې فرعي کلاسونه یې باید ډک کړي. دا کورنۍ ورته والی نیسي: هره بڼه مساحت لري، خو هره بڼه یې بېل حسابوي.

Abstract کلاسونه frameworkونو او شریک بنسټ چلند لپاره مناسب دي. کله چې یوازې تړون ته اړتیا لرئ پرته له شریک کوډ، interface سپک دی.`,
        },
        code: `abstract class Shape {
  abstract area(): number;
  describe(): string {
    return "Area is " + this.area();
  }
}
class Square extends Shape {
  constructor(private side: number) {
    super();
  }
  area(): number {
    return this.side * this.side;
  }
}
console.log(new Square(5).describe());`,
        output: `Area is 25`,
        exercise: {
          en: "Can you create an object directly from an abstract class?",
          ps: "تاسو مستقیماً له abstract کلاس څخه object جوړولای شئ؟",
        },
        answer: {
          en: "No. Abstract classes must be extended, and the subclass provides the missing abstract methods.",
          ps: "نه. Abstract کلاسونه باید وغځول شي، او فرعي کلاس ورک abstract مېتودونه ورکوي.",
        },
      },
      {
        slug: "implements",
        title: { en: "Implementing Interfaces", ps: "Interfaces پلي کول" },
        body: {
          en: `A class uses implements to promise it satisfies an interface. The compiler then checks that every required property and method exists with the right types. One class can implement several interfaces, gathering contracts from different concerns such as printing and saving.

This separates what something can do from how it does it. Code that depends on the interface works with any class honouring it, which makes testing with fake implementations easy.`,
          ps: `کلاس implements کاروي چې ژمنه وکړي interface پوره کوي. Compiler بیا ګوري چې هره اړینه ځانګړتیا او مېتود په سمو ډولونو شته. یو کلاس څو interfaces پلي کولای شي، له بېلابېلو اندېښنو لکه چاپولو او ساتلو تړونونه راټولوي.

دا جلا کوي چې یو څه څه کولای شي له دې چې څنګه یې کوي. هغه کوډ چې په interface تکیه کوي له هر هغه کلاس سره کار کوي چې درناوی یې کوي، چې په جعلي پلي کولو ازموینه اسانه کوي.`,
        },
        code: `interface Printable {
  print(): string;
}
class Certificate implements Printable {
  constructor(private student: string) {}
  print(): string {
    return "Certificate for " + this.student;
  }
}
let doc: Printable = new Certificate("Omar");
console.log(doc.print());`,
        output: `Certificate for Omar`,
        exercise: {
          en: "What does the compiler check when a class implements an interface?",
          ps: "Compiler څه ګوري کله چې کلاس interface پلي کوي؟",
        },
        answer: {
          en: "That the class provides every property and method the interface requires, with matching types.",
          ps: "چې کلاس هره ځانګړتیا او مېتود ورکوي چې interface یې غواړي، په سمون لرونکو ډولونو سره.",
        },
      },
      {
        slug: "generic-constraints",
        title: { en: "Generic Constraints", ps: "Generic محدودیتونه" },
        body: {
          en: `Constraints limit what types a generic accepts, using extends. A function that reads a length property can require its type parameter to extend an object with a numeric length, accepting strings and arrays while rejecting numbers. Constraints turn vague generics into precise, safe tools.

You can also constrain one type parameter by the keys of another with keyof, which powers type-safe property access. The compiler then knows the returned value type exactly.`,
          ps: `محدودیتونه هغه ډولونه محدودوي چې generic یې مني، extends کاروي. هغه فنکشن چې length ځانګړتیا لولي کولای شي خپل ډول parameter اړ کړي چې هغه object وغځوي چې شمېره length ولري، stringونه او arrayګانې مني خو شمېرې ردوي. محدودیتونه مبهم generics په دقیقو خوندي وسیلو بدلوي.

تاسو یو ډول parameter د بل په کیليو هم محدودولای شئ په keyof سره، چې ډول خوندي ځانګړتیا لاسرسی چلوي. Compiler بیا د راګرځېدونکي ارزښت ډول دقیق پېژني.`,
        },
        code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(longest("Kabul", "Herat City"));
console.log(longest([1, 2, 3], [4, 5]));`,
        output: `Herat City
[ 1, 2, 3 ]`,
        exercise: {
          en: "Why would longest(10, 20) be an error with this constraint?",
          ps: "ولې longest(10, 20) په دې محدودیت سره تېروتنه وي؟",
        },
        answer: {
          en: "Numbers have no length property, so they do not satisfy the constraint T extends { length: number }.",
          ps: "شمېرې length ځانګړتیا نه لري، نو محدودیت T extends { length: number } نه پوره کوي.",
        },
      },
      {
        slug: "utility-types",
        title: { en: "Utility Types", ps: "Utility ډولونه" },
        body: {
          en: `Utility types transform existing types into new ones. Partial makes every property optional, perfect for update objects. Pick selects a few properties, Omit removes some, Readonly freezes all properties, and Record builds an object type from key and value types.

These utilities keep one source of truth: derive the form type, the update type, and the summary type from the main interface instead of copying fields. When the main type changes, the derived types follow automatically.`,
          ps: `Utility ډولونه شته ډولونه په نویو بدلوي. Partial هره ځانګړتیا اختیاري کوي، د تازه کولو objectونو لپاره بشپړ. Pick څو ځانګړتیاوې ټاکي، Omit ځینې لرې کوي، Readonly ټولې ځانګړتیاوې کنګل کوي، او Record د کیلي او ارزښت ډولونو څخه object ډول جوړوي.

دا utilities یو د رښتیا سرچینه ساتي: د فورمې ډول، د تازه کولو ډول او لنډیز ډول له اصلي interface څخه راوباسئ، نه ساحې کاپي کړئ. کله چې اصلي ډول بدلېږي، راوتلې ډولونه په خپله ورپسې راځي.`,
        },
        code: `interface Student {
  name: string;
  course: string;
  score: number;
}
type StudentUpdate = Partial<Student>;
type StudentSummary = Pick<Student, "name" | "score">;

let update: StudentUpdate = { score: 95 };
let summary: StudentSummary = { name: "Sara", score: 95 };
console.log(update, summary);`,
        output: `{ score: 95 } { name: 'Sara', score: 95 }`,
        exercise: {
          en: "Which utility type makes all properties optional?",
          ps: "کوم utility ډول ټولې ځانګړتیاوې اختیاري کوي؟",
        },
        answer: {
          en: "Partial<T> makes every property of T optional.",
          ps: "Partial<T> د T هره ځانګړتیا اختیاري کوي.",
        },
      },
      {
        slug: "keyof-and-typeof",
        title: { en: "Keyof and Typeof", ps: "Keyof او Typeof" },
        body: {
          en: `The keyof operator produces a union of an object's property names, and typeof in a type position captures the type of a value. Together they let types be derived from real data: define a settings object once, then derive its type and its allowed keys automatically.

This is powerful for configuration and lookup tables. When you add a new key to the object, every type derived from it updates, and the compiler points at code that must handle the new option.`,
          ps: `د keyof عمل کوونکی د object د ځانګړتیا نومونو union جوړوي، او typeof په ډول ځای کې د ارزښت ډول نیسي. یوځای دوی ډولونو ته اجازه ورکوي چې له اصلي معلوماتو راووځي: تنظیم object یو ځل تعریف کړئ، بیا یې ډول او اجازه لرونکي کیلي په خپله راوباسئ.

دا د تنظیم او کتلو جدولونو لپاره قوي دی. کله چې تاسو object ته نوې کیلي ور اضافه کوئ، هر راوتلې ډول تازه کېږي، او compiler هغه کوډ ته اشاره کوي چې باید نوی انتخاب سمبال کړي.`,
        },
        code: `const settings = {
  theme: "dark",
  language: "ps",
  fontSize: 17,
};
type Settings = typeof settings;
type SettingKey = keyof Settings;

function read(key: SettingKey): string | number {
  return settings[key];
}
console.log(read("theme"));`,
        output: `dark`,
        exercise: {
          en: "What union does keyof produce for the settings object above?",
          ps: "Keyof د پورته settings object لپاره کوم union جوړوي؟",
        },
        answer: {
          en: "\"theme\" | \"language\" | \"fontSize\"",
          ps: "\"theme\" | \"language\" | \"fontSize\"",
        },
      },
      {
        slug: "modules",
        title: { en: "Modules in TypeScript", ps: "په TypeScript کې Modules" },
        body: {
          en: `TypeScript modules use the same import and export syntax as modern JavaScript, with types travelling alongside values. You can export interfaces and type aliases, and import type marks imports that exist only for checking and vanish from the output JavaScript.

Organising code into modules with clear exports is what makes large TypeScript projects navigable. Keep each module focused on one responsibility and export a small, deliberate surface.`,
          ps: `د TypeScript modules هماغه import او export نحو کاروي لکه عصري JavaScript، ډولونه له ارزښتونو سره سفر کوي. تاسو interfaces او د ډول مستعار نومونه export کولای شئ، او import type هغه imports نښه کوي چې یوازې د کتنې لپاره وي او له وتلو JavaScript څخه ورکېږي.

کوډ په modules کې په روښانه exports تنظیم کول هغه څه دي چې لوی TypeScript پروژې د تګ وړ کوي. هر module په یوه مسؤلیت متمرکز وساتئ او کوچنۍ قصدي سطحه export کړئ.`,
        },
        code: `// student.ts
export interface Student {
  name: string;
  score: number;
}
export function passed(student: Student): boolean {
  return student.score >= 50;
}

// app.ts
import { passed } from "./student";
import type { Student } from "./student";

let s: Student = { name: "Bilal", score: 72 };
console.log(passed(s));`,
        output: `true`,
        exercise: {
          en: "Why use import type for interfaces?",
          ps: "ولې د interfaces لپاره import type وکاروئ؟",
        },
        answer: {
          en: "Interfaces exist only during type checking, so import type guarantees they are erased from the emitted JavaScript.",
          ps: "Interfaces یوازې د ډول کتنې پر مهال وي، نو import type ډاډ ورکوي چې له خپور شوي JavaScript څخه پاکېږي.",
        },
      },
      {
        slug: "strict-mode",
        title: { en: "Strict Mode", ps: "Strict Mode (سخت حالت)" },
        body: {
          en: `The strict compiler option turns on a family of checks that catch common mistakes. Strict null checks force you to handle null and undefined explicitly, which eliminates a whole category of runtime crashes. No implicit any stops values from silently losing their types.

Turning strict on from the first day of a project is far easier than adding it later. The extra annotations it requests are exactly the places where bugs would otherwise hide.`,
          ps: `د strict compiler انتخاب د کتنو کورنۍ فعالوي چې عامې تېروتنې نیسي. سخت null کتنې تاسو اړ کوي چې null او undefined په ښکاره سمبال کړئ، چې د چلېدو ماتېدو بشپړه کټګوري له منځه وړي. No implicit any ارزښتونه دروي چې په خاموشۍ خپل ډولونه له لاسه ورکړي.

له پروژې لومړۍ ورځې strict فعالول تر وروسته ور اضافه کولو ډېر اسانه دی. اضافي نښې چې غواړي یې سم هغه ځایونه دي چې تېروتنې به پکې پټې شوې وې.`,
        },
        code: `// With "strict": true in tsconfig.json
function greet(name: string | null): string {
  if (name === null) {
    return "Hello, guest";
  }
  return "Hello, " + name.toUpperCase();
}
console.log(greet(null));
console.log(greet("Hana"));`,
        output: `Hello, guest
Hello, HANA`,
        exercise: {
          en: "What mistake do strict null checks prevent?",
          ps: "سخت null کتنې کومه تېروتنه مخنیوی کوي؟",
        },
        answer: {
          en: "Using a possibly-null value as if it definitely exists, which would crash at runtime.",
          ps: "ښايي null ارزښت داسې کارول لکه خامخا چې وي، چې په چلېدو کې به مات شي.",
        },
      },
      {
        slug: "project-student-manager",
        title: { en: "Project: Student Manager", ps: "پروژه: د زده کوونکو سمبالونکی" },
        body: {
          en: `In this project you model a small student manager with the TypeScript tools from these lessons. Interfaces describe students and courses, a discriminated union represents loading states, and utility types derive update and summary shapes. Functions are fully typed, and strict mode guards every boundary.

Extend it by adding a function that returns only passing students and a Record that groups students by course. If the compiler accepts your code under strict mode, you have practised the core of professional TypeScript.`,
          ps: `په دې پروژه کې تاسو کوچنی د زده کوونکو سمبالونکی د دې درسونو TypeScript وسیلو سره جوړوئ. Interfaces زده کوونکي او کورسونه تشریح کوي، discriminated union د لوډ حالتونه ښيي، او utility ډولونه د تازه کولو او لنډیز بڼې راوباسي. فنکشنونه بشپړ ډول لري، او strict mode هره پوله ساتي.

وغځوئ یې په هغه فنکشن ور اضافه کولو سره چې یوازې بریالي زده کوونکي راګرځوي او Record چې زده کوونکي په کورس ډله کوي. که compiler ستاسو کوډ په strict mode کې ومني، تاسو د مسلکي TypeScript زړه تمرین کړی دی.`,
        },
        code: `interface Student {
  readonly id: number;
  name: string;
  course: string;
  score: number;
}
type StudentUpdate = Partial<Omit<Student, "id">>;

let students: Student[] = [
  { id: 1, name: "Hana", course: "Java", score: 92 },
  { id: 2, name: "Omar", course: "Python", score: 47 },
  { id: 3, name: "Sara", course: "Java", score: 85 },
];

function passing(list: Student[]): Student[] {
  return list.filter((s) => s.score >= 50);
}
function average(list: Student[]): number {
  return list.reduce((sum, s) => sum + s.score, 0) / list.length;
}
console.log(passing(students).map((s) => s.name));
console.log(average(students).toFixed(1));`,
        output: `[ 'Hana', 'Sara' ]
74.7`,
        exercise: {
          en: "Add a function that returns the names of students in a given course.",
          ps: "داسې فنکشن ور اضافه کړئ چې په ورکړل شوي کورس کې د زده کوونکو نومونه راګرځوي.",
        },
        answer: {
          en: "function inCourse(list: Student[], course: string): string[] { return list.filter(s => s.course === course).map(s => s.name); }",
          ps: "function inCourse(list: Student[], course: string): string[] { return list.filter(s => s.course === course).map(s => s.name); }",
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
      {
        slug: "syntax",
        title: { en: "Python Syntax", ps: "د Python نحو" },
        body: {
          en: `Python uses indentation to define blocks of code instead of curly braces. Lines inside an if statement or loop are indented by the same amount, usually four spaces, and inconsistent indentation is an error. Statements normally occupy one line each, with no semicolon needed.

This design forces readable code: the structure you see is the structure Python runs. Choose spaces over tabs and let your editor insert four spaces automatically.`,
          ps: `Python د کوډ بلاکونو تعریف لپاره د غټو قوسونو پر ځای منظم واټن (indentation) کاروي. د if جملې یا لوپ دننه کرښې په یو اندازه منظمې وي، معمولاً څلور واټنونه، او ناسم منظم کول تېروتنه ده. جملې معمولاً هره یوه کرښه نیسي، سیمیکولون ته اړتیا نشته.

دا ډیزاین د لوستلو وړ کوډ اړ کوي: هغه جوړښت چې تاسو یې وینئ هماغه جوړښت دی چې Python یې چلوي. واټنونه تر ټبونو غوره کړئ او اېډیټر ته اجازه ورکړئ چې څلور واټنونه په خپله واچوي.`,
        },
        code: `score = 85
if score >= 50:
    print("Passed")
    print("Well done")
else:
    print("Try again")`,
        output: `Passed
Well done`,
        exercise: {
          en: "Why does Python report an IndentationError?",
          ps: "ولې Python IndentationError راپور ورکوي؟",
        },
        answer: {
          en: "Lines in a block are indented inconsistently, so Python cannot tell which block they belong to.",
          ps: "په بلاک کې کرښې په ناسم ډول منظمې دي، نو Python نه شي ویلای چې کوم بلاک پورې اړه لري.",
        },
      },
      {
        slug: "comments",
        title: { en: "Python Comments", ps: "د Python تبصرې" },
        body: {
          en: `A hash sign starts a comment that Python ignores. Comments explain why code exists, note tricky steps, or temporarily disable a line while testing. Multi-line explanations can use several hash lines or a triple-quoted string, though real docstrings belong to functions and classes.

Write comments for the reader who arrives in six months, possibly you. If a comment merely repeats the code, delete it; if it explains a decision, keep it updated when the code changes.`,
          ps: `Hash نښه تبصره پیلوي چې Python یې له پامه غورځوي. تبصرې تشریح کوي ولې کوډ شته، سخت ګامونه یادوي، یا د ازموینې پر مهال کرښه لنډمهاله بندوي. څو کرښې تشریحات څو hash کرښې یا درې کوټېشن string کارولای شي، خو اصلي docstrings فنکشنونو او کلاسونو پورې اړه لري.

تبصرې هغه لوستونکي ته ولیکئ چې په شپږو میاشتو کې راځي، ښايي تاسو پخپله. که تبصره یوازې کوډ تکراروي، حذف یې کړئ؛ که پرېکړه تشریح کوي، کله چې کوډ بدلېږي تازه یې وساتئ.`,
        },
        code: `# Prices are in Afghan afghani
price = 350
discount = 50  # first-week offer

# print("debug", price)
print(price - discount)`,
        output: `300`,
        exercise: {
          en: "Add a comment explaining why a discount variable exists.",
          ps: "تبصره ور اضافه کړئ چې تشریح کړي ولې discount متغیر شته.",
        },
        answer: {
          en: "For example: # Special discount for the first week of classes, above the assignment.",
          ps: "د بېلګې په توګه: # Special discount for the first week of classes، د ټاکلو پورته.",
        },
      },
      {
        slug: "numbers",
        title: { en: "Numbers", ps: "شمېرې" },
        body: {
          en: `Python numbers come as integers, floating point decimals, and complex numbers. Integers have unlimited size, so factorials and huge counts stay exact. Floats are approximations, which is why 0.1 + 0.2 prints a long tail of digits; use the decimal module when exact money maths matters.

Underscores can separate digits for readability, like 1_000_000, without changing the value. The type function tells you which kind of number you are holding.`,
          ps: `د Python شمېرې د بشپړو، floating point لسیزو او complex شمېرو په توګه راځي. بشپړې شمېرې بې حده اندازه لري، نو factorialونه او لوی شمېرونه دقیق پاتې کېږي. Floatونه اټکلونه دي، همدا لامل دی چې 0.1 + 0.2 اوږده لکۍ شمېرې چاپوي؛ کله چې دقیقې پیسې ریاضي مهمه وي decimal ماډول وکاروئ.

Underscoreونه شمېرې د لوستلو لپاره جلا کولای شي، لکه 1_000_000، پرته له ارزښت بدلولو. د type فنکشن درته وايي چې کوم ډول شمېره لرئ.`,
        },
        code: `students = 1_200
price = 349.99
print(type(students))
print(type(price))
print(0.1 + 0.2)
print(2 ** 10)`,
        output: `<class 'int'>
<class 'float'>
0.30000000000000004
1024`,
        exercise: {
          en: "Why does 0.1 + 0.2 not print exactly 0.3?",
          ps: "ولې 0.1 + 0.2 دقیقاً 0.3 نه چاپوي؟",
        },
        answer: {
          en: "Floats store decimal fractions approximately in binary, so tiny rounding errors appear in the result.",
          ps: "Floatونه لسیزې برخې په binary کې اټکلي ساتي، نو په پایله کې کوچنۍ ګردولو تېروتنې راځي.",
        },
      },
      {
        slug: "casting",
        title: { en: "Casting", ps: "ډول بدلول (Casting)" },
        body: {
          en: `Casting converts a value from one type to another with int, float, and str. Input from the keyboard always arrives as a string, so converting it with int or float is essential before maths. Converting a float to int truncates toward zero rather than rounding.

Casting invalid text raises ValueError, which you can catch to ask again politely. Checking types before conversion, or handling the error, separates robust programs from fragile ones.`,
          ps: `Casting ارزښت له یوه ډول څخه بل ته په int، float او str بدلوي. له کیبورډ څخه ننوت تل د string په توګه راځي، نو په int یا float بدلول یې له ریاضي مخکې اړین دی. Float int ته بدلول د ګردولو پر ځای صفر ته پرې کوي.

ناسم متن بدلول ValueError پورته کوي، چې تاسو یې نیولای شئ چې په ادب بیا وپوښتئ. له بدلولو مخکې ډولونه کتل، یا تېروتنه سمبالول، قوي پروګرامونه له کمزورو جلا کوي.`,
        },
        code: `age_text = "21"
age = int(age_text)
price = float("349.5")
message = "Age next year: " + str(age + 1)
print(message)
print(int(9.99))`,
        output: `Age next year: 22
9`,
        exercise: {
          en: "Convert the string \"45\" to an integer and add 5.",
          ps: "\"45\" string په بشپړې شمېرې بدل کړئ او 5 ور اضافه کړئ.",
        },
        answer: {
          en: "int(\"45\") + 5 gives 50.",
          ps: "int(\"45\") + 5 50 ورکوي.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "متنونه (Strings)" },
        body: {
          en: `Strings are sequences of characters in single or double quotes, and triple quotes span several lines. F-strings embed values directly inside text with braces, which is the clearest way to build messages. Indexing picks characters by position, and slicing extracts ranges, including from the end with negative indexes.

Strings are immutable: operations create new strings rather than changing the original. The in operator tests whether a substring exists, and len counts characters, including Pashto letters correctly.`,
          ps: `Stringونه د تورو لړۍ دي په یوو یا دوو کوټېشنونو کې، او درې کوټېشنونه په څو کرښو غځېږي. F-stringونه ارزښتونه مستقیماً په متن کې په قوسونو ځای پر ځای کوي، چې پیغامونو جوړولو تر ټولو روښانه لاره ده. Indexing توري په ځای ټاکي، او slicing حدونه راوباسي، له پای څخه په منفي indexونو سره.

Stringونه نه بدلېدونکي دي: عملونه نوي stringونه جوړوي، اصلي نه بدلوي. د in عمل کوونکی ازمايي چې فرعي متن شته که نه، او len توري شمېري، د پښتو تورو په ګډون سم.`,
        },
        code: `name = "Hana"
course = "Python"
print(f"{name} studies {course}")
word = "Kabul"
print(word[0], word[-1], word[1:4])
print("Python" in "Learn Python daily")`,
        output: `Hana studies Python
K l abu
True`,
        exercise: {
          en: "What does word[-1] return for word = \"Kabul\"?",
          ps: "word[-1] څه راګرځوي کله چې word = \"Kabul\" وي؟",
        },
        answer: {
          en: "The last character, \"l\", because negative indexes count from the end.",
          ps: "وروستی توری، \"l\"، ځکه منفي indexونه له پای څخه شمېرل کېږي.",
        },
      },
      {
        slug: "string-methods",
        title: { en: "String Methods", ps: "د String مېتودونه" },
        body: {
          en: `String methods clean and transform text. Strip removes surrounding whitespace, upper and lower change casing, replace swaps substrings, and split breaks text into a list of words. Join does the reverse, gluing a list into one string with a separator.

Startswith and endswith test the edges of a string, which is handy for file names and commands. Chaining methods, such as strip then title, builds a small cleaning pipeline in one readable line.`,
          ps: `د string مېتودونه متن پاکوي او بدلوي. Strip شاوخوا سپین واټن لرې کوي، upper او lower لوی کوچني توري بدلوي، replace فرعي متنونه بدلوي، او split متن د ټکو لېست ته ماتوي. Join برعکس کوي، لېست په جلا کوونکي سره په یوه string نښلوي.

Startswith او endswith د string څنډې ازمايي، چې د فایل نومونو او امرونو لپاره ګټور دی. مېتودونه لړۍ کول، لکه strip بیا title، په یوه لوستلو وړ کرښه کې کوچنی پاکولو پایپ لاین جوړوي.`,
        },
        code: `text = "  learn python daily  "
print(text.strip().title())
words = "java,python,css".split(",")
print(words)
print(" - ".join(words))
print("lesson.py".endswith(".py"))`,
        output: `Learn Python Daily
['java', 'python', 'css']
java - python - css
True`,
        exercise: {
          en: "Turn \"kabul herat\" into a list of two words.",
          ps: "\"kabul herat\" د دوو ټکو لېست ته واړوئ.",
        },
        answer: {
          en: "\"kabul herat\".split() gives ['kabul', 'herat'].",
          ps: "\"kabul herat\".split() ['kabul', 'herat'] ورکوي.",
        },
      },
      {
        slug: "booleans",
        title: { en: "Booleans", ps: "Booleans" },
        body: {
          en: `Booleans are the two values True and False, produced by comparisons and used in conditions. Python also treats empty values as falsy: zero, empty strings, empty lists, and None all behave like False in an if test. Everything else is truthy.

The bool function reveals this truthiness, which helps when validating input. Be careful with chained comparisons, though Python supports them elegantly, such as checking whether a score sits between 0 and 100.`,
          ps: `Booleans دوه ارزښتونه True او False دي، په پرتله کولو جوړېږي او په شرایطو کې کارېږي. Python تش ارزښتونه هم falsy ګڼي: صفر، تش stringونه، تش لېستونه او None ټول په if ازموینه کې د False په څېر چلند کوي. نور هر څه truthy دي.

د bool فنکشن دا رښتینولي ښيي، چې د ننوت کتلو پر مهال مرسته کوي. په لړۍ پرتله کولو کې احتیاط وکړئ، که څه هم Python یې په ښکلا ملاتړ کوي، لکه کتل چې نمرې د 0 او 100 ترمنځ دي که نه.`,
        },
        code: `score = 85
print(score >= 50)
print(bool(""))
print(bool("Kabul"))
print(0 <= score <= 100)`,
        output: `True
False
True
True`,
        exercise: {
          en: "Which values are falsy in Python? Name three.",
          ps: "کوم ارزښتونه په Python کې falsy دي؟ درې ونوموئ.",
        },
        answer: {
          en: "Zero, empty string, empty list, and None are all falsy (any three).",
          ps: "صفر، تش string، تش لېست او None ټول falsy دي (هر درې).",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي (Operators)" },
        body: {
          en: `Operators act on values: arithmetic for maths, comparison for tests, and logical operators and, or, not for combining conditions. Floor division with double slash discards the remainder, while percent gives the remainder itself, useful for even and odd checks.

Assignment operators such as += update variables in place. Membership operators in and not in test containers, and identity operators is and is not check whether two names point to the very same object, most often used with None.`,
          ps: `عمل کوونکي په ارزښتونو عمل کوي: حسابي د ریاضي لپاره، پرتله کول د ازموینو لپاره، او منطقي عمل کوونکي and، or، not د شرایطو یوځای کولو لپاره. په دوه سلیش floor division پاتې شونی غورځوي، خو سلنه پخپله پاتې شونی ورکوي، د جفت او طاق کتلو لپاره ګټور.

د ټاکلو عمل کوونکي لکه += متغیرات په خپل ځای تازه کوي. د غړیتوب عمل کوونکي in او not in کانټینرونه ازمايي، او د هویت عمل کوونکي is او is not ګوري چې دوه نومونه سم یوه object ته اشاره کوي که نه، اکثراً له None سره کارېږي.`,
        },
        code: `print(17 // 5)   # floor division
print(17 % 5)    # remainder
score = 80
score += 10
print(score)
print("Java" in ["Java", "CSS"])
print(score >= 50 and score <= 100)`,
        output: `3
2
90
True
True`,
        exercise: {
          en: "What is the difference between / and // in Python?",
          ps: "په Python کې د / او // ترمنځ څه توپیر دی؟",
        },
        answer: {
          en: "/ gives a float result, while // floors the result to a whole number discarding the remainder.",
          ps: "/ لسیزه پایله ورکوي، خو // پایله بشپړې شمېرې ته ښکته کوي او پاتې شونی غورځوي.",
        },
      },
      {
        slug: "lists",
        title: { en: "Lists", ps: "لېستونه (Lists)" },
        body: {
          en: `A list stores ordered items in square brackets and can grow or shrink as the program runs. Indexing and slicing work like strings, and lists are mutable, so items can be changed in place. Lists often hold one kind of thing, such as student names or prices.

List comprehensions build new lists in one expressive line by transforming or filtering another sequence. They replace many simple loops and are considered idiomatic Python when kept short and clear.`,
          ps: `لېست ترتیب شوي توکي په مربع قوسونو کې ساتي او د پروګرام چلېدو سره لوی یا کوچنی کېدای شي. Indexing او slicing د stringونو په څېر کار کوي، او لېستونه بدلېدونکي دي، نو توکي په خپل ځای بدلېدای شي. لېستونه اکثراً یو ډول شی ساتي، لکه د زده کوونکو نومونه یا قیمتونه.

List comprehensions په یوه څرګنده کرښه کې نوي لېستونه جوړوي د بلې لړۍ په بدلولو یا چاڼولو سره. دوی ډېر ساده لوپونه بدلوي او idiomatic Python ګڼل کېږي کله چې لنډ او روښانه وساتل شي.`,
        },
        code: `courses = ["Java", "Python", "CSS"]
courses[1] = "JavaScript"
print(courses)
scores = [45, 80, 62, 95]
passed = [s for s in scores if s >= 50]
print(passed)`,
        output: `['Java', 'JavaScript', 'CSS']
[80, 62, 95]`,
        exercise: {
          en: "Build a list of squares for numbers 1 to 5 with a comprehension.",
          ps: "له 1 تر 5 شمېرو مربعونو لېست په comprehension جوړ کړئ.",
        },
        answer: {
          en: "[n * n for n in range(1, 6)] gives [1, 4, 9, 16, 25].",
          ps: "[n * n for n in range(1, 6)] [1, 4, 9, 16, 25] ورکوي.",
        },
      },
      {
        slug: "list-methods",
        title: { en: "List Methods", ps: "د لېست مېتودونه" },
        body: {
          en: `List methods manage items: append adds one item to the end, extend adds many, insert places an item at a position, and remove deletes the first matching value. Pop removes and returns an item, by default the last, which suits stack behaviour.

Sort orders the list in place, reverse flips it, and sorted returns a new ordered list without touching the original. Copying with the copy method or a full slice prevents two names from sharing one list by surprise.`,
          ps: `د لېست مېتودونه توکي سمبالوي: append یو توکی پای ته ور اضافه کوي، extend ډېر ور اضافه کوي، insert توکی په ځای کې ږدي، او remove لومړی سمون لرونکی ارزښت حذف کوي. Pop توکی لرې کوي او راګرځوي، په ډیفالټ وروستی، چې stack چلند لپاره مناسب دی.

Sort لېست په خپل ځای تنظیموي، reverse یې اړوي، او sorted نوی تنظیم شوی لېست راګرځوي پرته له اصلي لمس کولو. په copy مېتود یا بشپړ slice کاپي کول مخنیوی کوي چې دوه نومونه په حیرانتیا یو لېست شریک کړي.`,
        },
        code: `students = ["Hana", "Omar"]
students.append("Sara")
students.insert(1, "Bilal")
print(students)
last = students.pop()
print(last, students)
print(sorted([85, 60, 92]))`,
        output: `['Hana', 'Bilal', 'Omar', 'Sara']
Sara ['Hana', 'Bilal', 'Omar']
[60, 85, 92]`,
        exercise: {
          en: "What is the difference between append and extend?",
          ps: "د append او extend ترمنځ څه توپیر دی؟",
        },
        answer: {
          en: "Append adds its argument as one item, while extend adds each item of the argument separately.",
          ps: "Append خپل argument د یوه توکي په توګه ور اضافه کوي، خو extend د argument هر توکی جلا ور اضافه کوي.",
        },
      },
      {
        slug: "tuples",
        title: { en: "Tuples", ps: "Tuples" },
        body: {
          en: `A tuple is an ordered collection in parentheses that cannot be changed after creation. Immutability makes tuples safe for fixed data such as coordinates, dates, or records that should not drift. Unpacking assigns tuple items to several variables in one line, a pattern you will use constantly.

Because tuples are immutable, they can serve as dictionary keys, unlike lists. A one-item tuple needs a trailing comma, otherwise Python sees ordinary parentheses.`,
          ps: `Tuple په قوسونو کې ترتیب شوې ټولګه ده چې له جوړېدو وروسته نه شي بدلېدای. نه بدلېدل tuples د ټاکلو معلوماتو لکه همغږو، نېټو یا هغو ریکارډونو لپاره خوندي کوي چې باید ونه خوځېږي. Unpacking د tuple توکي په یوه کرښه کې څو متغیراتو ته ټاکي، هغه نمونه چې تاسو به یې تل کاروئ.

ځکه tuples نه بدلېدونکي دي، د dictionary کیلي په توګه کارېدای شي، د لېستونو برعکس. یو توکي tuple وروستۍ کاما ته اړتیا لري، که نه Python عادي قوسونه ویني.`,
        },
        code: `point = (34.5, 69.2)
latitude, longitude = point
print(latitude, longitude)
single = ("Java",)
print(len(single))
# point[0] = 0  # Error: tuples cannot be changed`,
        output: `34.5 69.2
1`,
        exercise: {
          en: "Why does (\"Java\") not create a tuple?",
          ps: "ولې (\"Java\") tuple نه جوړوي؟",
        },
        answer: {
          en: "Without a comma it is just a string in parentheses; a one-item tuple needs (\"Java\",).",
          ps: "پرته له کاما دا یوازې په قوسونو کې string دی؛ یو توکي tuple (\"Java\",) ته اړتیا لري.",
        },
      },
      {
        slug: "sets",
        title: { en: "Sets", ps: "Sets (ټولګې)" },
        body: {
          en: `A set stores unique items with no duplicates and no guaranteed order, written with curly braces. Sets shine at membership tests and removing duplicates from a list. Mathematical operations such as union, intersection, and difference compare groups naturally.

Because order is not preserved, do not use a set when sequence matters. Converting a list to a set and back is the quickest deduplication trick, though the result order may change.`,
          ps: `Set ځانګړي توکي ساتي پرته له تکرارونو او پرته له تضمین شوي ترتیب، په غټو قوسونو لیکل کېږي. Sets د غړیتوب ازموینو او له لېست څخه تکرارونو لرې کولو کې ځلېږي. ریاضي عملونه لکه union، intersection او difference ډلې په طبیعي ډول پرتله کوي.

ځکه ترتیب نه ساتل کېږي، set هغه وخت مه کاروئ چې لړۍ مهمه وي. لېست set ته او بېرته بدلول تر ټولو چټک د تکرار لرې کولو چل دی، که څه هم د پایلې ترتیب بدلېدای شي.`,
        },
        code: `courses = {"Java", "Python", "Java", "CSS"}
print(courses)
java_students = {"Hana", "Omar", "Sara"}
python_students = {"Omar", "Bilal"}
print(java_students & python_students)  # in both
print(java_students | python_students)  # in either`,
        output: `{'Java', 'Python', 'CSS'} (order may vary)
{'Omar'}
{'Hana', 'Omar', 'Sara', 'Bilal'}`,
        exercise: {
          en: "Remove duplicates from [1, 2, 2, 3, 3, 3] using a set.",
          ps: "له [1, 2, 2, 3, 3, 3] څخه تکرارونه په set سره لرې کړئ.",
        },
        answer: {
          en: "list(set([1, 2, 2, 3, 3, 3])) gives a list containing 1, 2, and 3 once each.",
          ps: "list(set([1, 2, 2, 3, 3, 3])) هغه لېست ورکوي چې 1، 2 او 3 هر یو یو ځل لري.",
        },
      },
      {
        slug: "dictionaries",
        title: { en: "Dictionaries", ps: "Dictionaries (قاموسونه)" },
        body: {
          en: `A dictionary maps keys to values, like a real dictionary maps words to meanings. You read values by key, add or update pairs by assignment, and iterate over keys, values, or both with items. Dictionaries model records: a student with name, course, and score fields.

The get method returns a default instead of raising KeyError when a key is missing. Since Python 3.7 dictionaries remember insertion order, so printed output follows the order you built.`,
          ps: `Dictionary کیلي ارزښتونو ته نقشه کوي، لکه اصلي قاموس چې ټکي معناوو ته نقشه کوي. تاسو ارزښتونه په کیلي لولئ، جوړې په ټاکلو ور اضافه یا تازه کوئ، او په کیليو، ارزښتونو یا دواړو په items سره لوپ کوئ. Dictionaries ریکارډونه جوړوي: زده کوونکی چې name، course او score ساحې لري.

د get مېتود ډیفالټ راګرځوي، نه KeyError پورته کوي کله چې کیلي نه وي. له Python 3.7 راهیسې dictionaries د اچولو ترتیب یاد ساتي، نو چاپ شوې پایله هغه ترتیب تعقیبوي چې تاسو جوړ کړی.`,
        },
        code: `student = {"name": "Hana", "course": "Java", "score": 92}
print(student["name"])
student["city"] = "Kabul"
print(student.get("phone", "not provided"))
for key, value in student.items():
    print(key, "=", value)`,
        output: `Hana
not provided
name = Hana
course = Java
score = 92
city = Kabul`,
        exercise: {
          en: "Why prefer student.get(\"phone\") over student[\"phone\"] when the key may be missing?",
          ps: "ولې student.get(\"phone\") تر student[\"phone\"] غوره کړئ کله چې کیلي ښايي نه وي؟",
        },
        answer: {
          en: "Get returns None or your default instead of raising KeyError and stopping the program.",
          ps: "Get None یا ستاسو ډیفالټ راګرځوي، نه KeyError پورته کوي او پروګرام دروي.",
        },
      },
      {
        slug: "loop-control",
        title: { en: "Loop Control and Range", ps: "د لوپ کنټرول او Range" },
        body: {
          en: `The range function generates number sequences for loops, with start, stop, and step arguments; the stop value itself is excluded. Enumerate pairs each item with its index, and zip walks several lists together. Break exits a loop early and continue skips to the next item.

A loop can have an else clause that runs only when the loop finished without break, which suits search patterns. Choosing the right helper keeps loops short and their intent obvious.`,
          ps: `د range فنکشن د لوپونو لپاره شمېرې لړۍ جوړوي، په start، stop او step argumentونو سره؛ پخپله stop ارزښت نه شاملېږي. Enumerate هر توکی له index سره جوړه کوي، او zip څو لېستونه یوځای ګرځي. Break له لوپ څخه وختي وځي او continue بل توکي ته ځي.

لوپ else برخه لرلای شي چې یوازې هغه وخت چلېږي چې لوپ پرته له break ختم شي، چې لټون نمونو لپاره مناسب دی. سم مرستندوی ټاکل لوپونه لنډ او موخه یې ښکاره ساتي.`,
        },
        code: `for i in range(2, 11, 2):
    print(i, end=" ")
print()
names = ["Hana", "Omar"]
scores = [92, 78]
for name, score in zip(names, scores):
    print(name, score)`,
        output: `2 4 6 8 10
Hana 92
Omar 78`,
        exercise: {
          en: "What numbers does range(1, 10, 3) produce?",
          ps: "range(1, 10, 3) کومې شمېرې جوړوي؟",
        },
        answer: {
          en: "1, 4, and 7. The next value 10 equals the stop and is excluded.",
          ps: "1، 4 او 7. بل ارزښت 10 له stop سره برابر دی او نه شاملېږي.",
        },
      },
      {
        slug: "lambda",
        title: { en: "Lambda Functions", ps: "Lambda فنکشنونه" },
        body: {
          en: `A lambda is a small anonymous function written in one expression. Lambdas are most useful as arguments to functions like sorted, map, and filter, where naming a full function would add noise. The key argument of sorted with a lambda sorts records by any field you choose.

Keep lambdas tiny: if the logic needs several lines or a name for reuse, write a normal function with def. Readability beats cleverness in shared code.`,
          ps: `Lambda کوچنی بې نومه فنکشن دی چې په یوه بیان کې لیکل کېږي. Lambdas تر ټولو ګټور دي د هغو فنکشنونو argumentونو په توګه لکه sorted، map او filter، چېرې چې بشپړ فنکشن نومول به شور ور اضافه کړي. د sorted key argument په lambda سره ریکارډونه په هره ساحه تنظیموي چې تاسو یې ټاکئ.

Lambdas کوچني وساتئ: که منطق څو کرښو یا بیا کارولو لپاره نوم ته اړتیا لري، په def سره عادي فنکشن ولیکئ. په شریک کوډ کې لوستل تر هوښیارۍ ښه دي.`,
        },
        code: `students = [
    {"name": "Hana", "score": 92},
    {"name": "Omar", "score": 78},
    {"name": "Sara", "score": 85},
]
ranked = sorted(students, key=lambda s: s["score"], reverse=True)
for student in ranked:
    print(student["name"], student["score"])`,
        output: `Hana 92
Sara 85
Omar 78`,
        exercise: {
          en: "Sort the words [\"python\", \"java\", \"css\"] by length using a lambda.",
          ps: "[\"python\", \"java\", \"css\"] ټکي په اوږدوالي په lambda سره تنظیم کړئ.",
        },
        answer: {
          en: "sorted([\"python\", \"java\", \"css\"], key=lambda w: len(w)) gives ['css', 'java', 'python'].",
          ps: "sorted([\"python\", \"java\", \"css\"], key=lambda w: len(w)) ['css', 'java', 'python'] ورکوي.",
        },
      },
      {
        slug: "classes-and-objects",
        title: { en: "Classes and Objects", ps: "کلاسونه او Objectونه" },
        body: {
          en: `A class bundles data and behaviour into a blueprint; objects are instances created from it. The init method runs at creation and sets attributes through self, which refers to the current object. Methods defined in the class act on that object's data.

Classes model things with state and actions: a bank account with a balance and deposit method, or a student with courses and an average method. The str method controls how an object prints.`,
          ps: `کلاس معلومات او چلند په نقشه کې ډله کوي؛ objectونه هغه بېلګې دي چې ترې جوړېږي. د init مېتود په جوړېدو کې چلېږي او ځانګړتیاوې په self سره ټاکي، چې اوسني object ته اشاره کوي. هغه مېتودونه چې په کلاس کې تعریف شوي وي د هغه object په معلوماتو عمل کوي.

کلاسونه هغه شیان جوړوي چې حالت او کړنې لري: بانکي حساب چې بیلانس او deposit مېتود لري، یا زده کوونکی چې کورسونه او average مېتود لري. د str مېتود کنټرولوي چې object څنګه چاپ شي.`,
        },
        code: `class Student:
    def __init__(self, name, course):
        self.name = name
        self.course = course
        self.scores = []

    def average(self):
        return sum(self.scores) / len(self.scores)

hana = Student("Hana", "Java")
hana.scores = [90, 95, 88]
print(hana.name, hana.average())`,
        output: `Hana 91.0`,
        exercise: {
          en: "What is self inside a class method?",
          ps: "د کلاس مېتود دننه self څه دی؟",
        },
        answer: {
          en: "Self refers to the specific object the method was called on, giving access to its attributes.",
          ps: "Self هغه ځانګړي object ته اشاره کوي چې مېتود پرې بلل شوی، ځانګړتیاوو ته یې لاسرسی ورکوي.",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث (Inheritance)" },
        body: {
          en: `Inheritance lets a class reuse and extend another class. The child class inherits attributes and methods, adds its own, and can override behaviour. Calling super().init runs the parent setup before the child adds its extra fields.

Use inheritance for genuine is-a relationships: a GraduateStudent is a Student with a thesis. For has-a relationships, composition, storing an object inside another, is usually the cleaner design.`,
          ps: `میراث کلاس ته اجازه ورکوي چې بل کلاس بیا وکاروي او وغځوي. ماشوم کلاس ځانګړتیاوې او مېتودونه میراث اخلي، خپل ور اضافه کوي، او چلند بدلاولای شي. super().init غوښتل د پلار تنظیم چلوي مخکې له دې چې ماشوم خپلې اضافي ساحې ور اضافه کړي.

میراث د اصلي is-a اړیکو لپاره وکاروئ: GraduateStudent زده کوونکی دی چې تیزس لري. د has-a اړیکو لپاره، ترکیب، object د بل دننه ساتل، معمولاً پاک ډیزاین دی.`,
        },
        code: `class Person:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return "Hello, I am " + self.name

class Teacher(Person):
    def __init__(self, name, subject):
        super().__init__(name)
        self.subject = subject

    def greet(self):
        return super().greet() + ", I teach " + self.subject

print(Teacher("Laila", "Java").greet())`,
        output: `Hello, I am Laila, I teach Java`,
        exercise: {
          en: "Why call super().__init__ in a child class?",
          ps: "ولې په ماشوم کلاس کې super().__init__ وغواړئ؟",
        },
        answer: {
          en: "It runs the parent class setup so inherited attributes are created before the child adds its own.",
          ps: "دا د پلار کلاس تنظیم چلوي ترڅو میراث شوې ځانګړتیاوې جوړې شي مخکې له دې چې ماشوم خپلې ور اضافه کړي.",
        },
      },
      {
        slug: "iterators",
        title: { en: "Iterators and Generators", ps: "Iterators او Generators" },
        body: {
          en: `An iterator produces values one at a time, and every for loop uses one behind the scenes. Generators are functions that yield values lazily, pausing between each, so they can represent huge or even endless sequences without storing them all in memory.

Yield turns a function into a generator; each next call resumes where it paused. This is ideal for reading large files line by line or generating lesson numbers on demand.`,
          ps: `Iterator ارزښتونه یو په یو جوړوي، او هر for لوپ یې شاته کاروي. Generators هغه فنکشنونه دي چې ارزښتونه په سستۍ yield کوي، د هر یوه ترمنځ درېږي، نو لویې یا حتی بې پای لړۍ ښودلای شي پرته له ټولو په حافظه کې ساتلو.

Yield فنکشن په generator بدلوي؛ هر next غوښتنه له هغه ځایه بیا پیلېږي چې درېدلی و. دا د لویو فایلونو کرښه په کرښه لوستلو یا د اړتیا سره سم درس شمېرو جوړولو لپاره مثالی دی.`,
        },
        code: `def lesson_numbers(limit):
    number = 1
    while number <= limit:
        yield number
        number += 1

for n in lesson_numbers(4):
    print("Lesson", n)`,
        output: `Lesson 1
Lesson 2
Lesson 3
Lesson 4`,
        exercise: {
          en: "What is the advantage of a generator over building a huge list?",
          ps: "د generator ګټه تر لوی لېست جوړولو څه ده؟",
        },
        answer: {
          en: "It produces values one at a time, using little memory even for very large sequences.",
          ps: "دا ارزښتونه یو په یو جوړوي، لږه حافظه کاروي حتی د ډېرو لویو لړیو لپاره.",
        },
      },
      {
        slug: "modules",
        title: { en: "Modules", ps: "Modules (ماډولونه)" },
        body: {
          en: `A module is a Python file whose functions and classes other files can import. The standard library ships with modules for maths, dates, random choices, and much more, so always check there before writing your own. Importing only the names you need keeps code clear.

Your own project splits naturally into modules: one for data, one for calculations, one for the interface. The if __name__ == main guard lets a file act as both a library and a runnable script.`,
          ps: `Module د Python فایل دی چې فنکشنونه او کلاسونه یې نور فایلونه import کولای شي. معیاري کتابتون د ریاضي، نېټو، تصادفي انتخابونو او ډېرو نورو لپاره modules لري، نو تل لومړی هلته وګورئ مخکې له خپل لیکلو. یوازې هغه نومونه import کول چې ورته اړتیا لرئ کوډ روښانه ساتي.

ستاسو خپله پروژه په طبیعي ډول په modules وېشل کېږي: یو د معلوماتو لپاره، یو د حسابونو لپاره، یو د انټرفېس لپاره. د if __name__ == main ساتونکی فایل ته اجازه ورکوي چې هم کتابتون وي هم چلېدونکی سکریپټ.`,
        },
        code: `import math
import random
from datetime import date

print(math.sqrt(144))
print(random.randint(1, 6))
print(date.today().year)`,
        output: `12.0
A random whole number from 1 to 6
The current year`,
        exercise: {
          en: "Import only the sqrt function from the math module.",
          ps: "یوازې sqrt فنکشن له math ماډول څخه import کړئ.",
        },
        answer: {
          en: "from math import sqrt, then call sqrt(81).",
          ps: "from math import sqrt، بیا sqrt(81) وغواړئ.",
        },
      },
      {
        slug: "dates",
        title: { en: "Dates and Times", ps: "نېټې او وختونه" },
        body: {
          en: `The datetime module handles dates and times. Date.today gives the current date, and datetime.now adds the time. Strftime formats a date into text with codes for year, month, and day, while strptime parses text back into a date.

Subtracting dates gives a timedelta, perfect for countdowns to an exam or computing ages. Store dates in ISO format, year-month-day, so they sort correctly as plain text.`,
          ps: `د datetime ماډول نېټې او وختونه سمبالوي. Date.today اوسنۍ نېټه ورکوي، او datetime.now وخت ور اضافه کوي. Strftime نېټه په متن بدلوي د کال، میاشتې او ورځې کوډونو سره، خو strptime متن بېرته نېټې ته parse کوي.

نېټې منفي کول timedelta ورکوي، د ازموینې شمېرنې یا عمرونو حسابولو لپاره بشپړ. نېټې په ISO بڼه وساتئ، کال-میاشت-ورځ، ترڅو د ساده متن په توګه سم تنظیم شي.`,
        },
        code: `from datetime import date, timedelta

today = date.today()
exam = today + timedelta(days=30)
print("Today:", today.isoformat())
print("Exam in 30 days:", exam.isoformat())
print(today.strftime("%d %B %Y"))`,
        output: `Today: (current date in ISO format)
Exam in 30 days: (date 30 days later)
The current date like 15 December 2026`,
        exercise: {
          en: "How do you find the date 7 days from today?",
          ps: "له نن څخه 7 ورځې وروسته نېټه څنګه مومئ؟",
        },
        answer: {
          en: "date.today() + timedelta(days=7) after importing both from datetime.",
          ps: "date.today() + timedelta(days=7) وروسته له دې چې دواړه له datetime import کړئ.",
        },
      },
      {
        slug: "json",
        title: { en: "JSON in Python", ps: "په Python کې JSON" },
        body: {
          en: `The json module converts between Python objects and JSON text. Dumps turns dictionaries and lists into a JSON string, loads parses JSON text back, and dump and load do the same with files. JSON is the common language between Python programs, web APIs, and saved settings.

Python True, False, and None become true, false, and null in JSON automatically. Always handle the error when loading JSON from outside, because malformed text raises JSONDecodeError.`,
          ps: `د json ماډول د Python objectونو او JSON متن ترمنځ بدلوي. Dumps dictionaries او لېستونه په JSON string بدلوي، loads JSON متن بېرته parse کوي، او dump او load همدا کار له فایلونو سره کوي. JSON د Python پروګرامونو، وېب APIګانو او ساتل شویو تنظیماتو ترمنځ عامه ژبه ده.

د Python True، False او None په JSON کې په خپله true، false او null کېږي. کله چې له بهر څخه JSON لوډوئ تل تېروتنه سمبال کړئ، ځکه ناسم متن JSONDecodeError پورته کوي.`,
        },
        code: `import json

student = {"name": "Hana", "course": "Java", "passed": True}
text = json.dumps(student)
print(text)
back = json.loads(text)
print(back["name"], back["passed"])`,
        output: `{"name": "Hana", "course": "Java", "passed": true}
Hana True`,
        exercise: {
          en: "Convert the JSON text '{\"city\": \"Herat\"}' into a Python dictionary.",
          ps: "'{\"city\": \"Herat\"}' JSON متن په Python dictionary بدل کړئ.",
        },
        answer: {
          en: "Use json.loads on the text after importing the json module.",
          ps: "json ماډول import کولو وروسته په متن json.loads وکاروئ.",
        },
      },
      {
        slug: "regex",
        title: { en: "Regular Expressions", ps: "Regular Expressions" },
        body: {
          en: `Regular expressions describe text patterns for searching and validation. The re module searches, matches, and substitutes: search finds a pattern anywhere, findall returns every match, and sub replaces matches with new text. Character classes like digit and word shortcuts keep patterns compact.

Regex is powerful for validating emails, extracting numbers, and cleaning text, but patterns grow unreadable quickly. Write them in raw strings, test them on examples, and prefer simple string methods when they suffice.`,
          ps: `Regular expressions د لټون او کتنې لپاره متن نمونې تشریح کوي. د re ماډول لټوي، سمون کوي او بدلوي: search نمونه هر ځای مومي، findall هر سمون راګرځوي، او sub سمونونه په نوي متن بدلوي. د تورو ټولګې لکه digit او word لنډې لارې نمونې لنډې ساتي.

Regex د برېښنالیکونو کتلو، شمېرو راوېستلو او متن پاکولو لپاره قوي دی، خو نمونې ژر نه لوستل کېدونکې کېږي. په raw stringونو یې ولیکئ، په بېلګو یې وازمایئ، او ساده string مېتودونه غوره کړئ کله چې بس وي.`,
        },
        code: `import re

text = "Lessons 1, 2 and 10 are ready"
numbers = re.findall(r"\\d+", text)
print(numbers)
clean = re.sub(r"\\s+", " ", "too    many   spaces")
print(clean)
print(bool(re.search(r"^07\\d{8}$", "0701234567")))`,
        output: `['1', '2', '10']
too many spaces
True`,
        exercise: {
          en: "Find all words starting with a capital letter in \"Kabul and Herat\".",
          ps: "په \"Kabul and Herat\" کې ټول هغه ټکي ومومئ چې په لوی توري پیلېږي.",
        },
        answer: {
          en: "re.findall(r\"[A-Z][a-z]+\", \"Kabul and Herat\") gives ['Kabul', 'Herat'].",
          ps: "re.findall(r\"[A-Z][a-z]+\", \"Kabul and Herat\") ['Kabul', 'Herat'] ورکوي.",
        },
      },
      {
        slug: "file-handling",
        title: { en: "File Handling", ps: "د فایلونو سمبالول" },
        body: {
          en: `Python reads and writes files with the open function and a mode: r for reading, w for writing (replacing content), and a for appending. The with statement closes the file automatically when the block ends, even if an error occurs, so always prefer it.

Reading line by line suits large files, while read loads everything at once for small ones. Specify encoding utf-8 so Pashto text survives the round trip correctly.`,
          ps: `Python فایلونه په open فنکشن او حالت سره لولي او لیکي: r د لوستلو لپاره، w د لیکلو لپاره (منځپانګه بدلوي)، او a د ور اضافه کولو لپاره. د with جمله فایل په خپله بندوي کله چې بلاک ختم شي، حتی که تېروتنه وشي، نو تل یې غوره کړئ.

کرښه په کرښه لوستل لویو فایلونو لپاره مناسب دی، خو read هر څه یوځای لوډوي د کوچنیو لپاره. Encoding utf-8 مشخص کړئ ترڅو پښتو متن په تګ راتګ کې سم پاتې شي.`,
        },
        code: `with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Java lesson 1\\n")
    file.write("Python lesson 1\\n")

with open("notes.txt", encoding="utf-8") as file:
    for line in file:
        print(line.strip())`,
        output: `Java lesson 1
Python lesson 1`,
        exercise: {
          en: "Why use with when opening files?",
          ps: "ولې د فایلونو پرانېستلو پر مهال with وکاروئ؟",
        },
        answer: {
          en: "It closes the file automatically when the block ends, even if an error happens inside.",
          ps: "دا فایل په خپله بندوي کله چې بلاک ختم شي، حتی که دننه تېروتنه وشي.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې (Exceptions)" },
        body: {
          en: `Exceptions signal errors such as dividing by zero, missing files, or invalid conversions. Try and except let you catch specific errors and respond, else runs when no error occurred, and finally always runs for cleanup. Catching specific exceptions beats a bare except, which hides real bugs.

Raise your own exceptions when input breaks your rules, turning silent wrong answers into clear failures. Good error messages tell the user what happened and what to do next.`,
          ps: `استثناوې تېروتنې نښه کوي لکه په صفر تقسیم، ورک فایلونه، یا ناسم بدلونونه. Try او except تاسو ته اجازه درکوي ځانګړې تېروتنې ونیسئ او ځواب ورکړئ، else هغه وخت چلېږي چې تېروتنه نه وي شوې، او finally تل د پاکولو لپاره چلېږي. ځانګړې استثناوې نیول تر تش except ښه دي، چې اصلي تېروتنې پټوي.

خپلې استثناوې raise کړئ کله چې ننوت ستاسو قانونونه ماتوي، خاموش ناسم ځوابونه په روښانه ناکامیو بدلوي. ښه د تېروتنې پیغامونه کارونکي ته وايي څه وشول او بل څه وکړي.`,
        },
        code: `def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

try:
    print(divide(10, 0))
except ValueError as error:
    print("Problem:", error)
finally:
    print("Done")`,
        output: `Problem: Cannot divide by zero
Done`,
        exercise: {
          en: "Catch a ValueError when converting \"abc\" to an integer.",
          ps: "ValueError ونیسئ کله چې \"abc\" په بشپړې شمېرې بدلوئ.",
        },
        answer: {
          en: "try: int(\"abc\") except ValueError: print(\"Not a number\")",
          ps: "try: int(\"abc\") except ValueError: print(\"Not a number\")",
        },
      },
      {
        slug: "project-grade-tracker",
        title: { en: "Project: Grade Tracker", ps: "پروژه: د نمرو تعقیبونکی" },
        body: {
          en: `In this project you build a grade tracker combining the Python lessons. Students are dictionaries in a list, functions compute averages and letter grades, and results save to a JSON file so they persist between runs. Input validation with try and except keeps bad data out.

Extend it with a menu loop, searching by name, and sorting by average with a lambda. Each feature uses one lesson's tool, which is exactly how real programs grow.`,
          ps: `په دې پروژه کې تاسو د نمرو تعقیبونکی جوړوئ چې د Python درسونه یوځای کوي. زده کوونکي په لېست کې dictionaries دي، فنکشنونه اوسطونه او د تورو درجې حسابوي، او پایلې په JSON فایل کې ساتل کېږي ترڅو د چلېدو ترمنځ پاتې شي. په try او except سره د ننوت کتنه ناسم معلومات بهر ساتي.

په مینو لوپ، په نوم لټون، او په lambda سره په اوسط تنظیمولو یې وغځوئ. هره ځانګړتیا د یوه درس وسیله کاروي، چې سم هماغسې اصلي پروګرامونه وده کوي.`,
        },
        code: `import json

students = [
    {"name": "Hana", "scores": [90, 95, 88]},
    {"name": "Omar", "scores": [70, 65, 80]},
    {"name": "Sara", "scores": [85, 92, 89]},
]

def average(student):
    return sum(student["scores"]) / len(student["scores"])

def grade(avg):
    if avg >= 90:
        return "A"
    if avg >= 80:
        return "B"
    if avg >= 70:
        return "C"
    return "D"

ranked = sorted(students, key=average, reverse=True)
for student in ranked:
    avg = average(student)
    print(student["name"], round(avg, 1), grade(avg))

with open("grades.json", "w", encoding="utf-8") as file:
    json.dump(students, file)`,
        output: `Hana 91.0 A
Sara 88.7 B
Omar 71.7 C`,
        exercise: {
          en: "Add a function that returns only students whose average is at least 80.",
          ps: "داسې فنکشن ور اضافه کړئ چې یوازې هغه زده کوونکي راګرځوي چې اوسط یې لږ تر لږه 80 وي.",
        },
        answer: {
          en: "def top(students): return [s for s in students if average(s) >= 80]",
          ps: "def top(students): return [s for s in students if average(s) >= 80]",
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
      {
        slug: "comments",
        title: { en: "Java Comments", ps: "د Java تبصرې" },
        body: {
          en: `Comments explain code to humans and are ignored by the compiler. Two slashes start a single-line comment, and slash-star with star-slash wraps multi-line comments. A third form, the documentation comment starting with slash and two stars, feeds tools that generate API documentation.

Good comments explain why a decision was made, not what obvious code does. Keep them accurate: a wrong comment is worse than none, because readers trust it.`,
          ps: `تبصرې کوډ انسانانو ته تشریح کوي او compiler یې له پامه غورځوي. دوه سلیشونه یوې کرښې تبصره پیلوي، او سلیش ستوری له ستوري سلیش سره څو کرښې تبصرې رانغاړي. درېیمه بڼه، د مستنداتو تبصره چې په سلیش او دوو ستورو پیلېږي، هغه وسیلې تغذیه کوي چې API مستندات جوړوي.

ښې تبصرې تشریح کوي ولې پرېکړه شوې، نه هغه څه چې ښکاره کوډ یې کوي. دقیقې یې وساتئ: ناسمه تبصره تر هېڅ تبصرې بده ده، ځکه لوستونکي پرې باور کوي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        // Prices are in Afghan afghani
        int price = 350;
        /* Discount applies only
           during the first week. */
        int discount = 50;
        System.out.println(price - discount);
    }
}`,
        output: `300`,
        exercise: {
          en: "Write a single-line comment above a variable explaining what it stores.",
          ps: "د متغیر پورته یوې کرښې تبصره ولیکئ چې تشریح کړي څه ساتي.",
        },
        answer: {
          en: "For example: // Number of enrolled students, above the declaration.",
          ps: "د بېلګې په توګه: // Number of enrolled students، د اعلان پورته.",
        },
      },
      {
        slug: "data-types",
        title: { en: "Data Types", ps: "د معلوماتو ډولونه" },
        body: {
          en: `Java is strongly typed: every variable declares its type, and the compiler enforces it. Primitive types store simple values directly: int for whole numbers, double for decimals, boolean for true or false, and char for a single character. Long, float, short, and byte cover other sizes.

Reference types, such as String and arrays, store a reference to an object. Choosing the right type saves memory and prevents whole categories of mistakes before the program runs.`,
          ps: `Java په کلکه ډول لرونکې ده: هر متغیر خپل ډول اعلانوي، او compiler یې پلي کوي. Primitive ډولونه ساده ارزښتونه مستقیماً ساتي: int د بشپړو شمېرو لپاره، double د لسیزو لپاره، boolean د true یا false لپاره، او char د یوه توري لپاره. Long، float، short او byte نورې اندازې پوښي.

Reference ډولونه، لکه String او arrayګانې، object ته حواله ساتي. سم ډول ټاکل حافظه ساتي او د تېروتنو بشپړې کټګورۍ مخنیوی کوي مخکې له پروګرام چلېدو.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int students = 120;
        double price = 349.99;
        boolean enrolled = true;
        char grade = 'A';
        System.out.println(students);
        System.out.println(price);
        System.out.println(enrolled);
        System.out.println(grade);
    }
}`,
        output: `120
349.99
true
A`,
        exercise: {
          en: "Declare a variable for a student's age and one for their average score.",
          ps: "د زده کوونکي عمر لپاره متغیر او د اوسط نمرو لپاره بل اعلان کړئ.",
        },
        answer: {
          en: "int age = 20; double average = 87.5;",
          ps: "int age = 20; double average = 87.5;",
        },
      },
      {
        slug: "casting",
        title: { en: "Type Casting", ps: "ډول بدلول (Casting)" },
        body: {
          en: `Casting converts a value from one numeric type to another. Widening casts, such as int to double, happen automatically because no information is lost. Narrowing casts, such as double to int, must be written explicitly with the target type in parentheses, and the fractional part is cut off.

Casting appears in division problems: dividing two integers gives an integer, so cast one to double first when you need a decimal answer. The compiler forces you to acknowledge possible data loss.`,
          ps: `Casting ارزښت له یوه شمېره ډول څخه بل ته بدلوي. پراخول castونه، لکه int double ته، په خپله کېږي ځکه معلومات نه ورکېږي. تنګول castونه، لکه double int ته، باید په ښکاره ولیکل شي چې هدف ډول په قوسونو کې وي، او لسیزه برخه پرې کېږي.

Casting د تقسیم ستونزو کې راځي: دوې بشپړې شمېرې تقسیمول بشپړه شمېره ورکوي، نو یو یې لومړی double ته بدل کړئ کله چې لسیز ځواب ته اړتیا لرئ. Compiler تاسو اړ کوي چې ممکنه معلومات ورکېدل ومنئ.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int total = 7;
        int count = 2;
        double average = (double) total / count;
        int truncated = (int) 9.99;
        System.out.println(average);
        System.out.println(truncated);
    }
}`,
        output: `3.5
9`,
        exercise: {
          en: "Why does 7 / 2 give 3 in Java, and how do you get 3.5?",
          ps: "ولې 7 / 2 په Java کې 3 ورکوي، او 3.5 څنګه ترلاسه کوئ؟",
        },
        answer: {
          en: "Both operands are integers, so integer division discards the fraction. Cast one to double: (double) 7 / 2 gives 3.5.",
          ps: "دواړه عمل کېدونکي بشپړې شمېرې دي، نو بشپړ تقسیم برخه غورځوي. یو double ته بدل کړئ: (double) 7 / 2 3.5 ورکوي.",
        },
      },
      {
        slug: "operators",
        title: { en: "Operators", ps: "عمل کوونکي (Operators)" },
        body: {
          en: `Operators perform actions on values. Arithmetic operators add, subtract, multiply, divide, and give remainders with percent. Increment and decrement adjust a variable by one, assignment operators such as += update in place, and comparison operators return booleans.

Logical operators combine conditions: && for and, || for or, and ! for not. The && and || operators short-circuit, skipping the right side when the result is already decided, which protects checks like testing a reference before using it.`,
          ps: `عمل کوونکي په ارزښتونو کړنې ترسره کوي. حسابي عمل کوونکي جمع، منفي، ضرب، تقسیم کوي او په سلنه پاتې شونی ورکوي. زیاتول او کمول متغیر په یوه تنظیموي، د ټاکلو عمل کوونکي لکه += په خپل ځای تازه کوي، او د پرتله کولو عمل کوونکي booleanونه راګرځوي.

منطقي عمل کوونکي شرایط یوځای کوي: && د او لپاره، || د یا لپاره، او ! د نه لپاره. د && او || عمل کوونکي لنډ سرکټ کوي، ښي اړخ پرېږدي کله چې پایله لا پرېکړه شوې وي، چې هغه کتنې ساتي لکه حواله له کارولو مخکې ازمېل.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int score = 80;
        score += 10;
        boolean passed = score >= 50 && score <= 100;
        System.out.println(score);
        System.out.println(17 % 5);
        System.out.println(passed);
    }
}`,
        output: `90
2
true`,
        exercise: {
          en: "What does the % operator return for 17 % 5?",
          ps: "د % عمل کوونکی د 17 % 5 لپاره څه راګرځوي؟",
        },
        answer: {
          en: "The remainder after division, which is 2.",
          ps: "له تقسیم وروسته پاتې شونی، چې 2 دی.",
        },
      },
      {
        slug: "strings",
        title: { en: "Strings", ps: "متنونه (Strings)" },
        body: {
          en: `A String is an object holding text, created with double quotes. Strings are immutable: methods return new strings instead of changing the original. You join strings with the plus operator, and length, charAt, and indexOf inspect them.

Compare strings with equals, never with ==, because == compares references rather than content. Two strings with the same letters may be different objects, and equals is the method that checks the letters.`,
          ps: `String هغه object دی چې متن ساتي، په دوو کوټېشنونو جوړېږي. Stringونه نه بدلېدونکي دي: مېتودونه نوي stringونه راګرځوي، اصلي نه بدلوي. تاسو stringونه په جمع عمل کوونکي یوځای کوئ، او length، charAt او indexOf یې ګوري.

Stringونه په equals پرتله کړئ، هېڅکله په == نه، ځکه == حوالې پرتله کوي، نه منځپانګه. دوه stringونه چې یو توري لري ښايي بېلابېل objectونه وي، او equals هغه مېتود دی چې توري ګوري.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        String name = "Hana";
        String course = "Java";
        System.out.println(name + " studies " + course);
        System.out.println(course.length());
        System.out.println(course.equals("Java"));
    }
}`,
        output: `Hana studies Java
4
true`,
        exercise: {
          en: "Why must you compare strings with equals instead of ==?",
          ps: "ولې باید stringونه په equals پرتله کړئ، نه په ==؟",
        },
        answer: {
          en: "== compares object references, while equals compares the actual characters.",
          ps: "== د object حوالې پرتله کوي، خو equals اصلي توري پرتله کوي.",
        },
      },
      {
        slug: "string-methods",
        title: { en: "String Methods", ps: "د String مېتودونه" },
        body: {
          en: `String methods transform and inspect text. ToUpperCase and toLowerCase change casing, trim removes surrounding spaces, substring extracts a range, and replace swaps text. Contains, startsWith, and endsWith test content, and split breaks text into an array.

Because strings are immutable, every method returns a new string; forgetting to store the result is a classic beginner bug. Chaining methods builds a cleaning pipeline in one line.`,
          ps: `د string مېتودونه متن بدلوي او ګوري. ToUpperCase او toLowerCase لوی کوچني توري بدلوي، trim شاوخوا واټنونه لرې کوي، substring حد راوباسي، او replace متن بدلوي. Contains، startsWith او endsWith منځپانګه ازمايي، او split متن په array ماتوي.

ځکه stringونه نه بدلېدونکي دي، هر مېتود نوی string راګرځوي؛ پایله ساتل هېرول کلاسیکه د پیل کونکي تېروتنه ده. مېتودونه لړۍ کول په یوه کرښه کې پاکولو پایپ لاین جوړوي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        String text = "  learn java daily  ";
        System.out.println(text.trim().toUpperCase());
        System.out.println(text.contains("java"));
        String[] parts = "java,python,css".split(",");
        System.out.println(parts.length);
        System.out.println(parts[1]);
    }
}`,
        output: `LEARN JAVA DAILY
true
3
python`,
        exercise: {
          en: "Extract the first four characters of \"JavaScript\" using substring.",
          ps: "د \"JavaScript\" لومړي څلور توري په substring راوباسئ.",
        },
        answer: {
          en: "\"JavaScript\".substring(0, 4) gives \"Java\".",
          ps: "\"JavaScript\".substring(0, 4) \"Java\" ورکوي.",
        },
      },
      {
        slug: "math",
        title: { en: "Math Class", ps: "د Math کلاس" },
        body: {
          en: `The Math class provides static methods for common mathematics: max and min compare values, sqrt and pow handle roots and powers, and round, floor, and ceil control rounding. Math.random returns a double from 0 up to but not including 1, the basis for dice and random choices.

Constants such as Math.PI are ready to use. Because the methods are static, you call them on the class itself without creating an object.`,
          ps: `د Math کلاس د عامې ریاضي لپاره static مېتودونه وړاندې کوي: max او min ارزښتونه پرتله کوي، sqrt او pow ریښې او توان سمبالوي، او round، floor او ceil ګردول کنټرولوي. Math.random له 0 څخه تر 1 پورې (1 نه شامل) double راګرځوي، د ډایس او تصادفي انتخابونو بنسټ.

ثابتونه لکه Math.PI کارولو ته چمتو دي. ځکه مېتودونه static دي، تاسو یې په خپله کلاس غواړئ پرته له object جوړولو.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(12, 45));
        System.out.println(Math.sqrt(144));
        System.out.println(Math.round(4.6));
        int dice = (int) (Math.random() * 6) + 1;
        System.out.println(dice >= 1 && dice <= 6);
    }
}`,
        output: `45
12.0
5
true`,
        exercise: {
          en: "Generate a random whole number from 1 to 10.",
          ps: "له 1 تر 10 پورې تصادفي بشپړه شمېره جوړه کړئ.",
        },
        answer: {
          en: "(int) (Math.random() * 10) + 1",
          ps: "(int) (Math.random() * 10) + 1",
        },
      },
      {
        slug: "booleans",
        title: { en: "Booleans", ps: "Booleans" },
        body: {
          en: `A boolean holds exactly true or false and drives every condition in Java. Comparisons produce booleans, and logical operators combine them. Unlike some languages, Java does not treat numbers as booleans: an if condition must be a real boolean expression.

Naming booleans as questions, such as isEnrolled or hasPassed, makes conditions read like sentences. This small habit prevents inverted-logic bugs that are painful to find later.`,
          ps: `Boolean دقیقاً true یا false ساتي او په Java کې هر شرط چلوي. پرتله کول booleanونه جوړوي، او منطقي عمل کوونکي یې یوځای کوي. د ځینو ژبو برعکس، Java شمېرې boolean نه ګڼي: د if شرط باید اصلي boolean بیان وي.

Booleans د پوښتنو په توګه نومول، لکه isEnrolled یا hasPassed، شرایط د جملو په څېر لوستل کوي. دا کوچنی عادت د برعکس منطق تېروتنې مخنیوی کوي چې وروسته موندل یې دردناک دي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int score = 85;
        boolean hasPassed = score >= 50;
        boolean isExcellent = score >= 90;
        System.out.println(hasPassed);
        System.out.println(isExcellent);
        if (hasPassed && !isExcellent) {
            System.out.println("Passed, keep improving");
        }
    }
}`,
        output: `true
false
Passed, keep improving`,
        exercise: {
          en: "Why does if (1) fail to compile in Java?",
          ps: "ولې if (1) په Java کې نه compile کېږي؟",
        },
        answer: {
          en: "Java requires a boolean condition, and the integer 1 is not a boolean.",
          ps: "Java boolean شرط غواړي، او بشپړه شمېره 1 boolean نه ده.",
        },
      },
      {
        slug: "switch",
        title: { en: "Switch Statements", ps: "Switch جملې" },
        body: {
          en: `A switch statement compares one value against several cases and runs the matching block. Each case ends with break; without it, execution falls through into the next case. The default case handles values that match nothing.

Modern Java also offers switch expressions with arrow syntax, which return a value and do not fall through. Switch suits fixed choices like menu options and day names, while if-else suits ranges.`,
          ps: `Switch جمله یو ارزښت له څو caseونو سره پرتله کوي او سمون لرونکی بلاک چلوي. هر case په break ختمېږي؛ پرته له دې، اجرا بل case ته لوېږي. Default case هغه ارزښتونه سمبالوي چې هېڅ سمون نه لري.

عصري Java switch بیانونه هم وړاندې کوي په غشي نحو سره، چې ارزښت راګرځوي او نه لوېږي. Switch ټاکلو انتخابونو لکه مینو انتخابونو او ورځو نومونو لپاره مناسب دی، خو if-else حدونو لپاره.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int day = 3;
        String name = switch (day) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            default -> "Another day";
        };
        System.out.println(name);
    }
}`,
        output: `Wednesday`,
        exercise: {
          en: "What happens in a classic switch if you forget break?",
          ps: "په کلاسیک switch کې څه کېږي که break هېر کړئ؟",
        },
        answer: {
          en: "Execution falls through into the following cases until it reaches a break or the end.",
          ps: "اجرا ورپسې caseونو ته لوېږي تر هغه چې break یا پای ته ورسېږي.",
        },
      },
      {
        slug: "break-and-continue",
        title: { en: "Break and Continue", ps: "Break او Continue" },
        body: {
          en: `Break exits a loop or switch immediately, while continue skips the rest of the current iteration and moves to the next. Together they express early exits and skipped values without deep nesting. A labelled break can exit an outer loop from inside a nested one, though it should be used sparingly.

Prefer clear loop conditions where possible; break and continue shine when the stopping reason is discovered midway through the work.`,
          ps: `Break له لوپ یا switch څخه سمدستي وځي، خو continue د اوسني پړاو پاتې برخه پرېږدي او بل ته ځي. یوځای دوی وختي وتل او پرېښودل شوي ارزښتونه پرته له ژورې دننه کولو بیانوي. نښه شوی break کولای شي له دننه لوپ څخه بهرني لوپ ته ووځي، که څه هم باید په کمه اندازه وکارېږي.

روښانه لوپ شرایط غوره کړئ چېرې چې ممکن وي؛ break او continue هغه وخت ځلېږي چې د درولو لامل د کار په منځ کې وموندل شي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 3) continue;
            if (i == 7) break;
            System.out.println(i);
        }
    }
}`,
        output: `1
2
4
5
6`,
        exercise: {
          en: "Print numbers 1 to 20 but skip multiples of 5 using continue.",
          ps: "له 1 تر 20 شمېرې چاپ کړئ خو د 5 ضربونه په continue سره پرېږدئ.",
        },
        answer: {
          en: "Inside the loop: if (i % 5 == 0) continue; then print i.",
          ps: "د لوپ دننه: if (i % 5 == 0) continue; بیا i چاپ کړئ.",
        },
      },
      {
        slug: "arrays",
        title: { en: "Arrays", ps: "Arrayګانې" },
        body: {
          en: `An array stores a fixed number of values of one type, reached by index starting at zero. The length field gives the size, and enhanced for loops visit every element without index management. Arrays are objects, so assigning one array to another shares the same storage.

Fixed size is both strength and limitation: when the count is unknown or changes, collections such as ArrayList fit better. Accessing an index outside the range throws ArrayIndexOutOfBoundsException.`,
          ps: `Array د یوه ډول ټاکلی شمېر ارزښتونه ساتي، په index رسېږئ چې له صفر پیلېږي. د length ساحه اندازه ورکوي، او ښه شوي for لوپونه هر عنصر ته ځي پرته له index سمبالولو. Arrayګانې objectونه دي، نو یو array بل ته ټاکل هماغه ساتنه شریکوي.

ټاکلې اندازه هم قوت دی هم محدودیت: کله چې شمېر نامعلوم وي یا بدلېږي، ټولګې لکه ArrayList ښه مناسبې دي. له حد بهر index ته لاسرسی ArrayIndexOutOfBoundsException پورته کوي.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        String[] courses = {"Java", "Python", "CSS"};
        System.out.println(courses[0]);
        System.out.println(courses.length);
        for (String course : courses) {
            System.out.println(course);
        }
    }
}`,
        output: `Java
3
Java
Python
CSS`,
        exercise: {
          en: "Print the last element of an array without knowing its length.",
          ps: "د array وروستی عنصر چاپ کړئ پرته له دې چې اوږدوالی یې وپېژنئ.",
        },
        answer: {
          en: "Use courses[courses.length - 1], because indexes end one below the length.",
          ps: "courses[courses.length - 1] وکاروئ، ځکه indexونه تر اوږدوالي یو کم ختمېږي.",
        },
      },
      {
        slug: "multidimensional-arrays",
        title: { en: "Multidimensional Arrays", ps: "څو اړخیزې Arrayګانې" },
        body: {
          en: `A multidimensional array is an array of arrays, most often a table of rows and columns. You declare it with two pairs of brackets and reach a cell with two indexes: row first, then column. Nested loops walk every cell in order.

Tables model seating plans, game boards, and weekly schedules. Rows may even have different lengths in Java, which occasionally helps but usually signals a design worth reconsidering.`,
          ps: `څو اړخیزه array د arrayګانو array ده، اکثراً د کرښو او ستنو جدول. تاسو یې په دوو جوړو قوسونو اعلانوئ او خانې ته په دوو indexونو رسېږئ: لومړی کرښه، بیا ستون. دننه لوپونه هرې خانې ته په ترتیب ځي.

جدولونه د ناستې پلانونه، لوبې تختې او اونیز مهالوېشونه جوړوي. کرښې حتی په Java کې بېلابېل اوږدوالي لرلای شي، چې کله ناکله مرسته کوي خو معمولاً هغه ډیزاین نښه کوي چې بیا کتلو وړ دی.`,
        },
        code: `public class Main {
    public static void main(String[] args) {
        int[][] scores = {
            {90, 85, 88},
            {70, 65, 80}
        };
        for (int row = 0; row < scores.length; row++) {
            for (int col = 0; col < scores[row].length; col++) {
                System.out.print(scores[row][col] + " ");
            }
            System.out.println();
        }
    }
}`,
        output: `90 85 88
70 65 80`,
        exercise: {
          en: "How do you read the value in row 1, column 2 of a 2D array named grid?",
          ps: "د grid نومې 2D array په کرښه 1، ستون 2 کې ارزښت څنګه لولئ؟",
        },
        answer: {
          en: "grid[1][2], remembering that both indexes start at zero.",
          ps: "grid[1][2]، په یاد ولرئ چې دواړه indexونه له صفر پیلېږي.",
        },
      },
      {
        slug: "method-overloading",
        title: { en: "Method Overloading", ps: "د مېتود Overloading" },
        body: {
          en: `Overloading lets several methods share one name when their parameter lists differ in number or type. The compiler chooses the matching version from the arguments at each call. Return type alone cannot distinguish overloads, because callers may ignore the returned value.

Overloading gives one natural name to related operations, such as printing different types or adding numbers in different forms. Keep overloads consistent in behaviour so the shared name never surprises.`,
          ps: `Overloading څو مېتودونو ته اجازه ورکوي چې یو نوم شریک کړي کله چې د parameter لېستونه یې په شمېر یا ډول کې بېلابېل وي. Compiler په هر غوښتنه کې له argumentونو څخه سمون لرونکې نسخه ټاکي. یوازې راګرځېدونکی ډول overloadونه نه شي جلا کولای، ځکه غوښتونکي ښايي راګرځېدونکی ارزښت له پامه وغورځوي.

Overloading اړوندو عملونو ته یو طبیعي نوم ورکوي، لکه بېلابېل ډولونه چاپول یا شمېرې په بېلابېلو بڼو جمع کول. Overloads په چلند کې یو شان وساتئ ترڅو شریک نوم هېڅکله حیران نه کړي.`,
        },
        code: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }
    static double add(double a, double b) {
        return a + b;
    }
    static int add(int a, int b, int c) {
        return a + b + c;
    }
    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2.5, 3.5));
        System.out.println(add(1, 2, 3));
    }
}`,
        output: `5
6.0
6`,
        exercise: {
          en: "Can two methods differ only by return type?",
          ps: "دوې مېتودونه یوازې په راګرځېدونکي ډول بېلابېل کېدای شي؟",
        },
        answer: {
          en: "No. Overloads must differ in their parameter lists; return type alone is not enough.",
          ps: "نه. Overloads باید د parameter لېستونو کې بېلابېل وي؛ یوازې راګرځېدونکی ډول بس نه دی.",
        },
      },
      {
        slug: "scope",
        title: { en: "Scope", ps: "Scope (ساحه)" },
        body: {
          en: `Scope decides where a variable exists. Variables declared inside a method or block live only there, while fields declared in the class belong to each object or, when static, to the class itself. Inner blocks can read outer variables but cannot redeclare the same name.

Keeping variables in the smallest possible scope prevents accidental reuse and makes methods easier to understand. Declare variables close to their first use rather than all at the top.`,
          ps: `Scope پرېکړه کوي چې متغیر چېرته وي. هغه متغیرات چې د مېتود یا بلاک دننه اعلان شوي وي یوازې هلته ژوند کوي، خو هغه ساحې چې په کلاس کې اعلان شوې وي هر object پورې اړه لري یا، کله چې static وي، پخپله کلاس پورې. دننه بلاکونه بهرني متغیرات لوستلای شي خو هماغه نوم بیا نه شي اعلانولای.

متغیرات په تر ټولو کوچني ممکن scope کې ساتل تصادفي بیا کارول مخنیوی کوي او مېتودونه د پوهېدو اسانه کوي. متغیرات خپل لومړي کارولو ته نږدې اعلان کړئ، نه ټول په پورته کې.`,
        },
        code: `public class Main {
    static String academy = "ATAL CODE ACADEMY";

    public static void main(String[] args) {
        String course = "Java";
        if (true) {
            String room = "Lab 2";
            System.out.println(academy + " " + course + " " + room);
        }
        // System.out.println(room); // Error: room is out of scope
    }
}`,
        output: `ATAL CODE ACADEMY Java Lab 2`,
        exercise: {
          en: "Why can room not be used after the if block ends?",
          ps: "ولې room د if بلاک ختمېدو وروسته نه شي کارېدای؟",
        },
        answer: {
          en: "It was declared inside the block, so its scope ends at the closing brace.",
          ps: "دا د بلاک دننه اعلان شوی و، نو scope یې په تړلو قوس ختمېږي.",
        },
      },
      {
        slug: "recursion",
        title: { en: "Recursion", ps: "Recursion (ځان غوښتل)" },
        body: {
          en: `Recursion solves a problem by having a method call itself on a smaller input. Every recursive method needs a base case that stops the calls and a step that moves toward it. Factorials, directory walks, and tree searches are natural fits.

Each call uses stack memory, so very deep recursion can overflow where a loop would succeed. When the structure is naturally nested, recursion reads clearer; when it is a simple repetition, a loop is safer.`,
          ps: `Recursion ستونزه په دې حل کوي چې مېتود ځان په کوچني ننوت وغواړي. هر recursive مېتود base case ته اړتیا لري چې غوښتنې ودروي او ګام ته چې ورته نږدې شي. Factorialونه، د ډایرکټرۍ ګرځېدل او د ونې لټونونه طبیعي مناسب دي.

هر غوښتنه stack حافظه کاروي، نو ډېر ژور recursion overflow کولای شي چېرې چې لوپ به بریالی شي. کله چې جوړښت په طبیعي ډول دننه وي، recursion روښانه لوستل کېږي؛ کله چې ساده تکرار وي، لوپ خوندي دی.`,
        },
        code: `public class Main {
    static int factorial(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * factorial(n - 1);
    }
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }
}`,
        output: `120`,
        exercise: {
          en: "What happens if a recursive method has no base case?",
          ps: "څه کېږي که recursive مېتود base case ونه لري؟",
        },
        answer: {
          en: "It calls itself forever until the stack overflows and the program crashes with StackOverflowError.",
          ps: "دا ځان تل غواړي تر هغه چې stack overflow شي او پروګرام په StackOverflowError مات شي.",
        },
      },
      {
        slug: "oop-basics",
        title: { en: "OOP Basics", ps: "د OOP بنسټونه" },
        body: {
          en: `Object-oriented programming organises code around objects that combine data with the methods that act on it. A class is the blueprint, and objects are instances built from it. The four pillars are encapsulation, inheritance, polymorphism, and abstraction, each covered in the lessons ahead.

OOP shines when a program models things with state and behaviour, such as students, accounts, and courses. Small scripts may not need it, but larger systems stay manageable because responsibilities live with the data they manage.`,
          ps: `Object-oriented پروګرامینګ کوډ د هغو objectونو شاوخوا تنظیموي چې معلومات له هغو مېتودونو سره یوځای کوي چې پرې عمل کوي. کلاس نقشه ده، او objectونه هغه بېلګې دي چې ترې جوړېږي. څلور ستنې encapsulation، inheritance، polymorphism او abstraction دي، هر یو په راتلونکو درسونو کې پوښل شوی.

OOP هغه وخت ځلېږي چې پروګرام هغه شیان جوړوي چې حالت او چلند لري، لکه زده کوونکي، حسابونه او کورسونه. کوچني سکریپټونه ښايي ورته اړتیا ونه لري، خو لوی سیسټمونه سمبالېدونکي پاتې کېږي ځکه مسؤلیتونه له هغو معلوماتو سره ژوند کوي چې سمبالوي یې.`,
        },
        code: `class Student {
    String name;
    String course;

    void introduce() {
        System.out.println(name + " studies " + course);
    }
}

public class Main {
    public static void main(String[] args) {
        Student hana = new Student();
        hana.name = "Hana";
        hana.course = "Java";
        hana.introduce();
    }
}`,
        output: `Hana studies Java`,
        exercise: {
          en: "What is the difference between a class and an object?",
          ps: "د کلاس او object ترمنځ څه توپیر دی؟",
        },
        answer: {
          en: "A class is the blueprint; an object is a concrete instance created from that blueprint.",
          ps: "کلاس نقشه ده؛ object هغه مشخصه بېلګه ده چې له هغې نقشې جوړه شوې.",
        },
      },
      {
        slug: "classes-and-objects",
        title: { en: "Classes and Objects", ps: "کلاسونه او Objectونه" },
        body: {
          en: `You create an object with the new keyword, which allocates memory and runs the constructor. Each object holds its own copy of instance fields, so changing one student's name never affects another. Methods act on the object they are called through, accessible inside as this.

Static members belong to the class rather than any object, useful for shared counters and utility methods. Understanding the instance-versus-static line is essential to reading Java code confidently.`,
          ps: `تاسو object په new کلیدي ټکي جوړوئ، چې حافظه ځانګړې کوي او constructor چلوي. هر object د instance ساحو خپله کاپي ساتي، نو د یوه زده کوونکي نوم بدلول هېڅکله بل نه اغېزمنوي. مېتودونه په هغه object عمل کوي چې پرې بلل شوي وي، دننه د this په توګه د لاسرسي وړ.

Static غړي کلاس پورې اړه لري، نه کوم object پورې، د شریکو شمېرونکو او utility مېتودونو لپاره ګټور. د instance او static کرښې پوهېدل د Java کوډ په ډاډ لوستلو لپاره اړین دی.`,
        },
        code: `class Student {
    String name;
    static int count = 0;

    Student(String name) {
        this.name = name;
        count++;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Hana");
        Student b = new Student("Omar");
        System.out.println(a.name);
        System.out.println(b.name);
        System.out.println(Student.count);
    }
}`,
        output: `Hana
Omar
2`,
        exercise: {
          en: "Why is count shared by all Student objects?",
          ps: "ولې count د ټولو Student objectونو لخوا شریکېږي؟",
        },
        answer: {
          en: "Because it is static, so it belongs to the class itself rather than to each object.",
          ps: "ځکه دا static دی، نو پخپله کلاس پورې اړه لري، نه هر object پورې.",
        },
      },
      {
        slug: "constructors",
        title: { en: "Constructors", ps: "Constructors" },
        body: {
          en: `A constructor initialises a new object and shares the class name with no return type. You can overload constructors to offer several ways of creating objects, and one constructor can call another with this to avoid repeating setup. If you write no constructor, Java provides a default one with no arguments.

Good constructors leave objects in a valid state from birth, so no method must guess whether fields were set. Validate arguments early and fail fast on impossible values.`,
          ps: `Constructor نوی object پیل کوي او د کلاس نوم شریکوي پرته له راګرځېدونکي ډول. تاسو constructors overload کولای شئ چې د objectونو جوړولو څو لارې وړاندې کړئ، او یو constructor بل په this سره غوښتلای شي چې تنظیم تکرار مخنیوی وکړي. که تاسو هېڅ constructor ونه لیکئ، Java ډیفالټ یو ورکوي پرته له argumentونو.

ښه constructors objectونه له زېږون څخه په سم حالت کې پرېږدي، نو هېڅ مېتود باید اټکل ونه کړي چې ساحې ټاکل شوې وې که نه. Argumentونه وختي وګورئ او په ناشونو ارزښتونو ژر ناکام شئ.`,
        },
        code: `class Student {
    String name;
    String course;

    Student(String name) {
        this(name, "Java");
    }
    Student(String name, String course) {
        this.name = name;
        this.course = course;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Hana");
        Student b = new Student("Omar", "Python");
        System.out.println(a.name + " " + a.course);
        System.out.println(b.name + " " + b.course);
    }
}`,
        output: `Hana Java
Omar Python`,
        exercise: {
          en: "How does one constructor call another in the same class?",
          ps: "یو constructor په هماغه کلاس کې بل څنګه غواړي؟",
        },
        answer: {
          en: "With this(...) as the first statement, passing the arguments the other constructor needs.",
          ps: "په this(...) سره د لومړۍ جملې په توګه، هغه argumentونه ورکوي چې بل constructor ورته اړتیا لري.",
        },
      },
      {
        slug: "encapsulation",
        title: { en: "Encapsulation", ps: "Encapsulation (پټول)" },
        body: {
          en: `Encapsulation hides an object's internal data behind private fields and exposes controlled access through public methods. Getters read values, setters validate before changing them, so an account balance can never be set negative by outside code. The class protects its own rules.

This separation lets you change internal storage later without breaking callers. It is the first pillar of OOP and the habit that keeps large codebases safe to modify.`,
          ps: `Encapsulation د object دننه معلومات د private ساحو شاته پټوي او کنټرول شوی لاسرسی په public مېتودونو ښيي. Getters ارزښتونه لولي، setters له بدلولو مخکې ګوري، نو د حساب بیلانس هېڅکله بهر کوډ منفي نه شي ټاکلای. کلاس خپل قانونونه ساتي.

دا جلا کول تاسو ته اجازه درکوي چې دننه ساتنه وروسته بدل کړئ پرته له غوښتونکو ماتولو. دا د OOP لومړۍ ستنه ده او هغه عادت دی چې لوی کوډونه د بدلولو خوندي ساتي.`,
        },
        code: `class Account {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }
    public double getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account account = new Account();
        account.deposit(500);
        account.deposit(-100);
        System.out.println(account.getBalance());
    }
}`,
        output: `500.0`,
        exercise: {
          en: "Why make fields private instead of public?",
          ps: "ولې ساحې private کړئ، نه public؟",
        },
        answer: {
          en: "Outside code must then go through methods that can validate changes and protect the object's rules.",
          ps: "بهر کوډ بیا باید په مېتودونو تېر شي چې بدلونونه ګوري او د object قانونونه ساتي.",
        },
      },
      {
        slug: "inheritance",
        title: { en: "Inheritance", ps: "میراث (Inheritance)" },
        body: {
          en: `Inheritance lets a class extend another, reusing its fields and methods while adding or overriding behaviour. The extends keyword declares the relationship, and super calls the parent constructor or methods. Every class ultimately extends Object, inheriting methods like toString and equals.

Use inheritance for genuine is-a relationships, such as a Teacher being a Person. For has-a relationships, composition is usually cleaner and more flexible than deep hierarchies.`,
          ps: `میراث کلاس ته اجازه ورکوي چې بل وغځوي، ساحې او مېتودونه یې بیا وکاروي او چلند ور اضافه یا بدل کړي. د extends کلیدي ټکی اړیکه اعلانوي، او super د پلار constructor یا مېتودونه غواړي. هر کلاس په پای کې Object غځوي، مېتودونه لکه toString او equals میراث اخلي.

میراث د اصلي is-a اړیکو لپاره وکاروئ، لکه ښوونکی چې شخص دی. د has-a اړیکو لپاره، ترکیب معمولاً تر ژورو سلسلو پاک او انعطاف منونکی دی.`,
        },
        code: `class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
    String greet() {
        return "Hello, I am " + name;
    }
}

class Teacher extends Person {
    String subject;

    Teacher(String name, String subject) {
        super(name);
        this.subject = subject;
    }
    @Override
    String greet() {
        return super.greet() + ", I teach " + subject;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Teacher("Laila", "Java").greet());
    }
}`,
        output: `Hello, I am Laila, I teach Java`,
        exercise: {
          en: "What does super(name) do in the Teacher constructor?",
          ps: "super(name) د Teacher په constructor کې څه کوي؟",
        },
        answer: {
          en: "It calls the Person constructor so the inherited name field is initialised.",
          ps: "دا د Person constructor غواړي ترڅو میراث شوې name ساحه پیل شي.",
        },
      },
      {
        slug: "polymorphism",
        title: { en: "Polymorphism", ps: "Polymorphism (څو بڼې)" },
        body: {
          en: `Polymorphism means one interface, many implementations. A variable of a parent type can hold objects of child types, and the method that runs is chosen by the actual object, not the variable type. This lets a loop treat students, teachers, and staff uniformly through a shared Person type.

Overriding supplies the different behaviours, while overloading, choosing among same-named methods by arguments, is decided at compile time. Polymorphism is what makes frameworks and plugin designs possible.`,
          ps: `Polymorphism یعنې یو انټرفېس، ډېر پلي کول. د پلار ډول متغیر د ماشوم ډولونو objectونه ساتلای شي، او هغه مېتود چې چلېږي په اصلي object ټاکل کېږي، نه د متغیر ډول. دا لوپ ته اجازه ورکوي چې زده کوونکي، ښوونکي او کارکوونکي په شریک Person ډول یو شان سمبال کړي.

Overriding بېلابېل چلندونه ورکوي، خو overloading، په argumentونو د یو نوم مېتودونو ترمنځ ټاکل، د compile پر مهال پرېکړه کېږي. Polymorphism هغه څه دی چې frameworkونه او plugin ډیزاینونه ممکن کوي.`,
        },
        code: `class Person {
    String role() {
        return "Person";
    }
}
class Student extends Person {
    @Override
    String role() {
        return "Student";
    }
}
class Teacher extends Person {
    @Override
    String role() {
        return "Teacher";
    }
}

public class Main {
    public static void main(String[] args) {
        Person[] people = {new Student(), new Teacher(), new Person()};
        for (Person person : people) {
            System.out.println(person.role());
        }
    }
}`,
        output: `Student
Teacher
Person`,
        exercise: {
          en: "Why does person.role() print different results inside one loop?",
          ps: "ولې person.role() په یوه لوپ کې بېلابېلې پایلې چاپوي؟",
        },
        answer: {
          en: "The method chosen depends on the actual object type at runtime, which is polymorphism.",
          ps: "ټاکل شوی مېتود په چلېدو کې په اصلي object ډول پورې اړه لري، چې polymorphism دی.",
        },
      },
      {
        slug: "abstraction",
        title: { en: "Abstraction", ps: "Abstraction (لنډیز)" },
        body: {
          en: `Abstraction hides complexity behind a simple interface, showing what something does without exposing how. Abstract classes declare abstract methods that subclasses must implement, while providing shared concrete methods. You cannot instantiate an abstract class directly.

Abstraction lets callers depend on a stable contract while implementations evolve underneath. Combined with polymorphism, it is how large systems swap databases, payment providers, or file formats without rewriting business logic.`,
          ps: `Abstraction پېچلتیا د ساده انټرفېس شاته پټوي، ښيي چې یو څه څه کوي پرته له دې چې څنګه یې ښکاره کړي. Abstract کلاسونه abstract مېتودونه اعلانوي چې فرعي کلاسونه یې باید پلي کړي، او شریک مشخص مېتودونه ورکوي. تاسو مستقیماً abstract کلاس نه شئ جوړولای.

Abstraction غوښتونکو ته اجازه ورکوي چې په ټینګ تړون تکیه وکړي او پلي کول لاندې وده وکړي. له polymorphism سره یوځای، همداسې لوی سیسټمونه ډیټابېسونه، د تادیې ورکوونکي یا فایل بڼې بدلوي پرته له سوداګریز منطق بیا لیکلو.`,
        },
        code: `abstract class Shape {
    abstract double area();

    void describe() {
        System.out.println("Area is " + area());
    }
}
class Square extends Shape {
    double side;

    Square(double side) {
        this.side = side;
    }
    @Override
    double area() {
        return side * side;
    }
}

public class Main {
    public static void main(String[] args) {
        new Square(5).describe();
    }
}`,
        output: `Area is 25.0`,
        exercise: {
          en: "Can you create an object directly from an abstract class?",
          ps: "تاسو مستقیماً له abstract کلاس څخه object جوړولای شئ؟",
        },
        answer: {
          en: "No. A subclass must implement the abstract methods, and you instantiate the subclass.",
          ps: "نه. فرعي کلاس باید abstract مېتودونه پلي کړي، او تاسو فرعي کلاس جوړوئ.",
        },
      },
      {
        slug: "interfaces",
        title: { en: "Interfaces", ps: "Interfaces" },
        body: {
          en: `An interface is a pure contract: a set of method signatures a class promises to implement with the implements keyword. A class can implement many interfaces, gathering abilities such as Comparable or Printable, which sidesteps Java's single inheritance limit.

Interfaces also carry constants and, since Java 8, default methods with shared behaviour. Programming to interfaces keeps code flexible, because any class honouring the contract can be substituted.`,
          ps: `Interface خالص تړون دی: د مېتود لاسلیکونو ټولګه چې کلاس ژمنه کوي په implements کلیدي ټکي یې پلي کړي. یو کلاس ډېر interfaces پلي کولای شي، وړتیاوې لکه Comparable یا Printable راټولوي، چې د Java د یو میراث حد څخه تېرېږي.

Interfaces ثابتونه هم لري او، له Java 8 راهیسې، default مېتودونه په شریک چلند سره. Interfaces ته پروګرام کول کوډ انعطاف منونکی ساتي، ځکه هر کلاس چې تړون ته درناوی کوي بدلېدای شي.`,
        },
        code: `interface Printable {
    String print();
}

class Certificate implements Printable {
    String student;

    Certificate(String student) {
        this.student = student;
    }
    @Override
    public String print() {
        return "Certificate for " + student;
    }
}

public class Main {
    public static void main(String[] args) {
        Printable doc = new Certificate("Omar");
        System.out.println(doc.print());
    }
}`,
        output: `Certificate for Omar`,
        exercise: {
          en: "How many interfaces can one Java class implement?",
          ps: "یو Java کلاس څومره interfaces پلي کولای شي؟",
        },
        answer: {
          en: "Many. Unlike class inheritance, which allows one parent, a class can implement several interfaces.",
          ps: "ډېر. د کلاس میراث برعکس، چې یو پلار اجازه ورکوي، کلاس څو interfaces پلي کولای شي.",
        },
      },
      {
        slug: "enums",
        title: { en: "Enums", ps: "Enums" },
        body: {
          en: `An enum defines a fixed set of named constants, such as days of the week or course levels. Enums are full classes: they can hold fields, constructors, and methods, so each constant can carry data like a display label. Values compare safely with == and work beautifully in switch statements.

Enums replace fragile int or string constants, making invalid values unrepresentable. The values method lists all constants, and valueOf converts a name back to the constant.`,
          ps: `Enum د نومول شویو ثابتونو ټاکلې ټولګه تعریفوي، لکه د اونۍ ورځې یا د کورس کچې. Enums بشپړ کلاسونه دي: ساحې، constructors او مېتودونه ساتلای شي، نو هر ثابت معلومات لرلای شي لکه ښودلو نښه. ارزښتونه په == خوندي پرتله کېږي او په switch جملو کې ښکلي کار کوي.

Enums کمزوري int یا string ثابتونه بدلوي، ناسم ارزښتونه نه ښودل کېدونکي کوي. د values مېتود ټول ثابتونه لېست کوي، او valueOf نوم بېرته ثابت ته بدلوي.`,
        },
        code: `enum Level {
    BEGINNER("Beginner"),
    INTERMEDIATE("Intermediate"),
    ADVANCED("Advanced");

    String label;

    Level(String label) {
        this.label = label;
    }
}

public class Main {
    public static void main(String[] args) {
        Level level = Level.BEGINNER;
        System.out.println(level);
        System.out.println(level.label);
        System.out.println(Level.values().length);
    }
}`,
        output: `BEGINNER
Beginner
3`,
        exercise: {
          en: "Why prefer an enum over string constants for course levels?",
          ps: "ولې د کورس کچو لپاره enum تر string ثابتونو غوره کړئ؟",
        },
        answer: {
          en: "Only the declared constants can exist, so typos and invalid levels become compile-time errors.",
          ps: "یوازې اعلان شوي ثابتونه شته کېدای شي، نو ټایپي تېروتنې او ناسمې کچې د compile تېروتنې کېږي.",
        },
      },
      {
        slug: "exceptions",
        title: { en: "Exceptions", ps: "استثناوې (Exceptions)" },
        body: {
          en: `Exceptions handle errors such as invalid input, missing files, or division by zero. Code that might fail goes in try, responses go in catch blocks for specific exception types, and finally runs cleanup either way. Checked exceptions must be handled or declared, forcing callers to plan for failure.

Throw your own exceptions when arguments break your rules. Catch specific types, include helpful messages, and never swallow an exception silently, because hidden failures are the hardest to debug.`,
          ps: `استثناوې تېروتنې سمبالوي لکه ناسم ننوت، ورک فایلونه، یا په صفر تقسیم. هغه کوډ چې ښايي ناکام شي په try کې ځي، ځوابونه د ځانګړو استثنا ډولونو لپاره په catch بلاکونو کې ځي، او finally په هر صورت پاکول چلوي. Checked استثناوې باید سمبال یا اعلان شي، غوښتونکي اړ کوي چې ناکامۍ لپاره پلان جوړ کړي.

خپلې استثناوې throw کړئ کله چې argumentونه ستاسو قانونونه ماتوي. ځانګړي ډولونه ونیسئ، ګټور پیغامونه ور اضافه کړئ، او هېڅکله استثنا په خاموشۍ مه تېروئ، ځکه پټې ناکامۍ تر ټولو سختې ډیبګ کېږي.`,
        },
        code: `public class Main {
    static int divide(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException("Cannot divide by zero");
        }
        return a / b;
    }
    public static void main(String[] args) {
        try {
            System.out.println(divide(10, 0));
        } catch (IllegalArgumentException e) {
            System.out.println("Problem: " + e.getMessage());
        } finally {
            System.out.println("Done");
        }
    }
}`,
        output: `Problem: Cannot divide by zero
Done`,
        exercise: {
          en: "Why catch specific exception types instead of Exception?",
          ps: "ولې ځانګړي استثنا ډولونه ونیسئ، نه Exception؟",
        },
        answer: {
          en: "Specific catches respond correctly to known failures without hiding unrelated bugs.",
          ps: "ځانګړې نیونې پېژندل شویو ناکامیو ته سم ځواب ورکوي پرته له نامربوطو تېروتنو پټولو.",
        },
      },
      {
        slug: "collections-arraylist",
        title: { en: "Collections and ArrayList", ps: "ټولګې او ArrayList" },
        body: {
          en: `Collections store groups of objects with ready-made operations. ArrayList is a resizable list: add appends, get reads by index, remove deletes, and size counts elements. Generics in angle brackets declare the element type, so the compiler rejects wrong types.

Program to the List interface rather than the ArrayList class, and you can swap implementations later. Sorting, searching, and shuffling come from the Collections utility class.`,
          ps: `ټولګې د objectونو ډلې په چمتو عملونو ساتي. ArrayList د اندازې بدلېدونکی لېست دی: add ور اضافه کوي، get په index لولي، remove حذف کوي، او size عناصر شمېري. په زاویه قوسونو کې generics د عنصر ډول اعلانوي، نو compiler ناسم ډولونه ردوي.

List interface ته پروګرام وکړئ، نه ArrayList کلاس ته، او تاسو وروسته پلي کول بدلاولای شئ. تنظیمول، لټول او ګډول د Collections utility کلاس څخه راځي.`,
        },
        code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> courses = new ArrayList<>();
        courses.add("Python");
        courses.add("Java");
        courses.add("CSS");
        Collections.sort(courses);
        System.out.println(courses);
        System.out.println(courses.size());
    }
}`,
        output: `[CSS, Java, Python]
3`,
        exercise: {
          en: "Why declare List<String> instead of ArrayList<String>?",
          ps: "ولې List<String> اعلان کړئ، نه ArrayList<String>؟",
        },
        answer: {
          en: "Depending on the interface lets you change the implementation later without touching calling code.",
          ps: "په interface تکیه کول تاسو ته اجازه درکوي چې وروسته پلي کول بدل کړئ پرته له غوښتونکي کوډ لمس کولو.",
        },
      },
      {
        slug: "hashmap",
        title: { en: "HashMap", ps: "HashMap" },
        body: {
          en: `A HashMap stores key and value pairs with fast lookup by key. Put adds or updates a pair, get retrieves by key, and containsKey tests presence. Keys must be unique; putting the same key again replaces its value.

Maps model dictionaries, caches, and counting problems: tally word frequencies by updating counts per key. Iteration order is not guaranteed, so use LinkedHashMap when insertion order matters.`,
          ps: `HashMap د کیلي او ارزښت جوړې ساتي په کیلي چټک کتلو سره. Put جوړه ور اضافه یا تازه کوي، get په کیلي راوړي، او containsKey شتون ازمايي. کیلي باید ځانګړې وي؛ هماغه کیلي بیا اچول یې ارزښت بدلوي.

Maps قاموسونه، caches او شمېرلو ستونزې جوړوي: د ټکو فریکوینسي په هره کیلي شمېر تازه کولو سره وشمېرئ. د لوپ ترتیب تضمین نه دی، نو LinkedHashMap وکاروئ کله چې د اچولو ترتیب مهم وي.`,
        },
        code: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Hana", 92);
        scores.put("Omar", 78);
        scores.put("Hana", 95);
        System.out.println(scores.get("Hana"));
        System.out.println(scores.containsKey("Sara"));
        System.out.println(scores.size());
    }
}`,
        output: `95
false
2`,
        exercise: {
          en: "What happens when you put the same key into a HashMap twice?",
          ps: "څه کېږي کله چې هماغه کیلي دوه ځله HashMap ته واچوئ؟",
        },
        answer: {
          en: "The second value replaces the first; the map keeps one entry for that key.",
          ps: "دویم ارزښت لومړی بدلوي؛ map د هغې کیلي لپاره یو ننوتنه ساتي.",
        },
      },
      {
        slug: "file-handling",
        title: { en: "File Handling", ps: "د فایلونو سمبالول" },
        body: {
          en: `Java reads and writes files through the java.nio.file package. Files.writeString and Files.readString handle whole text files in one call, and Files.readAllLines returns lines as a list. Paths are created with Path.of, which works across operating systems.

File operations throw IOException, a checked exception you must handle. Specify UTF-8 encoding so Pashto text round-trips correctly, and prefer these modern helpers over older stream classes for everyday tasks.`,
          ps: `Java فایلونه د java.nio.file کڅوړې له لارې لولي او لیکي. Files.writeString او Files.readString بشپړ متن فایلونه په یوه غوښتنه سمبالوي، او Files.readAllLines کرښې د لېست په توګه راګرځوي. لارې په Path.of جوړېږي، چې په ټولو عملیاتي سیسټمونو کې کار کوي.

د فایل عملونه IOException پورته کوي، checked استثنا چې تاسو یې باید سمبال کړئ. UTF-8 کوډ کول مشخص کړئ ترڅو پښتو متن سم تګ راتګ وکړي، او دا عصري مرستندویان تر زړو stream کلاسونو د ورځنیو دندو لپاره غوره کړئ.`,
        },
        code: `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        Path path = Path.of("notes.txt");
        try {
            Files.writeString(path, "Java lesson 1\\nPython lesson 1\\n",
                    StandardCharsets.UTF_8);
            String content = Files.readString(path, StandardCharsets.UTF_8);
            System.out.print(content);
        } catch (IOException e) {
            System.out.println("File problem: " + e.getMessage());
        }
    }
}`,
        output: `Java lesson 1
Python lesson 1`,
        exercise: {
          en: "Why must file code handle IOException?",
          ps: "ولې د فایل کوډ باید IOException سمبال کړي؟",
        },
        answer: {
          en: "It is a checked exception: files may be missing or unreadable, and Java forces you to plan for that.",
          ps: "دا checked استثنا ده: فایلونه ښايي ورک یا نه لوستل کېدونکي وي، او Java تاسو اړ کوي چې پلان ورته جوړ کړئ.",
        },
      },
      {
        slug: "threads-basics",
        title: { en: "Threads Basics", ps: "د Threads بنسټونه" },
        body: {
          en: `A thread is an independent path of execution, letting a program do several things at once, such as downloading while the interface stays responsive. You create threads from Runnable tasks, often written as lambdas, and start them with the start method.

Threads share memory, which is powerful and dangerous: unsynchronised access to shared data causes race conditions. Start with independent tasks, learn synchronisation before sharing state, and prefer executor services over raw threads in real projects.`,
          ps: `Thread د اجرا خپلواکه لاره ده، پروګرام ته اجازه ورکوي چې څو شیان یوځای وکړي، لکه ډاونلوډ کول او انټرفېس ځواب ویونکی پاتې کېدل. تاسو threads له Runnable دندو جوړوئ، اکثراً د lambdas په توګه لیکل کېږي، او په start مېتود یې پیلوئ.

Threads حافظه شریکوي، چې قوي او خطرناک دی: شریکو معلوماتو ته بې همغږۍ لاسرسی race conditions رامنځته کوي. له خپلواکو دندو پیل وکړئ، له حالت شریکولو مخکې همغږي زده کړئ، او په اصلي پروژو کې executor خدمتونه تر خامو threads غوره کړئ.`,
        },
        code: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker thread running");
        });
        worker.start();
        System.out.println("Main thread running");
        worker.join();
        System.out.println("Both finished");
    }
}`,
        output: `Main thread running and Worker thread running, in either order, then: Both finished`,
        exercise: {
          en: "Why call start instead of run on a thread?",
          ps: "ولې په thread کې start وغواړئ، نه run؟",
        },
        answer: {
          en: "Start creates a new thread that executes run; calling run directly just runs the code on the current thread.",
          ps: "Start نوی thread جوړوي چې run اجرا کوي؛ run مستقیماً غوښتل یوازې کوډ په اوسني thread چلوي.",
        },
      },
      {
        slug: "project-student-manager",
        title: { en: "Project: Student Manager", ps: "پروژه: د زده کوونکو سمبالونکی" },
        body: {
          en: `In this project you build a console student manager combining the Java lessons. A Student class encapsulates name, course, and scores; an ArrayList stores students; a HashMap groups them by course; and results save to a file. Exceptions guard invalid scores, and an enum represents course levels.

Grow it step by step: add students, print averages, sort by score, then persist to disk. Each feature exercises one lesson, which is exactly how real Java applications are assembled.`,
          ps: `په دې پروژه کې تاسو کنسول د زده کوونکو سمبالونکی جوړوئ چې د Java درسونه یوځای کوي. Student کلاس نوم، کورس او نمرې پټوي؛ ArrayList زده کوونکي ساتي؛ HashMap یې په کورس ډله کوي؛ او پایلې په فایل کې ساتل کېږي. استثناوې ناسمې نمرې ساتي، او enum د کورس کچې ښيي.

ګام په ګام یې وده ورکړئ: زده کوونکي ور اضافه کړئ، اوسطونه چاپ کړئ، په نمرو تنظیم کړئ، بیا په ډیسک وساتئ. هره ځانګړتیا یو درس تمرینوي، چې سم هماغسې اصلي Java اپلیکیشنونه جوړېږي.`,
        },
        code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class Student {
    private String name;
    private List<Integer> scores = new ArrayList<>();

    Student(String name) {
        this.name = name;
    }
    void addScore(int score) {
        if (score < 0 || score > 100) {
            throw new IllegalArgumentException("Score must be 0-100");
        }
        scores.add(score);
    }
    double average() {
        return scores.stream().mapToInt(Integer::intValue).average().orElse(0);
    }
    String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();
        Student hana = new Student("Hana");
        hana.addScore(90);
        hana.addScore(95);
        Student omar = new Student("Omar");
        omar.addScore(70);
        omar.addScore(80);
        students.add(hana);
        students.add(omar);
        students.sort(Comparator.comparingDouble(Student::average).reversed());
        for (Student student : students) {
            System.out.println(student.getName() + " " + student.average());
        }
    }
}`,
        output: `Hana 92.5
Omar 75.0`,
        exercise: {
          en: "Extend the project to save student names and averages to a text file.",
          ps: "پروژه وغځوئ چې د زده کوونکو نومونه او اوسطونه په متن فایل کې وساتي.",
        },
        answer: {
          en: "Build one line per student in a StringBuilder, then Files.writeString(Path.of(\"students.txt\"), text) inside try/catch for IOException.",
          ps: "د هر زده کوونکي لپاره یوه کرښه په StringBuilder کې جوړه کړئ، بیا Files.writeString(Path.of(\"students.txt\"), text) د IOException لپاره په try/catch کې.",
        },
      },
    ],
  },
];
