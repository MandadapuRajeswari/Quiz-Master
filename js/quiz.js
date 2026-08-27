/*
  quiz.js
  -------
  Runs on quiz.html. Responsible for:
    - Reading the setup chosen on the home page
    - Fetching questions from the OpenTDB API (with a local fallback)
    - Rendering one question at a time
    - Running the per-question countdown timer
    - Tracking the score and every answer given
    - Saving the final result + history entry, then redirecting
*/

/* ---------------------------------------------------------
   CONFIGURATION
   --------------------------------------------------------- */

// Maps our own category names to OpenTDB's numeric category IDs.
// See: https://opentdb.com/api_config.php
const OPENTDB_CATEGORY_IDS = {
  "General Knowledge": 9,
  "Science": 17,
  "History": 23,
  "Geography": 22,
  "Sports": 21,
  "Entertainment": 11,
  "Technology": 18
};

// Seconds allowed per question, based on difficulty.
const TIMER_BY_DIFFICULTY = {
  easy: 30,
  medium: 25,
  hard: 20
};

const API_TIMEOUT_MS = 6000; // Give the API 6 seconds before giving up.

/* ---------------------------------------------------------
   STATE
   --------------------------------------------------------- */

let quizState = {
  category: "Any Category",
  difficulty: "medium",
  amount: 10,
  questions: [],      // Array of { question, options: [], correctAnswer }
  currentIndex: 0,
  score: 0,
  answers: [],        // One entry per question: { selected, correct, status }
  timerId: null,
  timeLeft: 0,
  usingFallback: false
};

/* ---------------------------------------------------------
   STARTUP
   --------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", async function () {
  initThemeToggle();

  const savedConfig = sessionStorage.getItem("quizmaster_config");
  if (!savedConfig) {
    // Someone opened quiz.html directly without choosing settings first.
    window.location.href = "index.html";
    return;
  }

  const config = JSON.parse(savedConfig);
  quizState.category = config.category;
  quizState.difficulty = config.difficulty;
  quizState.amount = config.amount;

  document.getElementById("totalQuestions").textContent = quizState.amount;

  await loadQuestions();

  if (quizState.questions.length === 0) {
    showFatalError();
    return;
  }

  renderQuestion();
});

/* ---------------------------------------------------------
   LOADING QUESTIONS (API + FALLBACK)
   --------------------------------------------------------- */

async function loadQuestions() {
  const statusBanner = document.getElementById("loadingBanner");
  statusBanner.textContent = "Loading questions...";
  statusBanner.classList.remove("hidden");

  try {
    const apiQuestions = await fetchFromOpenTDB();
    if (apiQuestions && apiQuestions.length > 0) {
      quizState.questions = apiQuestions;
      statusBanner.classList.add("hidden");
      return;
    }
    throw new Error("API returned no questions");
  } catch (error) {
    // Any failure (network error, timeout, bad data, empty response)
    // falls back to the local question bank so the app never breaks.
    console.warn("Falling back to local questions:", error.message);
    quizState.usingFallback = true;
    quizState.questions = getLocalQuestions(
      quizState.category,
      quizState.difficulty,
      quizState.amount
    ).map(formatLocalQuestion);

    if (quizState.questions.length > 0) {
      statusBanner.textContent = "You're offline or the online question bank is unavailable, so we loaded practice questions instead.";
      statusBanner.classList.remove("hidden");
      setTimeout(function () {
        statusBanner.classList.add("hidden");
      }, 4000);
    }
  }
}

// Fetches from OpenTDB and converts its response into the shape
// the rest of the app expects: { question, options, correctAnswer }
async function fetchFromOpenTDB() {
  const categoryId = OPENTDB_CATEGORY_IDS[quizState.category];
  let url = "https://opentdb.com/api.php?amount=" + quizState.amount + "&type=multiple";

  if (categoryId) {
    url += "&category=" + categoryId;
  }
  if (quizState.difficulty && quizState.difficulty !== "any") {
    url += "&difficulty=" + quizState.difficulty;
  }

  // AbortController lets us cancel the request if it takes too long,
  // so a slow connection never leaves the user staring at a blank page.
  const controller = new AbortController();
  const timeoutId = setTimeout(function () {
    controller.abort();
  }, API_TIMEOUT_MS);

  const response = await fetch(url, { signal: controller.signal });
  clearTimeout(timeoutId);

  if (!response.ok) {
    throw new Error("Network response was not OK (" + response.status + ")");
  }

  const data = await response.json();

  // OpenTDB's "response_code": 0 = success, anything else = a problem
  // (invalid parameters, or not enough questions for that combination).
  if (data.response_code !== 0 || !Array.isArray(data.results) || data.results.length === 0) {
    throw new Error("API response_code indicates no usable questions");
  }

  return data.results.map(function (item) {
    const correctAnswer = decodeHTMLEntities(item.correct_answer);
    const incorrect = item.incorrect_answers.map(decodeHTMLEntities);
    return {
      question: decodeHTMLEntities(item.question),
      correctAnswer: correctAnswer,
      options: shuffleArray([correctAnswer].concat(incorrect))
    };
  });
}

// Converts a local dataset entry into the same shape as an API question.
function formatLocalQuestion(item) {
  return {
    question: item.question,
    correctAnswer: item.correctAnswer,
    options: shuffleArray([item.correctAnswer].concat(item.incorrectAnswers))
  };
}

function showFatalError() {
  const quizCard = document.getElementById("quizCard");
  quizCard.innerHTML =
    '<div class="error-state">' +
    "<p>We could not load any questions for this category/difficulty combination, even from the offline question bank.</p>" +
    '<a class="btn btn-primary" href="index.html">Choose different options</a>' +
    "</div>";
}

