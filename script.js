const startButton = document.getElementById('start-btn');
const questionContainer = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const timerElement = document.getElementById('timer');
const blueScoreElement = document.getElementById('blueScore');
const greenScoreElement = document.getElementById('greenScore');

const correctSound = document.getElementById('correctSound');
const wrongSound = document.getElementById('wrongSound');
const winSound = document.getElementById('winSound');

let shuffledQuestions, currentQuestionIndex;
let scores = { blue: 0, green: 0 };
let countdown;

// Ερωτήσεις
const questions = [
    { team: 'blue', question: "Ποια από τις παρακάτω είναι ανανεώσιμη πηγή ενέργειας;", answers: ["Άνθρακας", "Πετρέλαιο", "Ηλιακή Ενέργεια", "Φυσικό Αέριο"], correct: 2 },
    { team: 'green', question: "Ποια μορφή ενέργειας δεν θεωρείται ανανεώσιμη;", answers: ["Αιολική", "Βιομάζα", "Γεωθερμική", "Πετρέλαιο"], correct: 3 },
    { team: 'blue', question: "Ποια πηγή ενέργειας είναι μη ανανεώσιμη;", answers: ["Ήλιος", "Άνεμος", "Άνθρακας", "Νερό"], correct: 2 },
    { team: 'green', question: "Ποια πηγή παράγει λιγότερη ρύπανση;", answers: ["Πετρέλαιο", "Αιολική ενέργεια", "Άνθρακας", "Πυρηνική ενέργεια"], correct: 1 },
    { team: 'blue', question: "Ποια είναι κοινωνική επίπτωση των ανανεώσιμων πηγών ενέργειας;", answers: ["Περισσότερες θέσεις εργασίας", "Αύξηση ρύπανσης", "Αύξηση τιμών καυσίμων", "Αύξηση εξόρυξης"], correct: 0 },
    { team: 'green', question: "Ποια δράση συμβάλλει στη βιωσιμότητα;", answers: ["Αλόγιστη χρήση ενέργειας", "Ανακύκλωση", "Καύση απορριμμάτων", "Υπερκατανάλωση"], correct: 1 },
    { team: 'blue', question: "Ποια τεχνολογία αποθηκεύει ενέργεια;", answers: ["Ηλιακοί συλλέκτες", "Μπαταρίες", "Ανεμογεννήτριες", "Γεννήτριες πετρελαίου"], correct: 1 },
    { team: 'green', question: "Ποια είναι καινοτομία στην καθαρή ενέργεια;", answers: ["Καύση άνθρακα", "Φωτοβολταϊκά", "Πυρηνικοί αντιδραστήρες", "Καύση φυσικού αερίου"], correct: 1 }
];

startButton.addEventListener('click', startGame);

function startGame() {
    startButton.style.display = 'none';
    shuffledQuestions = questions;
    currentQuestionIndex = 0;
    questionContainer.classList.remove('hide');
    nextQuestion();
}

function nextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

function showQuestion(questionObj) {
    if (!questionObj) {
        endGame();
        return;
    }

    speak(`${questionObj.team === 'blue' ? 'Μπλε ομάδα' : 'Πράσινη ομάδα'}, καλή επιτυχία!`);
    
    setTimeout(() => {
        speak(questionObj.question);
    }, 2000);

    setTimeout(() => {
        speak("Επιλέξτε τη σωστή απάντηση!");
        questionElement.innerHTML = `${questionObj.team === 'blue' ? '🔵 Μπλε Ομάδα' : '🟢 Πράσινη Ομάδα'}<br><br>${questionObj.question}`;
        answerButtonsElement.innerHTML = '';

        questionObj.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.innerText = answer;
            button.classList.add('btn');
            button.addEventListener('click', () => selectAnswer(index, questionObj));
            answerButtonsElement.appendChild(button);
        });

        startTimer();
    }, 4000);
}

function resetState() {
    clearInterval(countdown);
    timerElement.innerText = '30';
}

function startTimer() {
    let timeLeft = 30;
    countdown = setInterval(() => {
        timeLeft--;
        timerElement.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(countdown);
            selectAnswer(-1, shuffledQuestions[currentQuestionIndex]);
        }
    }, 1000);
}

function selectAnswer(selectedIndex, questionObj) {
    clearInterval(countdown);

    const buttons = Array.from(answerButtonsElement.children);
    buttons.forEach((button, index) => {
        if (index === questionObj.correct) {
            button.classList.add('correct');
        }
        if (index === selectedIndex && index !== questionObj.correct) {
            button.classList.add('wrong');
        }
    });

    if (selectedIndex === questionObj.correct) {
        scores[questionObj.team] += 20;
        correctSound.play();
    } else {
        wrongSound.play();
    }

    updateScores();

    setTimeout(() => {
        currentQuestionIndex++;
        nextQuestion();
    }, 3000);
}

function updateScores() {
    blueScoreElement.innerText = scores.blue;
    greenScoreElement.innerText = scores.green;
}

function endGame() {
    questionContainer.innerHTML = '';
    const winner = scores.blue > scores.green ? '🔵 Μπλε Ομάδα' : '🟢 Πράσινη Ομάδα';
    questionElement.innerHTML = `🎉 Συγχαρητήρια ${winner}! 🎉`;

    winSound.play();
    setTimeout(() => {
        speak(`Συγχαρητήρια ${winner}!`);
        launchConfetti();
    }, 1000);
}

function launchConfetti() {
    const confettiCanvas = document.getElementById('confetti-canvas');
    confettiCanvas.style.display = 'block';
    const confetti = confettiCanvas.getContext('2d');
    let pieces = [];

    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 30 + 10,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
            tilt: Math.random() * 10 - 10,
            tiltAngleIncrement: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }

    function drawConfetti() {
        confetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        pieces.forEach(p => {
            confetti.beginPath();
            confetti.lineWidth = p.r / 2;
            confetti.strokeStyle = p.color;
            confetti.moveTo(p.x + p.tilt + p.r / 4, p.y);
            confetti.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
            confetti.stroke();
        });
        updateConfetti();
        requestAnimationFrame(drawConfetti);
    }

    function updateConfetti() {
        pieces.forEach(p => {
            p.tiltAngle += p.tiltAngleIncrement;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.tilt = Math.sin(p.tiltAngle) * 15;

            if (p.y > confettiCanvas.height) {
                p.x = Math.random() * confettiCanvas.width;
                p.y = -20;
            }
        });
    }

    drawConfetti();
}

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'el-GR';
    utterance.rate = 1.1; // Λίγο πιο γρήγορη για πιο "πανηγυρικό" τόνο
    utterance.pitch = 1.2; // Λίγο πιο ψηλή φωνή για ενθουσιασμό
    window.speechSynthesis.speak(utterance);
}
