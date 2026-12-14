
const questions = {
    number: [
        {
            question: "What is the remainder when 27 is divided by 5?",
            options: ["1", "2", "3", "4"],
            answer: "2"
        },
        {
            question: "Which of these is an even number?",
            options: ["13", "17", "24", "31"],
            answer: "24"
        },
        {
            question: "What is the LCM of 4 and 6?",
            options: ["8", "10", "12", "24"],
            answer: "12"
        },
        {
            question: "What is the unit digit of 7²?",
            options: ["7", "9", "3", "1"],
            answer: "9"
        },
        {
            question: "Which is a prime number?",
            options: ["9", "15", "17", "21"],
            answer: "17"
        }
    ],

    reasoning: [
        {
            question: "Find the next number: 2, 4, 6, 8, ?",
            options: ["9", "10", "12", "14"],
            answer: "10"
        },
        {
            question: "Find the odd one out.",
            options: ["Apple", "Mango", "Carrot", "Banana"],
            answer: "Carrot"
        },
        {
            question: "If A = 1, B = 2, what is C?",
            options: ["2", "3", "4", "5"],
            answer: "3"
        },
        {
            question: "Find the next number: 5, 10, 15, 20, ?",
            options: ["22", "25", "30", "35"],
            answer: "25"
        },
        {
            question: "Which direction is opposite to North?",
            options: ["East", "West", "South", "North-East"],
            answer: "South"
        }
    ],

    quantitative: [
        {
            question: "What is 20% of 100?",
            options: ["10", "20", "30", "40"],
            answer: "20"
        },
        {
            question: "What is 15 + 25?",
            options: ["35", "40", "45", "50"],
            answer: "40"
        },
        {
            question: "A product costs ₹200. Its price increases by ₹50. What is the new price?",
            options: ["₹150", "₹200", "₹250", "₹300"],
            answer: "₹250"
        },
        {
            question: "What is the average of 10 and 20?",
            options: ["10", "15", "20", "30"],
            answer: "15"
        },
        {
            question: "What is 12 × 5?",
            options: ["50", "55", "60", "65"],
            answer: "60"
        }
    ]
};

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function startQuiz() {
    const category = document.getElementById("category").value;

    currentQuestions = questions[category];
    currentIndex = 0;
    score = 0;

    document.getElementById("home").classList.add("hidden");
    document.getElementById("result").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    answered = false;

    const q = currentQuestions[currentIndex];

    document.getElementById("question-count").textContent =
        `Question ${currentIndex + 1} / ${currentQuestions.length}`;

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress-bar").style.width =
        `${(currentIndex / currentQuestions.length) * 100}%`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    document.getElementById("next-btn").disabled = true;

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.onclick = () => selectAnswer(button, option);

        optionsDiv.appendChild(button);
    });
}

function selectAnswer(button, selected) {
    if (answered) return;

    answered = true;

    const correct = currentQuestions[currentIndex].answer;
    const buttons = document.querySelectorAll(".option");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correct) {
            btn.classList.add("correct");
        }
    });

    if (selected === correct) {
        score++;
    } else {
        button.classList.add("wrong");
    }

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentIndex++;

    if (currentIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("progress-bar").style.width = "100%";

    document.getElementById("final-score").textContent =
        `Your Score: ${score} / ${currentQuestions.length}`;

    const percentage = (score / currentQuestions.length) * 100;

    document.getElementById("message").textContent =
        percentage >= 80
        ? "Excellent work! 🌟"
        : percentage >= 50
        ? "Good effort! Keep practicing! 💪"
        : "Keep learning. You can improve! 📚";
}

function restartQuiz() {
    document.getElementById("result").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}
