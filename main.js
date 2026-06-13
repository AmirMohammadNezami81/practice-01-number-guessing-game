const numberInputElement = document.querySelector(".number-input-js");
const monitorElement = document.querySelector(".monitor-js");
const attemptsElement = document.querySelector(".attempts-js");
const restartButtonElement = document.querySelector(".restart-button-js");

let randomNumber = Math.round(Math.random() * 100);
let inputTimeoutID;

let attempts = 0;
let gussedCorrect = false;
let history = [];

numberInputElement.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !gussedCorrect) {
    const userGuess = numberInputElement.value;
    numberInputElement.value = "";

    attempts++;
    attemptsElement.textContent = `Attempts: ${ attempts }`;

    numberInputElement.style.backgroundColor = "#00ff00";

    if (!inputTimeoutID) {
      inputTimeoutID = setTimeout(() => {
        numberInputElement.style.backgroundColor = "#ffffff";
        inputTimeoutID = undefined;
      }, 150);
    }

    if (userGuess > randomNumber) {
      monitorElement.textContent = `${ userGuess } is Greater than!`;
    } else if (userGuess < randomNumber) {
      monitorElement.textContent = `${ userGuess } is Less than!`;
    } else {
      monitorElement.textContent = `You gussed ${ randomNumber } correctly.`;

      if (history.length < 3) {
        history.push(attempts);
      } else {
        history.unshift(attempts);
        history.pop();
      }
      let historyHTML = "";
      history.forEach((result) => {
        historyHTML += `
          <span style="margin-right:5px;">${ result }</span>
        `;
      });
      document.querySelector(".history-js").innerHTML = `History: ${ historyHTML }`;

      numberInputElement.value = "";
      gussedCorrect = true;
      restartButtonElement.style.display = "block";
    }
  }
});

restartButtonElement.addEventListener("click", () => {
  gussedCorrect = false;
  restartButtonElement.style.display = "none";
  attempts = 0;
  attemptsElement.textContent = `Attempts: ${ attempts }`;
  monitorElement.textContent = "Guess again!";
  randomNumber = Math.round(Math.random() * 100);
});

document.body.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    gussedCorrect = false;
    restartButtonElement.style.display = "none";
    attempts = 0;
    attemptsElement.textContent = `Attempts: ${ attempts }`;
    monitorElement.textContent = "Guess again!";
    randomNumber = Math.round(Math.random() * 100);
  }
});