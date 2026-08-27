# QuizMaster – Interactive Online Quiz Platform

A clean, responsive, frontend-only quiz web app. Pick a category and difficulty, answer multiple-choice questions against a countdown timer, and review a detailed score breakdown at the end.

Built as a beginner-friendly portfolio project using only **HTML, CSS, and vanilla JavaScript** — no frameworks, no backend, no build tools.

---

## Features

- 7 quiz categories: General Knowledge, Science, History, Geography, Sports, Entertainment, Technology
- 3 difficulty levels (Easy / Medium / Hard), each with its own timer length
- Choose how many questions to answer (5, 10, 15, or 20)
- Live countdown timer per question with a visual progress bar
- Automatic move to the next question when time runs out (question counted as unanswered)
- Questions fetched from the **Open Trivia Database (OpenTDB)** API, with a **local 40+ question fallback bank** if the API fails, is slow, or the device is offline
- Answer shuffling so the correct option isn't always in the same position
- Instant feedback on each answer (correct/incorrect highlighting)
- Results page with score, percentage, correct/incorrect/skipped counts, and a performance message
- Full answer review (your answer vs. the correct answer for every question)
- Quiz History saved in `localStorage`, with a Clear History option
- Light/dark theme toggle, remembered across visits
- Fully responsive — works on desktop, laptop, tablet, and mobile
- Graceful error handling everywhere the network or API could fail

---

## Technologies Used

- **HTML5** – semantic structure across 4 pages
- **CSS3** – custom properties (design tokens), Flexbox, CSS Grid, `conic-gradient` for the score ring, no CSS framework
- **Vanilla JavaScript (ES6+)** – `fetch`, `async/await`, `AbortController`, array methods, DOM APIs
- **LocalStorage** – theme preference + quiz history (persists after refresh/close)
- **sessionStorage** – passes quiz setup and results between pages during one attempt
- **Open Trivia Database (OpenTDB)** – free, keyless public quiz API

This is a **100% frontend, static application**. There is no server, no database, and no API key required. It can be opened directly in a browser or hosted on any static file host.

---

## How the API Works

1. On `quiz.html`, the app builds a request URL to `https://opentdb.com/api.php` using the category, difficulty, and number of questions chosen on the home page.
2. The request has a 6-second timeout (via `AbortController`) so a slow connection doesn't leave the user stuck on a loading screen.
3. If the response is successful (`response_code: 0`) and contains questions:
   - HTML entities in the question/answers (e.g. `&quot;`) are decoded.
   - The correct answer and 3 incorrect answers are combined and shuffled.
4. If **anything goes wrong** — network failure, timeout, empty results, or an API error code — the app **automatically falls back** to the local question bank in `js/questions.js`, filtered by the same category/difficulty. The user sees a small banner explaining that offline questions were used, and the quiz continues normally.

### Local Fallback System

`js/questions.js` contains 40 hand-written, factually checked questions spread across all 7 categories and all 3 difficulties. This means the quiz **always works**, even with no internet connection, because the fallback logic and question bank are both loaded from local files.

---

## Project Structure

```
quizmaster/
│
├── index.html          → Home page (category/difficulty/amount setup)
├── quiz.html            → Quiz page (questions, timer, options)
├── result.html          → Results + answer review page
├── history.html          → Saved quiz history page
│
├── css/
│   └── style.css        → All styling (design tokens, layout, responsive rules)
│
├── js/
│   ├── app.js            → Shared helpers (theme toggle, shuffle, etc.) + home page logic
│   ├── quiz.js            → API fetch, fallback, timer, scoring, quiz flow
│   ├── questions.js        → Local fallback question bank
│   ├── result.js           → Results page + answer review rendering
│   └── history.js          → Quiz history page (read/clear localStorage)
│
├── assets/
│   └── images/           → Space for screenshots/icons
│
└── README.md
```

---

## How to Run the Project

No installation, no `npm install`, no build step required.

### Option 1 — Just open it
1. Download/unzip the project folder.
2. Double-click `index.html` (or right-click → Open with → your browser).

### Option 2 — Use a local server (recommended)
Some browsers restrict certain features (like `fetch`) when a page is opened directly from the file system (`file://`). Running a tiny local server avoids this:

**Using VS Code:**
- Install the "Live Server" extension.
- Right-click `index.html` → **Open with Live Server**.

**Using Python (already installed on most systems):**
```bash
cd quizmaster
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

**Using Node.js:**
```bash
npx serve quizmaster
```

---

## Screenshots

_Add screenshots here after running the app, e.g.:_

```
assets/images/home-page.png
assets/images/quiz-page.png
assets/images/result-page.png
```

---

## Future Improvements

- Add a countdown/animation between questions
- Add more categories and a larger local question bank
- Add a leaderboard using a lightweight backend
- Add sound effects for correct/incorrect answers
- Add keyboard shortcuts (1–4) to select an answer
- Add multi-language support

---

## Author

Built as a personal portfolio project to practice vanilla JavaScript, API integration, responsive design, and LocalStorage.

---

## License

This project is free to use for learning and portfolio purposes.
