const letters = "abcdefghijklmnopqrstuvwxyz";

let lettersArray = Array.from(letters);

let letterContainer = document.querySelector(".letters");

lettersArray.forEach((letter) => {
  let span = document.createElement("span");

  let theLetter = document.createTextNode(letter);

  span.appendChild(theLetter);

  span.className = "letter-box";

  letterContainer.appendChild(span);
});

const words = {
  programming: [
    "php",
    "javascript",
    "go",
    "scala",
    "fortran",
    "r",
    "mysql",
    "python",
  ],

  movies: [
    "Prestige",
    "Inception",
    "Parasite",
    "Interstellar",
    "Whiplash",
    "Memento",
    "Coco",
    "Up",
  ],

  people: [
    "Albert Einstein",
    "Hitchcock",
    "Alexander",
    "Cleopatra",
    "Mahatma Ghandi",
  ],

  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"],
};

let allKeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allKeys.length);

let randomPropName = allKeys[randomPropNumber];

let randomPropValue = words[randomPropName];

let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);

let randomValueValue = randomPropValue[randomValueNumber];

document.querySelector(".game-info .category span").innerHTML = randomPropName;

let letterGuess = document.querySelector(".letters-guess");

let letterAndSpace = Array.from(randomValueValue);

letterAndSpace.forEach((letter) => {
  let emptySpan = document.createElement("span");

  if (letter == " ") {
    emptySpan.className = "with-space";
  }

  letterGuess.appendChild(emptySpan);
});

let guessSpan = document.querySelectorAll(".letters-guess span");

let wrongAttempts = 0;

let theDraw = document.querySelector(".hangman-draw");

document.addEventListener("click", (e) => {
  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");

    let letterClicked = e.target.innerHTML.toLowerCase();

    let chosenWord = Array.from(randomValueValue.toLowerCase());

    let status = false;

    letterAndSpace.forEach((wordLetter, wordIndex) => {
      if (letterClicked === wordLetter) {
        status = true;

        guessSpan.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {
            span.innerHTML = letterClicked;
          }
        });
      }
    });

    if (status !== true) {
      wrongAttempts++;

      theDraw.classList.add(`wrong-${wrongAttempts}`);

      if (wrongAttempts === 8) {
        endGame();

        letterContainer.classList.add(`finshed`);
      }
    }
  }
});

function endGame() {
  let div = document.createElement("div");

  let divText = document.createTextNode(
    `Game Over The Word Is ${randomValueValue}`
  );

  div.appendChild(divText);

  div.className = "game-over";

  document.body.appendChild(div);
}
