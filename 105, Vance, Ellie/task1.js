const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let firstNumber;

function askFirstNumber() {
  rl.question("Enter the first number: ", (input) => {
    const num = Number(input);

    if (isNaN(num)) {
      console.log("Invalid number. Try again.");
      askFirstNumber(); // repeat until valid
    } else {
      firstNumber = num;
      console.log("Thank you.");
      askSecondNumber(); // move to second number
    }
  });
}

function askSecondNumber() {
  rl.question("Enter the second number: ", (input) => {
    const num = Number(input);

    if (isNaN(num)) {
      console.log("Invalid number. Try again.");
      askSecondNumber(); // repeat until valid
    } else {
      const difference = (firstNumber ** 2) - (num ** 2);
      console.log(`The difference of squares is: ${difference}`);
      rl.close(); // end program
    }
  });
}

