/*
  questions.js
  ------------
  This file holds a small local "database" of quiz questions.
  It is used as a FALLBACK whenever the online API (OpenTDB) cannot
  be reached, returns no results, or the user is offline.

  Each question is a plain JavaScript object with:
    category        -> which category it belongs to
    difficulty      -> "easy", "medium" or "hard"
    question        -> the question text
    correctAnswer   -> the correct option
    incorrectAnswers -> an array of 3 wrong options

  Keeping this as a simple array of objects (no classes, no JSON file,
  no build step) makes it easy to read and edit even for beginners.
*/

const LOCAL_QUESTIONS = [
  // ---------------- General Knowledge ----------------
  {
    category: "General Knowledge",
    difficulty: "easy",
    question: "How many days are there in a leap year?",
    correctAnswer: "366",
    incorrectAnswers: ["365", "364", "367"]
  },
  {
    category: "General Knowledge",
    difficulty: "easy",
    question: "What is the freezing point of water in Celsius?",
    correctAnswer: "0°C",
    incorrectAnswers: ["10°C", "-10°C", "100°C"]
  },
  {
    category: "General Knowledge",
    difficulty: "medium",
    question: "Which language has the most native speakers in the world?",
    correctAnswer: "Mandarin Chinese",
    incorrectAnswers: ["English", "Spanish", "Hindi"]
  },
  {
    category: "General Knowledge",
    difficulty: "medium",
    question: "What is the smallest prime number?",
    correctAnswer: "2",
    incorrectAnswers: ["0", "1", "3"]
  },
  {
    category: "General Knowledge",
    difficulty: "hard",
    question: "What is the official currency of Japan?",
    correctAnswer: "Yen",
    incorrectAnswers: ["Won", "Yuan", "Ringgit"]
  },

  // ---------------- Science ----------------
  {
    category: "Science",
    difficulty: "easy",
    question: "What planet is known as the Red Planet?",
    correctAnswer: "Mars",
    incorrectAnswers: ["Venus", "Jupiter", "Saturn"]
  },
  {
    category: "Science",
    difficulty: "easy",
    question: "What gas do plants absorb from the atmosphere for photosynthesis?",
    correctAnswer: "Carbon Dioxide",
    incorrectAnswers: ["Oxygen", "Nitrogen", "Hydrogen"]
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "What is the chemical symbol for Gold?",
    correctAnswer: "Au",
    incorrectAnswers: ["Ag", "Go", "Gd"]
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "How many bones are there in the adult human body?",
    correctAnswer: "206",
    incorrectAnswers: ["201", "210", "195"]
  },
  {
    category: "Science",
    difficulty: "hard",
    question: "What is the powerhouse of the cell?",
    correctAnswer: "Mitochondria",
    incorrectAnswers: ["Nucleus", "Ribosome", "Golgi Body"]
  },

  // ---------------- History ----------------
  {
    category: "History",
    difficulty: "easy",
    question: "In which year did World War II end?",
    correctAnswer: "1945",
    incorrectAnswers: ["1939", "1942", "1950"]
  },
  {
    category: "History",
    difficulty: "easy",
    question: "Who was the first President of the United States?",
    correctAnswer: "George Washington",
    incorrectAnswers: ["Thomas Jefferson", "Abraham Lincoln", "John Adams"]
  },
  {
    category: "History",
    difficulty: "medium",
    question: "The Great Wall of China was primarily built to defend against invasions from which group?",
    correctAnswer: "Mongols and northern tribes",
    incorrectAnswers: ["Romans", "Persians", "Vikings"]
  },
  {
    category: "History",
    difficulty: "medium",
    question: "Which ancient civilization built the pyramids of Giza?",
    correctAnswer: "Ancient Egyptians",
    incorrectAnswers: ["Ancient Greeks", "Mayans", "Mesopotamians"]
  },
  {
    category: "History",
    difficulty: "hard",
    question: "In which year did the Berlin Wall fall?",
    correctAnswer: "1989",
    incorrectAnswers: ["1991", "1987", "1993"]
  },

  // ---------------- Geography ----------------
  {
    category: "Geography",
    difficulty: "easy",
    question: "What is the largest continent by area?",
    correctAnswer: "Asia",
    incorrectAnswers: ["Africa", "Europe", "North America"]
  },
  {
    category: "Geography",
    difficulty: "easy",
    question: "Which river is the longest in the world?",
    correctAnswer: "Nile",
    incorrectAnswers: ["Amazon", "Yangtze", "Mississippi"]
  },
  {
    category: "Geography",
    difficulty: "medium",
    question: "Which country has the largest population in the world?",
    correctAnswer: "India",
    incorrectAnswers: ["China", "United States", "Indonesia"]
  },
  {
    category: "Geography",
    difficulty: "medium",
    question: "Mount Everest is located on the border of Nepal and which other country?",
    correctAnswer: "China (Tibet)",
    incorrectAnswers: ["India", "Bhutan", "Pakistan"]
  },
  {
    category: "Geography",
    difficulty: "hard",
    question: "What is the smallest country in the world by area?",
    correctAnswer: "Vatican City",
    incorrectAnswers: ["Monaco", "San Marino", "Liechtenstein"]
  },

  // ---------------- Sports ----------------
  {
    category: "Sports",
    difficulty: "easy",
    question: "How many players are there in a football (soccer) team on the field?",
    correctAnswer: "11",
    incorrectAnswers: ["9", "10", "12"]
  },
  {
    category: "Sports",
    difficulty: "easy",
    question: "In which sport would you perform a slam dunk?",
    correctAnswer: "Basketball",
    incorrectAnswers: ["Volleyball", "Tennis", "Badminton"]
  },
  {
    category: "Sports",
    difficulty: "medium",
    question: "How often are the Summer Olympic Games held?",
    correctAnswer: "Every 4 years",
    incorrectAnswers: ["Every 2 years", "Every 3 years", "Every 5 years"]
  },
  {
    category: "Sports",
    difficulty: "medium",
    question: "Which country has won the most FIFA World Cup titles?",
    correctAnswer: "Brazil",
    incorrectAnswers: ["Germany", "Argentina", "Italy"]
  },
  {
    category: "Sports",
    difficulty: "hard",
    question: "In tennis, what is a score of zero called?",
    correctAnswer: "Love",
    incorrectAnswers: ["Nil", "Deuce", "Ace"]
  },

  // ---------------- Entertainment ----------------
  {
    category: "Entertainment",
    difficulty: "easy",
    question: "Which animated movie features a snowman named Olaf?",
    correctAnswer: "Frozen",
    incorrectAnswers: ["Moana", "Tangled", "Encanto"]
  },
  {
    category: "Entertainment",
    difficulty: "easy",
    question: "Who is known as the 'King of Pop'?",
    correctAnswer: "Michael Jackson",
    incorrectAnswers: ["Elvis Presley", "Prince", "Justin Timberlake"]
  },
  {
    category: "Entertainment",
    difficulty: "medium",
    question: "Which streaming platform produced the series 'Stranger Things'?",
    correctAnswer: "Netflix",
    incorrectAnswers: ["Hulu", "Amazon Prime", "Disney+"]
  },
  {
    category: "Entertainment",
    difficulty: "medium",
    question: "In the Harry Potter series, what is the name of Harry's owl?",
    correctAnswer: "Hedwig",
    incorrectAnswers: ["Errol", "Pigwidgeon", "Crookshanks"]
  },
  {
    category: "Entertainment",
    difficulty: "hard",
    question: "Who directed the movie 'Inception'?",
    correctAnswer: "Christopher Nolan",
    incorrectAnswers: ["Steven Spielberg", "James Cameron", "Quentin Tarantino"]
  },

  // ---------------- Technology ----------------
  {
    category: "Technology",
    difficulty: "easy",
    question: "What does 'CPU' stand for?",
    correctAnswer: "Central Processing Unit",
    incorrectAnswers: ["Central Program Unit", "Computer Personal Unit", "Central Print Unit"]
  },
  {
    category: "Technology",
    difficulty: "easy",
    question: "Which company created the iPhone?",
    correctAnswer: "Apple",
    incorrectAnswers: ["Samsung", "Google", "Microsoft"]
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "What does 'HTML' stand for?",
    correctAnswer: "HyperText Markup Language",
    incorrectAnswers: ["HighText Machine Language", "HyperTransfer Markup Language", "HyperText Made Language"]
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "Which company developed the JavaScript language?",
    correctAnswer: "Netscape",
    incorrectAnswers: ["Microsoft", "Google", "Sun Microsystems"]
  },
  {
    category: "Technology",
    difficulty: "hard",
    question: "What does 'API' stand for?",
    correctAnswer: "Application Programming Interface",
    incorrectAnswers: ["Application Process Integration", "Automated Programming Interface", "Application Protocol Interface"]
  },

  // ---------------- A few extras for more variety ----------------
  {
    category: "Science",
    difficulty: "easy",
    question: "What is H2O more commonly known as?",
    correctAnswer: "Water",
    incorrectAnswers: ["Hydrogen Peroxide", "Salt", "Oxygen"]
  },
  {
    category: "Geography",
    difficulty: "easy",
    question: "Which country is famous for the Eiffel Tower?",
    correctAnswer: "France",
    incorrectAnswers: ["Italy", "Spain", "Germany"]
  },
  {
    category: "History",
    difficulty: "easy",
    question: "Who wrote the theory of relativity?",
    correctAnswer: "Albert Einstein",
    incorrectAnswers: ["Isaac Newton", "Nikola Tesla", "Galileo Galilei"]
  },
  {
    category: "Sports",
    difficulty: "hard",
    question: "Which country invented the sport of cricket?",
    correctAnswer: "England",
    incorrectAnswers: ["Australia", "India", "South Africa"]
  },
  {
    category: "Technology",
    difficulty: "hard",
    question: "What year was the first iPhone released?",
    correctAnswer: "2007",
    incorrectAnswers: ["2005", "2009", "2010"]
  }
];

/*
  Helper: filter the local dataset by category and difficulty.
  Used by quiz.js as the fallback question source.
*/
function getLocalQuestions(category, difficulty, amount) {
  let filtered = LOCAL_QUESTIONS.filter(function (q) {
    const categoryMatches = category === "Any Category" || q.category === category;
    const difficultyMatches = difficulty === "any" || q.difficulty === difficulty;
    return categoryMatches && difficultyMatches;
  });

  // If filtering by difficulty leaves too few questions, relax the
  // difficulty filter so the quiz can still start with enough questions.
  if (filtered.length < amount) {
    filtered = LOCAL_QUESTIONS.filter(function (q) {
      return category === "Any Category" || q.category === category;
    });
  }

  // Shuffle using the shared shuffleArray() helper from app.js
  const shuffled = shuffleArray(filtered);
  return shuffled.slice(0, amount);
}
