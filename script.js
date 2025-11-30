// DOM Elements
const questionElement = document.getElementById('question-text');
const topicHintElement = document.getElementById('topic-hint');
const answerInput = document.getElementById('answer-input');
const startButton = document.getElementById('start-button');
const timerElement = document.getElementById('timer');
const scoreElement = document.getElementById('score');
const feedbackElement = document.getElementById('feedback');
const flashcardElement = document.getElementById('flashcard'); // New reference for card animation

// Game State Variables
let currentQuestion = null;
let score = 0;
let timeLeft = 60; 
let timerInterval;

// Global constants for animation timing
const ANIMATION_DURATION = 500; // 0.5 seconds

/**
 * Initialize MathJax for rendering LaTeX expressions.
 */
function initializeMathJax() {
    if (window.MathJax) {
        // Queue the typesetting process
        MathJax.typesetPromise(); 
    } else {
        console.warn("MathJax is not loaded. Math expressions will not render.");
    }
}

/**
 * Clears any active animation classes from feedback and flashcard elements.
 */
function clearAnimations() {
    feedbackElement.classList.remove('correct-pulse', 'incorrect-shake');
    flashcardElement.classList.remove('correct-pulse', 'incorrect-shake');
}

/**
 * Chooses a random question, generates it if needed, and displays it.
 */
function loadNewQuestion() {
    clearAnimations(); // Clean up from previous check

    if (advancedQuestions.length === 0) {
        questionElement.textContent = "No more questions!";
        topicHintElement.textContent = "";
        return;
    }

    const qIndex = Math.floor(Math.random() * advancedQuestions.length);
    const qTemplate = advancedQuestions[qIndex];

    if (qTemplate.type === 'generated' && qTemplate.generate) {
        currentQuestion = qTemplate.generate();
    } else {
        currentQuestion = { 
            question: qTemplate.question, 
            answer: qTemplate.answer 
        };
    }

    questionElement.textContent = currentQuestion.question;
    topicHintElement.textContent = `Topic: ${qTemplate.topic}`;
    
    initializeMathJax(); 

    answerInput.value = '';
    answerInput.focus();
}

/**
 * Checks the user's submitted answer and applies animation feedback.
 */
function checkAnswer() {
    if (!currentQuestion) return;

    clearAnimations(); // Ensure previous animation is removed before starting new one

    const userAnswer = answerInput.value.trim().toLowerCase();
    const correctAnswer = currentQuestion.answer.trim().toLowerCase();

    // Check if the answer matches either numerically (for decimals/ints) or string-wise
    let isCorrect = false;
    
    const numUser = parseFloat(userAnswer);
    const numCorrect = parseFloat(correctAnswer);
    
    // Use near-equal check for floating point numbers (allows slight rounding errors)
    if (!isNaN(numUser) && !isNaN(numCorrect)) {
        isCorrect = Math.abs(numUser - numCorrect) < 0.01;
    } else {
        // Fallback to strict string comparison
        isCorrect = userAnswer === correctAnswer;
    }

    if (isCorrect) {
        score++;
        feedbackElement.textContent = "✅ CORRECT!";
        feedbackElement.classList.add('correct-pulse');
        flashcardElement.classList.add('correct-pulse');
    } else {
        // Apply penalty and shake animation
        score = Math.max(0, score - 1); 
        feedbackElement.textContent = `❌ WRONG! (${currentQuestion.answer})`;
        feedbackElement.classList.add('incorrect-shake');
        flashcardElement.classList.add('incorrect-shake');
    }
    
    scoreElement.textContent = score;

    // Load the next question immediately, but keep animation visible briefly
    setTimeout(loadNewQuestion, ANIMATION_DURATION);
}

/**
 * Controls the game timer countdown.
 */
function startTimer() {
    timerElement.textContent = timeLeft;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 10) {
            timerElement.style.color = 'yellow'; // Visual warning
        }
        if (timeLeft <= 5) {
            timerElement.style.color = 'var(--danger-color)'; // Red alert
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

/**
 * Starts the game.
 */
function startGame() {
    // Reset state and visuals
    score = 0;
    timeLeft = 60; 
    scoreElement.textContent = score;
    feedbackElement.textContent = "Start solving!";
    timerElement.style.color = 'var(--danger-color)'; // Reset timer color

    answerInput.disabled = false;
    startButton.disabled = true;
    startButton.textContent = "In Progress...";

    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    startTimer();
    loadNewQuestion();
}

/**
 * Ends the game and shows final score.
 */
function endGame() {
    answerInput.disabled = true;
    startButton.disabled = false;
    startButton.textContent = "PLAY AGAIN";
    questionElement.textContent = "TIME'S UP! ⏱️";
    topicHintElement.textContent = `Final Score: ${score}`;
    feedbackElement.textContent = `Challenge complete! Score: ${score}.`;
    initializeMathJax(); 
}

// --- Event Listeners ---

startButton.addEventListener('click', startGame);

answerInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && !answerInput.disabled) {
        checkAnswer();
        event.preventDefault(); 
    }
});

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
    // Inject the MathJax CDN script dynamically for LaTeX rendering
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
    script.async = true;
    document.head.appendChild(script);
    
    script.onload = initializeMathJax;
});