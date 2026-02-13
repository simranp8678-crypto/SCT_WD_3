const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Text Markup Leveler"],
        answer: 1
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Django", "Vue"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;
    const questionData = questions[currentQuestion];
    document.getElementById("question").innerText = questionData.question;
    const options = document.querySelectorAll(".option");

    options.forEach((btn, index) => {
        btn.innerText = questionData.options[index];
        btn.style.background = "#ff758c";
        btn.disabled = false;
    });
}

function selectAnswer(index) {
    if (answered) return;

    answered = true;
    const options = document.querySelectorAll(".option");

    if (index === questions[currentQuestion].answer) {
        score++;
        options[index].style.background = "green";
    } else {
        options[index].style.background = "red";
        options[questions[currentQuestion].answer].style.background = "green";
    }

    options.forEach(btn => btn.disabled = true);
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            `<h2>Quiz Completed!</h2>
             <p>Your Score: ${score} / ${questions.length}</p>`;
    }
}

loadQuestion();
