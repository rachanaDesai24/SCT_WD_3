const quizData = [
    {
        type: "mcq",
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: "Paris"
    },
    {
        type: "mcq",
        question: "Which language is used for web apps?",
        options: ["Python", "JavaScript", "C++", "Java"],
        correct: "JavaScript"
    },
    {
        type: "fill",
        question: "Fill in the blank: The largest planet in our solar system is ____.",
        correct: "Jupiter"
    },
    {
        type: "fill",
        question: "Fill in the blank: Water freezes at ___ degrees Celsius.",
        correct: "0"
    }
];

let currentQuiz = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

// Elements
const introScreen = document.getElementById("intro");
const introTextEl = document.getElementById("introText");
const startBtn = document.getElementById("startBtn");
const quiz = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const fillBlankEl = document.getElementById("fillBlank");
const timerEl = document.getElementById("timer");
const submitBtn = document.getElementById("submit");

// Typing Effect for Intro
const introMessage = "Welcome to the Fun Quiz Challenge! 🚀";
let charIndex = 0;
function typeIntroText() {
    if (charIndex < introMessage.length) {
        introTextEl.innerHTML += introMessage.charAt(charIndex);
        charIndex++;
        setTimeout(typeIntroText, 50);
    }
}
typeIntroText();

// Start Quiz
startBtn.addEventListener("click", () => {
    introScreen.style.display = "none";
    quiz.style.display = "block";
    loadQuiz();
});

function loadQuiz() {
    clearInterval(timerInterval);
    timeLeft = 15;
    startTimer();

    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;

    optionsEl.innerHTML = "";
    fillBlankEl.style.display = "none";

    if (currentQuizData.type === "mcq") {
        currentQuizData.options.forEach(option => {
            const li = document.createElement("li");
            li.innerText = option;
            li.addEventListener("click", () => {
                document.querySelectorAll("#options li").forEach(li => li.classList.remove("selected"));
                li.classList.add("selected");
            });
            optionsEl.appendChild(li);
        });
    } else if (currentQuizData.type === "fill") {
        fillBlankEl.value = "";
        fillBlankEl.style.display = "inline-block";
    }
}

function startTimer() {
    timerEl.innerText = `⏳ ${timeLeft}`;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.innerText = `⏳ ${timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            checkAnswer();
        }
    }, 1000);
}

function checkAnswer() {
    const currentQuizData = quizData[currentQuiz];
    let answer = "";

    if (currentQuizData.type === "mcq") {
        const selectedOption = document.querySelector("#options li.selected");
        if (selectedOption) answer = selectedOption.innerText;
    } else {
        answer = fillBlankEl.value.trim();
    }

    // Show correct/wrong highlighting
    if (currentQuizData.type === "mcq") {
        document.querySelectorAll("#options li").forEach(li => {
            if (li.innerText === currentQuizData.correct) {
                li.style.background = "green";
            } else if (li.classList.contains("selected") && li.innerText !== currentQuizData.correct) {
                li.style.background = "red";
            }
        });
    } else {
        if (answer.toLowerCase() === currentQuizData.correct.toLowerCase()) {
            fillBlankEl.style.background = "lightgreen";
        } else {
            fillBlankEl.style.background = "salmon";
            // Show correct answer as hint
            const correctHint = document.createElement("p");
            correctHint.innerHTML = `✅ Correct Answer: <b>${currentQuizData.correct}</b>`;
            correctHint.style.marginTop = "10px";
            correctHint.style.color = "#ffcb05";
            optionsEl.appendChild(correctHint);
        }
    }

    // Update score
    if (answer.toLowerCase() === currentQuizData.correct.toLowerCase()) {
        score++;
    }

    // Wait 2 seconds before moving to next question
    setTimeout(() => {
        currentQuiz++;
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            showResults();
        }
    }, 2000);
}

function showResults() {
    quiz.innerHTML = `
        <h2>🏆 You scored ${score}/${quizData.length}</h2>
        <p>Refresh to play again!</p>
    `;
}

submitBtn.addEventListener("click", checkAnswer);
function showResults() {
    quiz.innerHTML = `
        <h2>🏆 You scored ${score}/${quizData.length}</h2>
        <button id="restartBtn">🔄 Restart Quiz</button>
    `;

    document.getElementById("restartBtn").addEventListener("click", () => {
        // Reset variables
        currentQuiz = 0;
        score = 0;

        // Hide quiz and show intro
        quiz.style.display = "none";
        introScreen.style.display = "block";

        // Reset intro text for typing effect
        introTextEl.innerHTML = "";
        charIndex = 0;
        typeIntroText();
    });
}
