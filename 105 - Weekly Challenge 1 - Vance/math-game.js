const prompt = require("prompt-sync")();

console.log("Pick your mode");

let pick = Number(prompt("1) Max score or 2) Three lives: "));

if (pick === 1) {
    maxScore();
} else {
    threeLives();
}

function rotateOperator(signValue) {
    if (signValue === 1) return [2, "-"];
    if (signValue === 2) return [3, "*"];
    if (signValue === 3) return [1, "+"];
}


function maxScore() {
    let question = 1;
    let num1 = 1;
    let num2 = 2;
    let score = 0;

    let sign = "+";
    let signValue = 1;

    while (question <= 20) {
        console.log(`${num1} ${sign} ${num2} =`);

        let answer;
        if (signValue === 1) {
            answer = num1 + num2;
        } else if (signValue === 2) {
            answer = num1 - num2;
        } else if (signValue === 3) {
            answer = num1 * num2;
        }

        let input = prompt("Enter your answer: ");

        if (isNaN(Number(input)) || input.trim() === "") {
            console.log("Skipped. Your score is still:", score);
        } else {
            input = Number(input);
            if (input === answer) {
                score += 10;
                console.log("Correct! Your score is:", score);
            } else {
                score -= 5;
                console.log("Wrong answer! Your score is:", score);
            }
        }

        question++;
        num1++;
        num2++;
        [signValue, sign] = rotateOperator(signValue);
    }

    console.log("Game over! Your score:", score);
}


function threeLives() {
    let lives = 3;
    let num1 = 1;
    let num2 = 2;
    let score = 0;

    let sign = "+";
    let signValue = 1;

    while (lives > 0) {
        console.log(`${num1} ${sign} ${num2} =`);

        let answer;
        if (signValue === 1) {
            answer = num1 + num2;
        } else if (signValue === 2) {
            answer = num1 - num2;
        } else if (signValue === 3) {
            answer = num1 * num2;
        }

        let input = prompt("Enter your answer: ");

        if (isNaN(Number(input)) || input.trim() === "") {
            console.log("Skipped. Your score is still:", score);
        } else {
            input = Number(input);
            if (input === answer) {
                score += 10;
                console.log("Correct! Your score is:", score);
            } else {
                score -= 5;
                lives -= 1;
                console.log("Wrong answer! Your score is:", score, "| Lives left:", lives);
            }
        }

        num1++;
        num2++;
        [signValue, sign] = rotateOperator(signValue);
    }

    console.log("Game over! Your score:", score);
}

//I cant figure out why nothings working, tried asking chatgpt, that didnt help. Dont know what else to do