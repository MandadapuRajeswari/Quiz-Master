/*
  history.js
  ----------
  Runs on history.html. Reads past quiz attempts from localStorage
  and renders them as a list, most recent first. Also handles the
  "Clear History" button.
*/

document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  renderHistory();

  const clearBtn = document.getElementById("clearHistoryBtn");
  clearBtn.addEventListener("click", function () {
    const confirmed = window.confirm("This will permanently delete all saved quiz history. Continue?");
    if (!confirmed) return;

    localStorage.removeItem("quizmaster_history");
    renderHistory();
  });
});

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("quizmaster_history") || "[]");
  const listContainer = document.getElementById("historyList");
  const emptyState = document.getElementById("historyEmpty");
  const clearBtn = document.getElementById("clearHistoryBtn");

  listContainer.innerHTML = "";

  if (history.length === 0) {
    emptyState.classList.remove("hidden");
    clearBtn.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  clearBtn.classList.remove("hidden");

  history.forEach(function (entry) {
    const card = document.createElement("div");
    card.className = "history-card";

    const scoreClass = entry.percentage >= 70 ? "score-good" : entry.percentage >= 40 ? "score-mid" : "score-low";

    card.innerHTML =
      '<div class="history-main">' +
        '<div class="history-topline">' +
          '<span class="history-category">' + escapeHTML(entry.category) + "</span>" +
          '<span class="history-difficulty tag-' + escapeHTML(entry.difficulty) + '">' + escapeHTML(entry.difficulty) + "</span>" +
        "</div>" +
        '<div class="history-date">' + formatDate(entry.date) + "</div>" +
      "</div>" +
      '<div class="history-score ' + scoreClass + '">' +
        "<span class=\"history-score-num\">" + entry.score + "/" + entry.total + "</span>" +
        '<span class="history-score-pct">' + entry.percentage + "%</span>" +
      "</div>";

    listContainer.appendChild(card);
  });
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) +
    " · " +
    date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

// Basic protection against category names being inserted as raw HTML.
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