/* ---------------------------------------------------------
   RENDERING A QUESTION
   --------------------------------------------------------- */

function renderQuestion() {
  const question = quizState.questions[quizState.currentIndex];

  document.getElementById("currentQuestionNum").textContent = quizState.currentIndex + 1;
  document.getElementById("scoreDisplay").textContent = quizState.score;
  document.getElementById("questionText").textContent = question.question;

  updateProgressBar();

  const optionsContainer = document.getElementById("optionsContainer");
  optionsContainer.innerHTML = "";

  question.options.forEach(function (option) {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.textContent = option;
    btn.addEventListener("click", function () {
      handleAnswerSelected(option, btn);
    });
    optionsContainer.appendChild(btn);
  });

  document.getElementById("nextBtn").classList.add("hidden");
  document.getElementById("nextBtn").textContent =
    quizState.currentIndex === quizState.questions.length - 1 ? "See Results" : "Next Question";

  startTimer();
}

function updateProgressBar() {
  const percentDone = (quizState.currentIndex / quizState.questions.length) * 100;
  document.getElementById("progressFill").style.width = percentDone + "%";
}

/* ---------------------------------------------------------
   TIMER
   --------------------------------------------------------- */

function startTimer() {
  clearInterval(quizState.timerId);
  quizState.timeLeft = TIMER_BY_DIFFICULTY[quizState.difficulty] || 25;

  const timerText = document.getElementById("timerText");
  const timerFill = document.getElementById("timerFill");
  const totalTime = quizState.timeLeft;

  updateTimerDisplay(timerText, timerFill, totalTime);

  quizState.timerId = setInterval(function () {
    quizState.timeLeft -= 1;
    updateTimerDisplay(timerText, timerFill, totalTime);

    if (quizState.timeLeft <= 0) {
      clearInterval(quizState.timerId);
      handleTimeUp();
    }
  }, 1000);
}

function updateTimerDisplay(timerText, timerFill, totalTime) {
  timerText.textContent = formatTime(Math.max(quizState.timeLeft, 0));
  const percentLeft = Math.max((quizState.timeLeft / totalTime) * 100, 0);
  timerFill.style.width = percentLeft + "%";
  timerFill.classList.toggle("timer-low", quizState.timeLeft <= 5);
}

// Called automatically when the countdown hits zero without an answer.
function handleTimeUp() {
  const question = quizState.questions[quizState.currentIndex];

  // Mark every option as disabled and reveal the correct one, so the
  // user can see what they missed, exactly like a normal answered question.
  const optionButtons = document.querySelectorAll(".option-btn");
  optionButtons.forEach(function (btn) {
    btn.disabled = true;
    if (btn.textContent === question.correctAnswer) {
      btn.classList.add("correct");
    }
  });

  quizState.answers.push({
    question: question.question,
    selected: null,
    correctAnswer: question.correctAnswer,
    status: "unanswered"
  });

  document.getElementById("nextBtn").classList.remove("hidden");
}

/* ---------------------------------------------------------
   ANSWER HANDLING
   --------------------------------------------------------- */

function handleAnswerSelected(selectedOption, clickedBtn) {
  // Stop the timer as soon as the user answers.
  clearInterval(quizState.timerId);

  const question = quizState.questions[quizState.currentIndex];
  const isCorrect = selectedOption === question.correctAnswer;

  // Disable every option so only one selection is ever possible.
  const optionButtons = document.querySelectorAll(".option-btn");
  optionButtons.forEach(function (btn) {
    btn.disabled = true;
    if (btn.textContent === question.correctAnswer) {
      btn.classList.add("correct");
    } else if (btn === clickedBtn && !isCorrect) {
      btn.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    quizState.score += 1;
    document.getElementById("scoreDisplay").textContent = quizState.score;
  }

  quizState.answers.push({
    question: question.question,
    selected: selectedOption,
    correctAnswer: question.correctAnswer,
    status: isCorrect ? "correct" : "incorrect"
  });

  document.getElementById("nextBtn").classList.remove("hidden");
}

/* ---------------------------------------------------------
   NAVIGATION
   --------------------------------------------------------- */

document.getElementById("nextBtn") && document.getElementById("nextBtn").addEventListener("click", function () {
  quizState.currentIndex += 1;

  if (quizState.currentIndex < quizState.questions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  document.getElementById("progressFill").style.width = "100%";

  const total = quizState.questions.length;
  const correct = quizState.answers.filter(function (a) { return a.status === "correct"; }).length;
  const incorrect = quizState.answers.filter(function (a) { return a.status === "incorrect"; }).length;
  const unanswered = quizState.answers.filter(function (a) { return a.status === "unanswered"; }).length;
  const percentage = Math.round((correct / total) * 100);

  const result = {
    category: quizState.category,
    difficulty: quizState.difficulty,
    total: total,
    correct: correct,
    incorrect: incorrect,
    unanswered: unanswered,
    percentage: percentage,
    answers: quizState.answers,
    date: new Date().toISOString()
  };

  // Pass the full result (including per-question review) to result.html
  sessionStorage.setItem("quizmaster_result", JSON.stringify(result));
  saveToHistory(result);

  window.location.href = "result.html";
}

/* ---------------------------------------------------------
   HISTORY (localStorage)
   --------------------------------------------------------- */

function saveToHistory(result) {
  const historyEntry = {
    date: result.date,
    category: result.category,
    difficulty: result.difficulty,
    total: result.total,
    score: result.correct,
    percentage: result.percentage
  };

  const existingHistory = JSON.parse(localStorage.getItem("quizmaster_history") || "[]");
  existingHistory.unshift(historyEntry); // Newest first
  localStorage.setItem("quizmaster_history", JSON.stringify(existingHistory));
}
