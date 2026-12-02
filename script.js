// ======================================
// PICTURE DETECTIVE GAME
// ======================================


// GAME QUESTIONS
const levels = [

    // LEVEL 1
    [
        {
            image: "images/apple.jpg",
            answer: "Apple",
            options: ["Apple", "Banana", "Orange", "Mango"]
        },

        {
            image: "images/cat.jpg",
            answer: "Cat",
            options: ["Dog", "Cat", "Lion", "Cow"]
        },

        {
            image: "images/banana.jpg",
            answer: "Banana",
            options: ["Apple", "Banana", "Orange", "Grapes"]
        },

        {
            image: "images/dog.jpg",
            answer: "Dog",
            options: ["Cat", "Horse", "Dog", "Rabbit"]
        }
    ],

    // LEVEL 2
    [
        {
            image: "images/car.jpg",
            answer: "Car",
            options: ["Bus", "Car", "Train", "Bike"]
        },

        {
            image: "images/bus.jpg",
            answer: "Bus",
            options: ["Car", "Bus", "Boat", "Bike"]
        },

        {
            image: "images/house.jpg",
            answer: "House",
            options: ["School", "House", "Hospital", "Shop"]
        },

        {
            image: "images/tree.jpg",
            answer: "Tree",
            options: ["Flower", "Tree", "Grass", "Rock"]
        }
    ],

    // LEVEL 3
    [
        {
            image: "images/pizza.jpg",
            answer: "Pizza",
            options: ["Burger", "Pizza", "Cake", "Bread"]
        },

        {
            image: "images/fish.jpg",
            answer: "Fish",
            options: ["Bird", "Fish", "Dog", "Cat"]
        },

        {
            image: "images/bird.jpg",
            answer: "Bird",
            options: ["Fish", "Bird", "Rabbit", "Horse"]
        },

        {
            image: "images/milk.jpg",
            answer: "Milk",
            options: ["Juice", "Water", "Milk", "Tea"]
        }
    ]

];


// ======================================
// VARIABLES
// ======================================

let currentLevel = 0;

let currentQuestion = 0;

let score = 0;

let answered = false;

let voiceEnabled = true;


// ======================================
// HTML ELEMENTS
// ======================================

const levelText =
    document.getElementById("level");

const questionNumberText =
    document.getElementById("questionNumber");

const progressBar =
    document.getElementById("progressBar");

const questionText =
    document.getElementById("question");

const picture =
    document.getElementById("picture");

const optionsContainer =
    document.getElementById("options");

const feedback =
    document.getElementById("feedback");

const scoreText =
    document.getElementById("score");

const listenButton =
    document.getElementById("listenButton");

const muteButton =
    document.getElementById("muteButton");

const nextButton =
    document.getElementById("nextButton");


// ======================================
// SHOW QUESTION
// ======================================

function showQuestion() {

    answered = false;

    const question =
        levels[currentLevel][currentQuestion];


    // Level text
    levelText.textContent =
        `Level ${currentLevel + 1}`;


    // Question number
    questionNumberText.textContent =
        `Question ${currentQuestion + 1} / 4`;


    // Question
    questionText.textContent =
        "What is this?";


    // Picture
    picture.src =
        question.image;


    // Reset feedback
    feedback.textContent = "";

    feedback.style.color = "#333";


    // Score
    scoreText.textContent =
        score;


    // Disable next button
    nextButton.disabled = true;


    // Progress
    const totalQuestions =
        levels.length * 4;

    const completedQuestions =
        currentLevel * 4 + currentQuestion;

    const percentage =
        (completedQuestions / totalQuestions) * 100;

    progressBar.style.width =
        `${percentage}%`;


    // Remove old options
    optionsContainer.innerHTML = "";


    // Create answer buttons
    question.options.forEach(option => {

        const button =
            document.createElement("button");

        button.classList.add("answer-button");

        button.textContent =
            option;

        button.addEventListener(
            "click",
            () => checkAnswer(option)
        );

        optionsContainer.appendChild(button);

    });


    // Automatically speak
    if (voiceEnabled) {

        setTimeout(() => {

            speak(
                "What is this?"
            );

        }, 300);

    }
}


// ======================================
// SPEAK
// ======================================

function speak(text) {

    if (!voiceEnabled) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 0.8;

    speech.pitch = 1;

    window.speechSynthesis.speak(
        speech
    );
}


// ======================================
// LISTEN BUTTON
// ======================================

listenButton.addEventListener(
    "click",
    function () {

        speak(
            "What is this?"
        );

    }
);


// ======================================
// MUTE / UNMUTE
// ======================================

muteButton.addEventListener(
    "click",
    function () {

        voiceEnabled =
            !voiceEnabled;


        if (voiceEnabled) {

            muteButton.textContent =
                "🔇 Mute Voice";

            speak(
                "Voice is turned on."
            );

        } else {

            window.speechSynthesis.cancel();

            muteButton.textContent =
                "🔊 Turn On Voice";

        }

    }
);


// ======================================
// CHECK ANSWER
// ======================================

function checkAnswer(selectedAnswer) {

    if (answered) {
        return;
    }

    answered = true;


    const question =
        levels[currentLevel][currentQuestion];


    const buttons =
        document.querySelectorAll(
            ".answer-button"
        );


    // Disable all buttons
    buttons.forEach(button => {

        button.disabled = true;

    });


    // Correct answer
    if (
        selectedAnswer ===
        question.answer
    ) {

        score++;

        scoreText.textContent =
            score;

        feedback.textContent =
            "🎉 Correct! Well done!";

        feedback.style.color =
            "#2e7d32";


        speak(
            "Correct! Well done!"
        );

    }

    // Wrong answer
    else {

        feedback.textContent =
            `❌ Not quite. The answer is ${question.answer}.`;

        feedback.style.color =
            "#d32f2f";


        speak(
            `Not quite. The answer is ${question.answer}.`
        );

    }


    // Enable next button
    nextButton.disabled =
        false;
}


// ======================================
// NEXT QUESTION
// ======================================

nextButton.addEventListener(
    "click",
    nextQuestion
);


function nextQuestion() {

    currentQuestion++;


    // More questions in current level
    if (
        currentQuestion <
        levels[currentLevel].length
    ) {

        showQuestion();

        return;

    }


    // More levels
    currentLevel++;

    currentQuestion = 0;


    if (
        currentLevel <
        levels.length
    ) {

        showQuestion();

        return;

    }


    // Game finished
    showFinalResult();
}


// ======================================
// FINAL RESULT
// ======================================

function showFinalResult() {

    progressBar.style.width =
        "100%";


    questionText.textContent =
        "🎉 Game Complete!";


    picture.style.display =
        "none";


    optionsContainer.innerHTML =
        "";


    feedback.textContent =
        `You scored ${score} out of 12!`;


    feedback.style.color =
        "#333";


    scoreText.textContent =
        score;


    nextButton.textContent =
        "🔄 Play Again";


    nextButton.disabled =
        false;


    nextButton.onclick =
        restartGame;


    speak(
        `Game complete! You scored ${score} out of 12.`
    );
}


// ======================================
// RESTART GAME
// ======================================

function restartGame() {

    currentLevel = 0;

    currentQuestion = 0;

    score = 0;

    picture.style.display =
        "block";


    nextButton.textContent =
        "Next Picture ➡️";


    nextButton.onclick =
        nextQuestion;


    showQuestion();
}


// ======================================
// START GAME
// ======================================

showQuestion();