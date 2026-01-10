document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "Tell what type of equipment is used to cut wires?",
      choices: ["<Cutter>", "<Clipper>", "<Piller>", "<None of the above>"],
      answer: "<Clipper>",
    },
    {
      question: "What is Current?",
      choices: ["<Flow of Electrons>", "<Flow of Current >", "<Flow of Protons>", "<None of the Above>"],
      answer: "<Flow of Electrons>",
    },
    {
      question: "What do you mean by Resistance?",
      choices: ["Oppose to flow of Conductor", "Oppose to flow of Energy", "Oppose to flow of Current", "None of the Above"],
      answer: "Oppose to flow of Current",
    },
    {
      question: "Which Application is used to design the SLD?",
      choices: ["None of the Above", "EPlan", "Autocad", "Matlab"],
      answer: "EPlan",
    },
    {
      question: "What is used to test that line is Hot or Cold ?",
      choices: ["Piller", "Lamp", "Tester", "Clipper"],
      answer: "Tester",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;
  let hasAnsweredCurrentQuestion = false;

  startBtn.addEventListener("click", startQuiz);

  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    startQuiz();
  });

  function startQuiz() {
    startBtn.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();
  }

  function showQuestion() {
    hasAnsweredCurrentQuestion = false;
    nextBtn.classList.add("hidden");
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = ""; //clear previous choices
    questions[currentQuestionIndex].choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(choice));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(choice) {
    if (hasAnsweredCurrentQuestion) return;

    hasAnsweredCurrentQuestion = true;
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    nextBtn.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
  }
});

