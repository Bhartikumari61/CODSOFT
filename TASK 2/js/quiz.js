// Easy level questions
let easyQuiz = [
    {
        question: "What does HTML stand for?",
        option: [
            "Hyper Tag Markup Language",
            "Hyper Text Markup Language",
            "Hyperlinks Text Mark Language",
            "Hyperlinking Text Marking Language",
        ],
        answer: 2,
    },
    {
        question: "What does CSS stand for?",
        option: [
            "Computing Style Sheet",
            "Creative Style System",
            "Cascading Style Sheet",
            "Creative Styling Sheet",
        ],
        answer: 3,
    },
    {
        question: "Choose the correct HTML tag for the largest heading",
        option: ["<heading>", "<h6>", "<head>", "<h1>"],
        answer: 4,
    },
    {
        question: "Select the correct HTML tag to make a text italic?",
        option: ["Italic", "II", "IT", "I"],
        answer: 4,
    },
    {
        question: "Select the correct HTML tag to make a text bold.",
        option: ["bo", "bb", "b", "bold"],
        answer: 3,
    },
    {
        question: "HTML files are saved by default with the extension?",
        option: [".html", ".ht", ".hml", ".htnl"],
        answer: 1,
    },
    {
        question: "How do you insert a line break in HTML?",
        option: ["<break>", "<br>", "<lb>", "<line>"],
        answer: 2,
    },
    {
        question: "Which tag is used for inserting an image?",
        option: ["<img>", "<image>", "<pic>", "<src>"],
        answer: 1,
    },
    {
        question: "HTML is used to:",
        option: [
            "Style web pages",
            "Structure web content",
            "Program logic",
            "Store data",
        ],
        answer: 2,
    },
    {
        question: "Which of these is a valid HTML comment?",
        option: ["<!-- comment -->", "// comment", "# comment", "/* comment */"],
        answer: 1,
    },
];

// Medium level questions
let mediumQuiz = [
    {
        question: "Where should a CSS file be referenced in a HTML file?",
        option: [
            "Before any HTML code",
            "After all HTML code",
            "Inside the head section",
            "Inside the body section",
        ],
        answer: 3,
    },
    {
        question: "Which is the correct CSS syntax?",
        option: [
            "Body {color: black}",
            "{body;color:black}",
            "{body:color=black(body}",
            "body:color=black",
        ],
        answer: 1,
    },
    {
        question:
            "What is the correct format for aligning written content to the center of the page in CSS?",
        option: [
            "Text-align:center;",
            "Font-align:center;",
            "Text:align-center;",
            "Font:align-center;",
        ],
        answer: 1,
    },
    {
        question:
            "What is the correct format for changing the background colour of a div in CSS?",
        option: [
            "Bg-color:red;",
            "bg:red;",
            "Background-colour:red;",
            "Background-color:red;",
        ],
        answer: 4,
    },
    {
        question: "Which property is used to change text color in CSS?",
        option: ["font-color", "text-color", "color", "style-color"],
        answer: 3,
    },
    {
        question: "Which tag is used to define a CSS style?",
        option: ["<css>", "<style>", "<script>", "<link>"],
        answer: 2,
    },
    {
        question: "Which symbol is used for ID selector in CSS?",
        option: [".", "#", "@", "*"],
        answer: 2,
    },
    {
        question: "Which of these positions is default in CSS?",
        option: ["static", "relative", "fixed", "absolute"],
        answer: 1,
    },
    {
        question: "CSS stands for?",
        option: [
            "Custom Style Sheet",
            "Cascading Sheet Style",
            "Cascading Style Sheet",
            "Colorful Style Sheet",
        ],
        answer: 3,
    },
    {
        question: "What does the z-index property in CSS control?",
        option: [
            "Element transparency",
            "Stacking order",
            "Font size",
            "Flex direction",
        ],
        answer: 2,
    },
];

// Hard level questions
let hardQuiz = [
    {
        question: "In CSS, what is the correct option to select all the tags on a page?",
        option: ["<p> { }", ".p { }", "#p { }", "* { }"],
        answer: 4,
    },
    {
        question: "What does the 'position: absolute' do?",
        option: [
            "Positions relative to its normal position",
            "Positions relative to parent",
            "Removes from document flow, positioned relative to nearest positioned ancestor",
            "Keeps element fixed",
        ],
        answer: 3,
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        option: ["font", "styles", "class", "style"],
        answer: 4,
    },
    {
        question: "Which CSS property is used to make text italic?",
        option: ["font-weight", "font-style", "text-align", "text-style"],
        answer: 2,
    },
    {
        question: "How do you make a list that lists its items with squares?",
        option: ["list-type: square;", "list-style-type: square;", "type: square;", "list: square;"],
        answer: 2,
    },
    {
        question: "Which of the following is not a CSS unit?",
        option: ["em", "rem", "px", "ptl"],
        answer: 4,
    },
    {
        question: "What is the default value of position property?",
        option: ["relative", "static", "absolute", "fixed"],
        answer: 2,
    },
    {
        question: "How do you select an element with class 'button' in CSS?",
        option: [".button", "#button", "*button", "$button"],
        answer: 1,
    },
    {
        question: "What is the default display property of a div?",
        option: ["inline", "inline-block", "block", "none"],
        answer: 3,
    },
    {
        question: "Which CSS property is used to make corners rounded?",
        option: ["border", "border-radius", "corner", "curve"],
        answer: 2,
    },
];

// Select quiz based on level from localStorage
let selectedLevel = localStorage.getItem("quizLevel") || "easy";
let quiz =
  selectedLevel === "easy"
    ? easyQuiz
    : selectedLevel === "medium"
    ? mediumQuiz
    : hardQuiz;

// Shuffle questions randomly
quiz = quiz.sort(() => 0.5 - Math.random());
