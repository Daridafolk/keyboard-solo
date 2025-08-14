const words = ["strawberry", "juce", "cherry", "orange", "pineapple", "melon", "watermelon", "lemon", "coconut"];
let currentWord = "";
let currentIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let timerInterval;
let timeElapsed = 60;
let timerRunning = false;

const wordElement = document.querySelector('.word');
const correctCountElement = document.querySelector('.correct-count');
const wrongCountElement = document.querySelector('.wrong-count');
const mistakesElement = document.querySelector('.word-mistakes');
const timerElement = document.querySelector('#timer');
const resultElement = document.querySelector('#result');


function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}


function displayWord() {
    wordElement.innerHTML = '';
    currentWord.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.className = 'char';
        if (index < currentIndex) {
            span.style.color = 'green';
        } else {
            span.style.color = 'black';
        }
        wordElement.append(span);
    });
}


function initGame() {
    currentWord = getRandomWord();
    currentIndex = 0;
    mistakesInWord = 0;
    displayWord();
    correctCountElement.textContent = correctCount;
    wrongCountElement.textContent = wrongCount;

}

function startTimer() {
    timerInterval = setInterval(() => {
        timeElapsed--;
        const minutes = Math.floor(timeElapsed / 60);
        const seconds = timeElapsed % 60;
        timerElement.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timeElapsed <= 0) {
            clearInterval(timerInterval);
            endGame(false);
        }
    }, 1000);
}

function endGame(isWin) {
    clearInterval(timerInterval);
    wordElement.innerHTML = '';
    resultElement.textContent = isWin ? "Вы выиграли!" : "Вы проиграли!";
    resultElement.classList.remove('hidden');
    resultElement.style.display = 'flex';
}

document.addEventListener('keydown', (event) => {
    const inputChar = event.key;

    if (!timerRunning) {
        startTimer();
        timerRunning = true;
    }

    if (inputChar === currentWord[currentIndex]) {
        currentIndex++;
        displayWord();

        if (currentIndex === currentWord.length) {
            if (mistakesInWord === 0) {
                correctCount++;
                correctCountElement.textContent = correctCount;
            } else {
                wrongCount++;
                wrongCountElement.textContent = wrongCount;
            }

            if (correctCount === 5) {
                endGame(true);
            } else {
                initGame();
            }
        }
    } else {
        if (mistakesInWord === 0) {
            mistakesInWord++;
            const spans = wordElement.querySelectorAll('.char');
            spans[currentIndex].style.color = 'red';

            wrongCount++;
            wrongCountElement.textContent = wrongCount;

            if (wrongCount === 5) {
                endGame(false);
            } else {
                initGame();
            }

        }
    }
});


initGame();