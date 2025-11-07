//calculator

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => rl.question(question, answer => resolve(answer)));
}

async function calculator() {
    while (true) {
        console.log("\nPlease select an option:");
        console.log("1. Add");
        console.log("2. Subtract");
        console.log("3. Multiply");
        console.log("4. Divide");
        console.log("5. Quit");

        let option = await ask("Enter your choice: ");
        option = Number(option);

        if (option === 5) {
            console.log("Goodbye!");
            break;
        }

        if (![1, 2, 3, 4].includes(option)) {
            console.log("Please select a valid option.");
            continue;
        }

        let num1, num2;
        while (true) {
            num1 = Number(await ask("Enter the first number: "));
            num2 = Number(await ask("Enter the second number: "));

            if (!isNaN(num1) && !isNaN(num2)) break;

            console.log("Invalid input! Please enter valid numbers.");
        }

        let result;
        switch (option) {
            case 1:
                result = num1 + num2;
                console.log(`Result: ${num1} + ${num2} = ${result}`);
                break;
            case 2:
                result = num1 - num2;
                console.log(`Result: ${num1} - ${num2} = ${result}`);
                break;
            case 3:
                result = num1 * num2;
                console.log(`Result: ${num1} * ${num2} = ${result}`);
                break;
            case 4:
                if (num2 === 0) {
                    console.log("Error: Division by zero is not allowed!");
                } else {
                    result = num1 / num2;
                    console.log(`Result: ${num1} / ${num2} = ${result}`);
                }
                break;
        }
    }

    rl.close();
}

calculator();
