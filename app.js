let userScore = 0;
let compScore = 0;
let roundsPlayed = 0;
const TOTAL_ROUNDS = 5;
 
const choices = document.querySelectorAll(".Choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");
 
// ── Confetti ────────────────────────────────────────────────────────────────
const launchConfetti = () => {
    const canvas = document.getElementById("confetti-canvas");
    canvas.style.display = "block";
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
 
    const pieces = Array.from({ length: 180 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        w: Math.random() * 12 + 6,
        h: Math.random() * 6 + 4,
        color: `hsl(${Math.random() * 360},90%,55%)`,
        speed: Math.random() * 4 + 2,
        angle: Math.random() * 360,
        spin: (Math.random() - 0.5) * 6,
        drift: (Math.random() - 0.5) * 2,
    }));
 
    let frame;
    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        pieces.forEach((p) => {
            p.y += p.speed;
            p.x += p.drift;
            p.angle += p.spin;
            if (p.y < canvas.height + 20) alive = true;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.angle * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        if (alive) {
            frame = requestAnimationFrame(draw);
        } else {
            canvas.style.display = "none";
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    };
    draw();
    // Auto-stop after 4 seconds
    setTimeout(() => {
        cancelAnimationFrame(frame);
        canvas.style.display = "none";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 4000);
};
 
// ── Popup ────────────────────────────────────────────────────────────────────
const showPopup = (result) => {
    const overlay = document.getElementById("popup-overlay");
    const title = document.getElementById("popup-title");
    const subtitle = document.getElementById("popup-subtitle");
 
    if (result === "win") {
        title.textContent = "🎉 Congratulations!";
        subtitle.textContent = `You won the match ${userScore}–${compScore}! You're unstoppable!`;
        overlay.classList.add("win");
        overlay.classList.remove("lose", "draw");
        launchConfetti();
    } else if (result === "lose") {
        title.textContent = "😔 Better Luck Next Time!";
        subtitle.textContent = `The computer won ${compScore}–${userScore}. You'll get 'em next round!`;
        overlay.classList.add("lose");
        overlay.classList.remove("win", "draw");
    } else {
        title.textContent = "🤝 It's a Draw!";
        subtitle.textContent = `You both scored ${userScore}–${compScore}. A perfectly matched game!`;
        overlay.classList.add("draw");
        overlay.classList.remove("win", "lose");
    }
    overlay.style.display = "flex";
};
 
const resetGame = () => {
    userScore = 0;
    compScore = 0;
    roundsPlayed = 0;
    document.getElementById("current-round").innerText = 0;
    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    msg.innerText = "Play Your Move";
    msg.style.backgroundColor = "darkslategray";
    document.getElementById("popup-overlay").style.display = "none";
    // Re-enable choices
    choices.forEach((c) => (c.style.pointerEvents = "auto"));
};
 
// ── Core game logic ──────────────────────────────────────────────────────────
const gencompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * 3)];
};
 
const drawGame = () => {
    msg.innerText = "It's a Draw! Play Again";
    msg.style.backgroundColor = "blue";
    msg.style.color = "white";
};
 
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `YOU WIN! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `YOU LOSE! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "white";
    }
};
 
const checkMatchOver = () => {
    if (roundsPlayed >= TOTAL_ROUNDS) {
        // Disable further clicks until reset
        choices.forEach((c) => (c.style.pointerEvents = "none"));
        setTimeout(() => {
            if (userScore > compScore) showPopup("win");
            else if (compScore > userScore) showPopup("lose");
            else showPopup("draw");
        }, 600);
    }
};
 
const playGame = (userChoice) => {
    const compChoice = gencompchoice();
 
    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin;
        if (userChoice === "rock")         userWin = compChoice !== "paper";
        else if (userChoice === "paper")   userWin = compChoice !== "scissors";
        else                               userWin = compChoice !== "rock";
 
        showWinner(userWin, userChoice, compChoice);
    }
 
    roundsPlayed++;
    document.getElementById("current-round").innerText = roundsPlayed;
    checkMatchOver();
};
 
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
 
document.getElementById("play-again-btn").addEventListener("click", resetGame);