let secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 5;

function checkGuess() {
    let userGuess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");
    let winSound = document.getElementById("winSound");
    let loseSound = document.getElementById("loseSound");

    if (!userGuess) {
        message.textContent = "❗ Введи число";
        return;
    }

    // 🎉 ПОБЕДА
    if (userGuess === secretNumber) {
        message.textContent = "🎉 Ты выиграл!";
        message.classList.add("win");

        if (winSound) {
            winSound.currentTime = 0;
            winSound.play();
        }

        document.getElementById("restartBtn").style.display = "inline-block";
        return;
    }

    // ➖ уменьшаем попытки
    attempts--;
    document.getElementById("attempts").textContent =
        "Осталось попыток: " + attempts;

    // 😢 ПРОИГРЫШ
    if (attempts === 0) {
        message.textContent =
            "😢 Ты проиграл! Число было: " + secretNumber;

        if (loseSound) {
            loseSound.currentTime = 0;
            loseSound.play();
        }

        document.getElementById("restartBtn").style.display = "inline-block";
        return;
    }

    // 🔍 ПОДСКАЗКА
    if (userGuess > secretNumber) {
        message.textContent = "📈 Слишком много";
    } else {
        message.textContent = "📉 Слишком мало";
    }
}

function restartGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 5;

    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent =
        "Осталось попыток: 5";

    document.getElementById("guess").value = "";
    document.getElementById("restartBtn").style.display = "none";
}