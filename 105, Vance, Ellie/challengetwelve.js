//challenge twelve

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function start() {
    rl.question("Enter x (start number): ", function(x) {
        rl.question("Enter y (end number): ", function(y) {
            rl.question("Enter a (start multiplier): ", function(a) {
                rl.question("Enter b (end multiplier): ", function(b) {
                    
                    x = Number(x);
                    y = Number(y);
                    a = Number(a);
                    b = Number(b);

                    if (isNaN(x) || isNaN(y) || isNaN(a) || isNaN(b)) {
                        console.log("Invalid input! Program ending...");
                        rl.close();
                        return;
                    }

                    for (let i = x; i <= y; i++) {
                        for (let j = a; j <= b; j++) {
                            console.log(i + " * " + j + " = " + (i * j));
                        }
                        console.log(""); 
                    }
                    console.log(""); 

                    
                    start();
                });
            });
        });
    });
}

start();
