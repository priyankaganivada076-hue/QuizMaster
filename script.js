
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used for styling web pages?",
        options: ["Java", "CSS", "Python", "C"],
        answer: 1
    },

    {
        question: "Which language makes web pages interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },

    {
        question: "Which tag creates a hyperlink?",
        options: ["<p>", "<a>", "<h1>", "<img>"],
        answer: 1
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "#", "//", "**"],
        answer: 2
    },

    {
        question: "Which CSS property changes background color?",
        options: [
            "font-color",
            "background-color",
            "text-style",
            "border-color"
        ],
        answer: 1
    },

    {
        question: "Which tag displays an image in HTML?",
        options: ["<image>", "<pic>", "<img>", "<src>"],
        answer: 2
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: 0
    },

    {
        question: "Which tag creates the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<title>"],
        answer: 2
    },

    {
        question: "Which method displays a message in the console?",
        options: [
            "print()",
            "console.log()",
            "display()",
            "show()"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let userAnswers = [];
let timeLeft = 900;
let timerInterval;

function startQuiz() {

    document.getElementById("start-screen").classList.add("hidden");

    document.getElementById("quiz-screen").classList.remove("hidden");

    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    timeLeft = 900;

    showQuestion();
    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(function() {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            finishQuiz();
        }

    }, 1000);
}

function showQuestion() {

    let q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    document.getElementById("question").textContent = q.question;

    let optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach(function(option, index) {

        let button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.onclick = function() {
            selectAnswer(index);
        };

        optionsDiv.appendChild(button);

    });

    document.getElementById("prev-btn").disabled =
        currentQuestion === 0;

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1
        ? "Submit Quiz"
        : "Next";
}

function selectAnswer(index) {

    userAnswers[currentQuestion] = index;

    showQuestion();
}

function nextQuestion() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        finishQuiz();

    }
}

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }
}

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function finishQuiz() {

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach(function(q, index) {

        if (userAnswers[index] === q.answer) {
            score++;
        }

    });

    document.getElementById("quiz-screen").classList.add("hidden");

    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("score").textContent =
        score + " / " + questions.length;

    document.getElementById("result-message").textContent =
        "Your percentage is " +
        (score / questions.length * 100) + "%";
}

function restartQuiz() {

    document.getElementById("result-screen").classList.add("hidden");

    document.getElementById("start-screen").classList.remove("hidden");
}
