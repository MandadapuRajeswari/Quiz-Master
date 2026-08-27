/*
  app.js
  ------
  This file has two jobs:

  1. SHARED HELPERS - small functions used on more than one page
     (theme toggle, shuffling an array, decoding HTML entities, etc).
     These are loaded on every page before the page-specific script.

  2. HOME PAGE LOGIC - reading the user's category/difficulty/number
     choices on index.html and starting the quiz.

  If a function here is not needed on the current page, it simply
  never gets called, so it is safe to include app.js everywhere.
*/

/* ---------------------------------------------------------
   1. THEME (DARK / LIGHT MODE)
   --------------------------------------------------------- */

// Applies the saved theme (if any) as soon as the script runs,
// so the page never "flashes" the wrong theme on load.
(function applySavedTheme() {
  const savedTheme = localStorage.getItem("quizmaster_theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();

// Wires up the theme toggle button. Called from every page's
// DOMContentLoaded listener.
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  updateToggleIcon(toggleBtn);

  toggleBtn.addEventListener("click", function () {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("quizmaster_theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("quizmaster_theme", "dark");
    }
    updateToggleIcon(toggleBtn);
  });
}

function updateToggleIcon(toggleBtn) {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  toggleBtn.textContent = isDark ? "☀️" : "🌙";
  toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

/* ---------------------------------------------------------
   2. GENERAL HELPERS
   --------------------------------------------------------- */

// Fisher-Yates shuffle - returns a NEW shuffled array without
// changing the original one.
function shuffleArray(array) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// The OpenTDB API returns text with HTML entities encoded
// (e.g. "&quot;", "&amp;", "&#039;"). This converts them back
// into normal, readable characters.
function decodeHTMLEntities(text) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

// Formats seconds as M:SS for the timer display.
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes + ":" + String(seconds).padStart(2, "0");
}

/* ---------------------------------------------------------
   3. HOME PAGE (index.html)
   --------------------------------------------------------- */

function initHomePage() {
  const form = document.getElementById("quizSetupForm");
  if (!form) return; // Not on the home page, do nothing.

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const category = document.getElementById("categorySelect").value;
    const difficulty = document.getElementById("difficultySelect").value;
    const amount = parseInt(document.getElementById("amountSelect").value, 10);

    // Save the chosen settings so quiz.html can read them.
    // sessionStorage is used (not localStorage) because this
    // setup only needs to last for the current quiz attempt.
    const quizConfig = { category, difficulty, amount };
    sessionStorage.setItem("quizmaster_config", JSON.stringify(quizConfig));

    window.location.href = "quiz.html";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  initHomePage();
});
