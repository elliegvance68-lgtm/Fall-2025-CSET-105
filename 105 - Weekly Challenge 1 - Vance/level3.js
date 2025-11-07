const prompt = require("prompt-sync")();

console.log("Choose game mode:");
console.log("1) Max Score (20 questions)");
console.log("2) Three Lives");
let mode = Number(prompt("Enter 1 or 2: "));

console.log("\nChoose difficulty:");
console.log("1) Easy");
console.log("2) Medium");
console.log("3) Hard");
let difficulty = Number(prompt("Enter 1, 2, or 3: "));

if (mode === 1) {
    maxScore(difficulty);
} else {
    threeLives(difficulty);
}

function maxScore(difficulty) {
    let score = 0;

    for (let question = 1; question <= 20; question++) {
        let q = getQuestion(difficulty);
        console.log(q.num1, q.op, q.num2, "=");

        let input = prompt("Your answer: ");

        if (input.trim() === "" || isNaN(input)) {
            console.log("Skipped. Score:", score);
            continue;
        }

        input = Number(input);

        if (input === q.ans) {
            score += 10;
            console.log("Correct! Score:", score);
        } else {
            score -= 5;
            console.log("Wrong! Score:", score);
        }
    }

    console.log("Game over! Your final score:", score);
}

function threeLives(difficulty) {
    let score = 0;
    let lives = 3;
    let question = 1;

    while (lives > 0) {
        let q = getQuestion(difficulty);
        console.log(q.num1, q.op, q.num2, "=");

        let input = prompt("Your answer: ");

        if (input.trim() === "" || isNaN(input)) {
            console.log("Skipped. Score:", score);
            question++;
            continue;
        }

        input = Number(input);

        if (input === q.ans) {
            score += 10;
            console.log("Correct! Score:", score);
        } else {
            score -= 5;
            lives--;
            console.log("Wrong! Score:", score, "| Lives left:", lives);
        }
        question++;
    }

    console.log("Game over! Your final score:", score);
}

function getQuestion(difficulty) {
    let num1, num2, op, ans;
    const easyOps = ["+", "-"];
    const allOps = ["+", "-", "*", "/", "%"];

    if (difficulty === 1) {
        num1 = rand(1, 9);
        num2 = rand(1, 9);
        op = easyOps[rand(0, easyOps.length - 1)];
    } else if (difficulty === 2) {
        op = allOps[rand(0, allOps.length - 1)];
        if (op === "+" || op === "-") {
            num1 = rand(10, 99);
            num2 = rand(10, 99);
        } else {
            num1 = rand(1, 9);
            num2 = rand(1, 9);
            while (num2 === 0 || (["/", "%"].includes(op) && num1 % num2 !== 0)) {
                num2 = rand(1, 9);
            }
        }
    } else {
        op = allOps[rand(0, allOps.length - 1)];
        if (op === "+" || op === "-") {
            num1 = rand(100, 999);
            num2 = rand(100, 999);
        } else {
            num1 = rand(10, 99);
            num2 = rand(1, 9);
            while (num2 === 0 || (["/", "%"].includes(op) && num1 % num2 !== 0)) {
                num2 = rand(1, 9);
            }
        }
    }

    switch (op) {
        case "+":
            ans = num1 + num2;
            break;
        case "-":
            ans = num1 - num2;
            break;
        case "*":
            ans = num1 * num2;
            break;
        case "/":
            ans = num1 / num2;
            break;
        case "%":
            ans = num1 % num2;
            break;
    }

    return { num1, num2, op, ans };
}

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


//again with this one i dont know why its not working, when i asked chatgpt it said my code looked good, not sure why after it asks me which mode im playing it just completely stops running.