/*
  result.js
  ---------
  Runs on result.html. Reads the result that quiz.js saved into
  sessionStorage and displays:
    - Score summary + percentage ring
    - A performance message
    - A collapsible answer review (only shown after the user clicks
      "Review Answers", never before submitting the question)
*/

document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();

  const savedResult = sessionStorage.getItem("quizmaster_result");
  if (!savedResult) {
    // No result to show (e.g. user opened result.html directly).
    window.location.href = "index.html";
    return;
  }

  const result = JSON.parse(savedResult);
  renderSummary(result);
  renderReview(result);
  wireButtons();
});

function renderSummary(result) {
  document.getElementById("finalScore").textContent = result.correct + " / " + result.total;
  document.getElementById("correctCount").textContent = result.correct;
  document.getElementById("incorrectCount").textContent = result.incorrect;
  document.getElementById("unansweredCount").textContent = result.unanswered;
  document.getElementById("percentageText").textContent = result.percentage + "%";

  // The percentage ring is a plain CSS conic-gradient driven by a
  // custom property, so no chart library is needed.
  document.getElementById("percentageRing").style.setProperty("--pct", result.percentage);

  const message = getPerformanceMessage(result.percentage);
  document.getElementById("performanceTitle").textContent = message.title;
  document.getElementById("performanceSubtitle").textContent = message.subtitle;
}

function getPerformanceMessage(percentage) {
  if (percentage === 100) {
    return { title: "Perfect Score!", subtitle: "Flawless run — you know this topic inside out." };
  }
  if (percentage >= 80) {
    return { title: "Excellent!", subtitle: "You have a strong knowledge of this topic." };
  }
  if (percentage >= 60) {
    return { title: "Good Job!", subtitle: "Solid effort — a little more practice and you'll master it." };
  }
  if (percentage >= 40) {
    return { title: "Not Bad!", subtitle: "You got the basics — review the topics you missed below." };
  }
  return { title: "Keep Practicing!", subtitle: "Every attempt helps you learn. Try again and improve your score." };
}

function renderReview(result) {
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";

  result.answers.forEach(function (answer, index) {
    const item = document.createElement("div");
    item.className = "review-item review-" + answer.status;

    const selectedText = answer.selected ? answer.selected : "No answer (time ran out)";

    item.innerHTML =
      '<p class="review-question"><span class="review-num">Q' + (index + 1) + "</span> " + escapeHTML(answer.question) + "</p>" +
      '<p class="review-line"><strong>Your answer:</strong> <span>' + escapeHTML(selectedText) + "</span></p>" +
      '<p class="review-line"><strong>Correct answer:</strong> <span>' + escapeHTML(answer.correctAnswer) + "</span></p>" +
      '<span class="review-badge">' + statusLabel(answer.status) + "</span>";

    reviewList.appendChild(item);
  });
}

function statusLabel(status) {
  if (status === "correct") return "✔ Correct";
  if (status === "incorrect") return "✘ Incorrect";
  return "– Unanswered";
}

function wireButtons() {
  document.getElementById("reviewToggleBtn").addEventListener("click", function () {
    const section = document.getElementById("reviewSection");
    const isHidden = section.classList.toggle("hidden");
    this.textContent = isHidden ? "Review Answers" : "Hide Review";
    if (!isHidden) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("tryAgainBtn").addEventListener("click", function () {
    // Re-uses the same category/difficulty/amount the user picked before.
    const config = sessionStorage.getItem("quizmaster_config");
    if (config) {
      window.location.href = "quiz.html";
    } else {
      window.location.href = "index.html";
    }
  });

  document.getElementById("backHomeBtn").addEventListener("click", function () {
    window.location.href = "index.html";
  });
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
