var numbers = [];

var n = 5;


numbers.push(10);
numbers.push(20);
numbers.push(30);
numbers.push(40);
numbers.push(50);

console.log("Numbers in array:", numbers);

for (var i = 0; i < numbers.length; i++) {
    var num = numbers[i];
    console.log(`number ${i}: ${num}`);
}

var sum = 0;
for (var i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log("The sum of the array is:", sum);
