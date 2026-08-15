const questionBank = {
    js: [
        { q: "Which keyword is used to declare a variable that is block-scoped?", options: ["var", "let", "function"], ans: 1 },
        { q: "What does the 'this' keyword refer to in a regular function?", options: ["Global object", "The function itself", "Undefined"], ans: 0 },
        { q: "Which method removes the last element from an array?", options: ["pop()", "shift()", "splice()"], ans: 0 },
        { q: "What is the correct way to create a Promise?", options: ["new Promise()", "Promise.create()", "Promise.new()"], ans: 0 },
        { q: "Which lifecycle method is called first in React class component?", options: ["render()", "constructor()", "componentDidMount()"], ans: 1 },
        { q: "What does map() method return?", options: ["Original array", "New array", "Boolean"], ans: 1 },
        { q: "How to prevent default form submission?", options: ["event.stopPropagation()", "event.preventDefault()", "event.stop()"], ans: 1 },
        { q: "What is hoisting in JavaScript?", options: ["Moving code up", "Variable declaration moved to top", "CSS positioning"], ans: 1 },
        { q: "Which operator is used for strict equality?", options: ["==", "=", "==="], ans: 2 },
        { q: "What is the output of console.log(typeof NaN)?", options: ["number", "string", "object"], ans: 0 }
    ],
    html: [
        { q: "Which attribute is used for HTML5 semantic elements?", options: ["role", "class", "id"], ans: 0 },
        { q: "What does the <figure> tag represent?", options: ["Table", "Self-contained content like image", "Form"], ans: 1 },
        { q: "Which tag is used for main content?", options: ["<div>", "<main>", "<section>"], ans: 1 },
        { q: "What is the purpose of data-* attributes?", options: ["Styling", "Store custom data", "JavaScript functions"], ans: 1 },
        { q: "Which meta tag sets character encoding?", options: ["charset", "content", "http-equiv"], ans: 0 },
        { q: "What does <aside> tag represent?", options: ["Main content", "Sidebar/ancillary info", "Header"], ans: 1 },
        { q: "Which element is used for details/summary disclosure?", options: ["<details>", "<accordion>", "<collapse>"], ans: 0 },
        { q: "What is the correct doctype for HTML5?", options: ["<!DOCTYPE html>", "<!DOCTYPE HTML>", "<html5>"], ans: 0 },
        { q: "Which tag groups form controls?", options: ["<fieldset>", "<group>", "<form-group>"], ans: 0 },
        { q: "What attribute makes links open in new tab?", options: ["newtab", "target='_blank'", "popup"], ans: 1 }
    ],
    css: [
        { q: "What does 'box-sizing: border-box' do?", options: ["Includes padding/border in width", "Excludes padding", "Only content area"], ans: 0 },
        { q: "Which property creates responsive grid?", options: ["display: grid", "flexbox", "float"], ans: 0 },
        { q: "What is CSS custom properties?", options: ["Classes", "Variables (CSS vars)", "IDs"], ans: 1 },
        { q: "How to center div horizontally and vertically?", options: ["margin: auto", "display: flex; justify/align center", "position absolute"], ans: 1 },
        { q: "Which selector has highest specificity?", options: ["class", "id", "inline style"], ans: 2 },
        { q: "What does position: sticky do?", options: ["Always fixed", "Fixed until scrolls past", "Relative positioning"], ans: 1 },
        { q: "Which property controls text shadow?", options: ["box-shadow", "text-shadow", "drop-shadow"], ans: 1 },
        { q: "What is CSS Grid 'fr' unit?", options: ["Pixels", "Fraction of space", "Percentage"], ans: 1 },
        { q: "How to make smooth transitions?", options: ["transition: all 0.3s", "animation", "transform"], ans: 0 },
        { q: "Which pseudo-class for hover?", options: [":hover", ":active", ":focus"], ans: 0 }
    ]
};

let quizData = [], current = 0, answers = [], timer;

// Min-Max update
function updateMaxQuestions() {
    const topic = document.getElementById('topic').value;
    const maxQ = questionBank[topic].length;

    document.getElementById('qWarning').innerText =
        `Choose between 1 to ${maxQ}`;
}

