const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const rl = readline.createInterface({ input, output });

async function startGame() {
  console.log("Welcome to the Number Guessing Game!");
  console.log("I'm thinking of a number between 1 and 100.");
  try {
    console.log("Please select a difficulty level:");
    console.log("1. Easy (10 attempts)");
    console.log("2. Medium (5 attempts)");
    console.log("3. Hard (3 attempts)");

    const difficulty = await rl.question(
      "Enter the number corresponding to your chosen difficulty: ",
    );

    let lives;
    let difficultyName;
    switch (difficulty) {
      case "1":
        lives = 10;
        difficultyName = "Easy";
        break;
      case "2":
        lives = 5;
        difficultyName = "Medium";
        break;
      case "3":
        lives = 3;
        difficultyName = "Hard";
        break;
      default:
        console.log("Invalid choice. Defaulting to Easy.");
        lives = 10;
        difficultyName = "Easy";
    }
    console.log(
      `You have selected ${difficultyName} difficulty. You have ${lives} attempts to guess the number.`,
    );
    console.log("Let's start the game!");
    const targetNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    while (lives > 0) {
      const guess = await rl.question("Enter your guess: ");
      const guessNumber = parseInt(guess, 10);
      if (isNaN(guessNumber) || guessNumber < 1 || guessNumber > 100) {
        console.log("Please enter a valid number between 1 and 100.");
        continue;
      }
      attempts++;
      if (guessNumber === targetNumber) {
        console.log(
          `Congratulations! You guessed the correct number, ${targetNumber}, in ${attempts} attempts!`,
        );
        return;
      } else if (guessNumber < targetNumber) {
        console.log("Too low! Try again.");
      } else {
        console.log("Too high! Try again.");
      }
      lives--;
      console.log(`You have ${lives} lives left.`);
    }
    if (lives === 0) {
      console.log(
        `Game over! You ran out of lives. The number was ${targetNumber}.`,
      );
    }
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    rl.close();
  }
}

startGame();
