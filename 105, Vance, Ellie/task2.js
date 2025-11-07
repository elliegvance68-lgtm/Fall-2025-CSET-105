const readline = require("readline");

// Create input/output interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to ask for a number
function askNumber() {
  rl.question("Please enter a number: ", (input) => {
    const number = Number(input);

    if (isNaN(number)) {
      console.log("❌ Invalid number. Try again.");
      askNumber(); // ask again
    } else {
      console.log(`✅ You entered a valid number: ${number}`);
      rl.close(); // end program
    }
  });
}

// Start asking
askNumber();
