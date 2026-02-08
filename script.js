const quizData = [
  {
    q: "What does HTML stand for?",
    options: [
      "Hyperlinks Text Markup Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Tool ML"
    ],
    answer: 1
  },
  {
    q: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2
  },
  {
    q: "Which is NOT a JavaScript framework?",
    options: ["React", "Angular", "Django", "Vue"],
    answer: 2
  },
  {
    q: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Program Interaction",
      "Application Process Interface",
      "Applied Programming Internet"
    ],
    answer: 0
  },
  {
    q: "Which browser storage is persistent?",
    options: ["SessionStorage", "Cookies", "LocalStorage", "Cache"],
    answer: 2
  }
];

// Randomize questions
quizData.sort(() => Math.random() - 0.5);

let index = 0;
let score = 0;
let timeLeft = 60;
let timer;
let bookmarked = JSON.parse(localStorage.getItem("bookmarked")) || [];
let startTime = Date.now();

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏱ ${timeLeft}s`;
    if (timeLeft <= 0) endQuiz();
  }, 1000);
}

function loadQuestion() {
  progressEl.textContent = `Question ${index + 1}/${quizData.length}`;
  questionEl.textContent = quizData[index].q;
  optionsEl.innerHTML = "";

  quizData[index].options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, i);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(button, i) {
  const correct = quizData[index].answer;
  [...optionsEl.children].forEach(b => b.disabled = true);

  if (i === correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    optionsEl.children[correct].classList.add("correct");
  }
}

document.getElementById("nextBtn").onclick = () => {
  index++;
  if (index < quizData.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
};

document.getElementById("bookmarkBtn").onclick = () => {
  const q = quizData[index].q;
  if (!bookmarked.includes(q)) {
    bookmarked.push(q);
    localStorage.setItem("bookmarked", JSON.stringify(bookmarked));
    alert("Question bookmarked!");
  }
};

function endQuiz() {
  clearInterval(timer);
  document.querySelector(".quiz-container").classList.add("hidden");
  document.querySelector(".result-container").classList.remove("hidden");

  const timeTaken = Math.floor((Date.now() - startTime) / 1000);

  document.getElementById("score").textContent = `Score: ${score}/${quizData.length}`;
  document.getElementById("accuracy").textContent =
    `Accuracy: ${Math.round((score / quizData.length) * 100)}%`;
  document.getElementById("timeTaken").textContent =
    `Time Taken: ${timeTaken}s`;

  const list = document.getElementById("bookmarkedList");
  bookmarked.forEach(q => {
    const li = document.createElement("li");
    li.textContent = q;
    list.appendChild(li);
  });
}

// 🔥 FIXED RESET FUNCTION
function resetQuiz() {
  localStorage.removeItem("bookmarked");
  location.reload();
}

startTimer();
loadQuestion();
