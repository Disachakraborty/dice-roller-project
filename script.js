// =========================
// ELEMENTS
// =========================

const dice = document.getElementById("dice");
const diceNumber = document.getElementById("diceNumber");
const resultNumber = document.getElementById("resultNumber");

const rollBtn = document.getElementById("rollBtn");
const themeBtn = document.getElementById("themeBtn");

const history = document.getElementById("history");
const clearBtn = document.getElementById("clearBtn");


// =========================
// DICE SYMBOLS
// =========================

const diceSymbols = {
    1: "⚀",
    2: "⚁",
    3: "⚂",
    4: "⚃",
    5: "⚄",
    6: "⚅"
};


// =========================
// ROLL DICE
// =========================

function rollDice() {

    // Prevent multiple animations
    if (dice.classList.contains("rolling")) {
        return;
    }

    dice.classList.add("rolling");

    rollBtn.disabled = true;


    // Small random animation values
    let animationCount = 0;

    const randomAnimation = setInterval(() => {

        const randomNumber =
            Math.floor(Math.random() * 6) + 1;

        diceNumber.textContent =
            diceSymbols[randomNumber];

        resultNumber.textContent =
            randomNumber;

        animationCount++;

        if (animationCount >= 6) {

            clearInterval(randomAnimation);

            // Final number
            const finalNumber =
                Math.floor(Math.random() * 6) + 1;

            diceNumber.textContent =
                diceSymbols[finalNumber];

            resultNumber.textContent =
                finalNumber;

            addHistory(finalNumber);

            dice.classList.remove("rolling");

            rollBtn.disabled = false;
        }

    }, 100);

}


// =========================
// ADD TO HISTORY
// =========================

function addHistory(number) {

    // Remove empty message
    const emptyMessage =
        history.querySelector(".empty-history");

    if (emptyMessage) {
        emptyMessage.remove();
    }


    const item =
        document.createElement("div");

    item.className =
        "history-item";

    item.textContent =
        diceSymbols[number];


    history.prepend(item);
}


// =========================
// CLEAR HISTORY
// =========================

clearBtn.addEventListener("click", () => {

    history.innerHTML = `
        <span class="empty-history">
            No rolls yet
        </span>
    `;

});
// =========================
// ROLL BUTTON
// =========================

rollBtn.addEventListener("click", rollDice);


// =========================
// KEYBOARD SUPPORT
// =========================

document.addEventListener("keydown", (event) => {

    if (event.code === "Space") {

        event.preventDefault();

        rollDice();
    }

});


// =========================
// THEME TOGGLE
// =========================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");


    const isDark =
        document.body.classList.contains("dark");


    if (isDark) {

        themeBtn.textContent = "☀️";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        themeBtn.textContent = "🌙";

        localStorage.setItem(
            "theme",
            "light"
        );

    }

});


// =========================
// LOAD SAVED THEME
// =========================

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

} else {

    themeBtn.textContent = "🌙";

}