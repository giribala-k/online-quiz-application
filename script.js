let questions = [
   
    {
        question: "What is Java?",
        option1: "Programming Language",
        option2: "Operating System",
        option3: "Database",
        option4: "Browser",
        answer: "Programming Language"
    },
    {
        question: "Who developed Java?",
        option1: "Microsoft",
        option2: "Sun Microsystems",
        option3: "Google",
        option4: "Apple",
        answer: "Sun Microsystems"
    },
    {
        question: "Which keyword is used to define a class in Java?",
        option1: "function",
        option2: "define",
        option3: "class",
        option4: "new",
        answer: "class"
    },
    {
        question: "Which method is the entry point of Java program?",
        option1: "start()",
        option2: "main()",
        option3: "run()",
        option4: "init()",
        answer: "main()"
    },
    {
        question: "Which of these is not a Java data type?",
        option1: "int",
        option2: "float",
        option3: "boolean",
        option4: "string",
        answer: "string"
    },

    {
        question: "HTML stands for?",
        option1: "Hyper Text Markup Language",
        option2: "High Tool ML",
        option3: "Home Tool ML",
        option4: "None",
        answer: "Hyper Text Markup Language"
    },

   

    {
        question: "CSS is used for?",
        option1: "Styling",
        option2: "Programming",
        option3: "Database",
        option4: "Networking",
        answer: "Styling"
    },

    {
        question: "Which is a JavaScript keyword?",
        option1: "var",
        option2: "int",
        option3: "float",
        option4: "double",
        answer: "var"
    },

    {
        question: "Which company developed Java?",
        option1: "Microsoft",
        option2: "Sun Microsystems",
        option3: "Google",
        option4: "Apple",
        answer: "Sun Microsystems"
    },
    {
        question: "Which is a database?",
        option1: "MySQL",
        option2: "HTML",
        option3: "CSS",
        option4: "JS",
        answer: "MySQL"
    }

];

// Display Questions
let quizDiv = document.getElementById("quiz");

questions.forEach((q, index) => {
    quizDiv.innerHTML += `
        <p>${q.question}</p>
        <input type="radio" name="q${index}" value="${q.option1}">${q.option1}<br>
        <input type="radio" name="q${index}" value="${q.option2}">${q.option2}<br>
        <input type="radio" name="q${index}" value="${q.option3}">${q.option3}<br>
        <input type="radio" name="q${index}" value="${q.option4}">${q.option4}<br><br>
    `;
});
// ⏱ TIMER
let time = 60;

let timer = setInterval(() => {
    time--;

    document.getElementById("timer").innerText = "Time Left: " + time + "s";

    if (time <= 0) {
        clearInterval(timer);
        submitQuiz(); // auto submit
    }
}, 1000);
function submitQuiz() {
    if (typeof timer !== "undefined") {
    clearInterval(timer);
}
    let score = 0;

    questions.forEach((q, index) => {
        let ans = document.querySelector(`input[name="q${index}"]:checked`);

        if (ans && ans.value === q.answer) {
            score++;
        }
    });

    // ⏱ timer irundha stop pannum
    if (typeof timer !== "undefined") {
        clearInterval(timer);
    }

    // 💾 score save pannum
    localStorage.setItem("score", score);
    localStorage.setItem("total", questions.length);

    // 🔁 next page ku redirect
    window.location.href = "result.html";
}