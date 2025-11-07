const prompt = require("prompt-sync")();

var n = parseInt(prompt("Enter the position (n): "));

var fib = [0, 1];

for (var i = 2; i <= n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
}

console.log(`The ${n}th Fibonacci number is: ${fib[n]}`);
console.log("Fibonacci sequence up to n:", fib);