// Input validation
document.addEventListener("DOMContentLoaded", () => {
    updateMaxQuestions();
    // Show selected quiz time in setup (static)
    const selectedTime = parseInt(document.getElementById('time').value || 5) * 60;
    let m = Math.floor(selectedTime / 60);
    let s = selectedTime % 60;
    document.getElementById('timer').innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    document.getElementById('numQ').addEventListener('input', function () {
        const topic = document.getElementById('topic').value;
        const maxQ = questionBank[topic].length;
        const warning = document.getElementById('qWarning');

        if (this.value < 1 || this.value > maxQ) {
            warning.innerText = `⚠ Choose between 1 to ${maxQ}`;
        } else {
            warning.innerText = "";
        }
    });
});



// Start quiz
function startQuiz() {
    console.log('startQuiz called');
    // No clockInterval to clear since static
    const topic = document.getElementById('topic').value;
    const num = parseInt(document.getElementById('numQ').value);
    const maxQ = questionBank[topic].length;
    const time = parseInt(document.getElementById('time').value) * 60;

    if (num < 1 || num > maxQ) {
        document.getElementById('qWarning').innerText =
            `⚠ Choose between 1 to ${maxQ}`;
        return;
    }

    quizData = questionBank[topic].slice(0, num);
    answers = new Array(num).fill(null);
    current = 0;

    document.getElementById('setup').classList.add('hidden');
    document.getElementById('quiz').classList.remove('hidden');

    startTimer(time);
    loadQ();
}

// Load question
function loadQ() {
    const q = quizData[current];

    document.getElementById('qTitle').innerText = `${current + 1}. ${q.q}`;
    document.getElementById('progressBar').style.width =
        ((current + 1) / quizData.length) * 100 + "%";

    const optDiv = document.getElementById('options');
    optDiv.innerHTML = '';

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;

        if (answers[current] === i) btn.style.background = "green";

        btn.onclick = () => {
            answers[current] = i;
            updateSidebar();
            loadPalette();
            loadQ();
        };

        optDiv.appendChild(btn);
    });

    document.getElementById('submitBtn').disabled =
        !(current === quizData.length - 1 || !answers.includes(null));

    updateSidebar();
    loadPalette();
}

// Navigation
function nextQ() { if (current < quizData.length - 1) current++; loadQ(); }
function prevQ() { if (current > 0) current--; loadQ(); }

// Timer
function startTimer(time) {
    console.log('startTimer called with', time, 'seconds');
    timer = setInterval(() => {
        let m = Math.floor(time / 60);
        let s = time % 60;

        document.getElementById('timer').innerText =
            `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

        if (time-- <= 0) {
            clearInterval(timer);
            submitQuiz();
        }
    }, 1000);
}

// Sidebar
function updateSidebar() {
    const attempted = answers.filter(a => a !== null).length;
    document.getElementById('attempted').innerText = attempted;
    document.getElementById('remaining').innerText =
        quizData.length - attempted;
}

// Palette
function loadPalette() {
    const palette = document.getElementById('palette');
    palette.innerHTML = '';

    quizData.forEach((_, i) => {
        const btn = document.createElement('button');
        btn.innerText = i + 1;
        btn.className = "palette-btn";

        if (answers[i] !== null) btn.classList.add("answered");
        if (i === current) btn.classList.add("current");

        btn.onclick = () => { current = i; loadQ(); };

        palette.appendChild(btn);
    });
}

// Submit
function submitQuiz() {
    clearInterval(timer);

    let score = 0;
    const correctList = document.getElementById('correctList');
    const incorrectList = document.getElementById('incorrectList');

    correctList.innerHTML = '';
    incorrectList.innerHTML = '';

    quizData.forEach((q, i) => {
        const li = document.createElement('li');

        if (answers[i] === q.ans) {
            score++;
            li.innerHTML = `Q${i + 1}: ✔ ${q.q}`;
            li.classList.add("correct-item");
            correctList.appendChild(li);
        } else {
            li.innerHTML = `Q${i + 1}: ❌ ${q.q}<br>
            Your: ${answers[i] !== null ? q.options[answers[i]] : "Not Answered"}<br>
            Correct: ${q.options[q.ans]}`;
            li.classList.add("incorrect-item");
            incorrectList.appendChild(li);
        }
    });

    document.getElementById('quiz').classList.add('hidden');
    document.getElementById('result').classList.remove('hidden');

    let percent = Math.round((score / quizData.length) * 100);

    document.getElementById('score').innerText = `${score} / ${quizData.length}`;
    document.getElementById('percentage').innerText = `Percentage: ${percent}%`;
    document.getElementById('remark').innerText =
        percent >= 75 ? "Good" : "Improve";
}

// Restart
function restartQuiz() {
    location.reload();
}