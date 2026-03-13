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
    // Game logic would go here, but it's not implemented in this snippet
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    rl.close();
  }
}
