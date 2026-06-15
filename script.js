// 1. ARRAYS / OBJECTS - Game Data Storage
const quizData = [
    {
        question: "What does CPU stand for?",
        choices: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Unifier"],
        correctAnswer: "Central Processing Unit"
    },
    {
        question: "Which language runs natively inside web browsers?",
        choices: ["Python", "Java", "JavaScript"],
        correctAnswer: "JavaScript"
    },
    {
        question: "What does CSS handle on a webpage?",
        choices: ["Database storage", "Visual Styling", "Server Routing"],
        correctAnswer: "Visual Styling"
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Selecting DOM references
const questionPrompt = document.getElementById('question-prompt');
const choicesContainer = document.getElementById('choices-container');
const feedbackBox = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score-display');

// 2. FUNCTIONS - Rendering the game state
function loadQuestion() {
    // Clear out previous state
    feedbackBox.textContent = "";
    choicesContainer.innerHTML = "";

    // 4. CONDITIONS - Checking if the game has ended
    if (currentQuestionIndex >= quizData.length) {
        questionPrompt.textContent = "Quiz Complete! 🎉";
        feedbackBox.className = "correct";
        feedbackBox.textContent = `Final Result: You answered everything!`;
        return;
    }

    const currentQuiz = quizData[currentQuestionIndex];
    questionPrompt.textContent = currentQuiz.question;

    // 3. LOOPS - Looping through answer choice arrays to construct elements
    currentQuiz.choices.forEach(choice => {
        const button = document.createElement('button');
        button.textContent = choice;
        button.classList.add('btn-choice');
        
        // Attaching dynamic asynchronous event listener parameters
        button.addEventListener('click', () => checkAnswer(choice, currentQuiz.correctAnswer));
        choicesContainer.appendChild(button);
    });
}

function checkAnswer(selectedChoice, correct) {
    // Disable buttons after a choice is selected
    const buttons = choicesContainer.querySelectorAll('.btn-choice');
    buttons.forEach(btn => btn.disabled = true);

    // 4. CONDITIONS - Evaluation Logic
    if (selectedChoice === correct) {
        score++;
        scoreDisplay.textContent = score;
        feedbackBox.className = "correct";
        feedbackBox.textContent = "Correct! Excellent job. ✅";
    } else {
        feedbackBox.className = "wrong";
        feedbackBox.textContent = `Wrong! The correct answer was: ${correct} ❌`;
    }

    // Advance smoothly to the next question object after a 2-second delay
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 2000);
}

// Initial Kickoff
loadQuestion();