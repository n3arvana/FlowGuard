const container = document.getElementById("bubbleContainer");
const scoreDisplay = document.getElementById("score");
const finishButton = document.getElementById("finishButton");
const countdown = document.getElementById("countdown");

const beep1 = document.getElementById("beep1");
const beep2 = document.getElementById("beep2");
const beep3 = document.getElementById("beep3");
const goBeep = document.getElementById("goBeep");
const popSound = document.getElementById("popSound");

const beepPlayers = [beep3, beep2, beep1]; 

let score = 0;
let gameStarted = false;

function startCountdown() {
    let time = 3;

    function step() {
        countdown.textContent = time;

        if (time > 0) {
            const player = beepPlayers[3 - time]; 
            player.currentTime = 0;
            player.play();

            time--;
            setTimeout(step, 1000);
        } else {
            goBeep.currentTime = 0;
            goBeep.play();
            countdown.textContent = "GO!";

            setTimeout(() => {
                countdown.style.display = "none";
                startGame();
            }, 700);
        }
    }

    step();
}

function startGame() {
    gameStarted = true;
    scoreDisplay.style.display = "block";
    container.style.display = "block";
    finishButton.style.display = "block";
}

function createBubble() {
    if (!gameStarted) return;

    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    const x = Math.random() * (container.offsetWidth - 60);
    bubble.style.left = x + "px";

    const duration = Math.random() * 3 + 3;
    bubble.style.animationDuration = duration + "s";

    bubble.addEventListener("animationend", () => bubble.remove());

    bubble.addEventListener("click", () => {
        score++;
        scoreDisplay.textContent = "Bolhas estouradas: " + score;

        popSound.currentTime = 0;
        popSound.play();

        bubble.style.transition = "0.1s";
        bubble.style.transform = "scale(0)";
        setTimeout(() => bubble.remove(), 100);
    });

    container.appendChild(bubble);
}

startCountdown();
setInterval(createBubble, 600);

finishButton.addEventListener("click", () => {
    window.location.href = "index.html";
});
