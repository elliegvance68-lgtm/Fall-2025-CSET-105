var groceries = ["Milk", "Eggs", "Frosted Flakes", "Salami", "Juice"];

for (var i = 0; i < groceries.length; i++) {
    var item = groceries[i];
    console.log(`item ${i}: ${item}`);
}

groceries.push("Bread");
console.log("After push:", groceries);

groceries.unshift("Bananas");
console.log("After unshift:", groceries);

var lastItem = groceries.pop();
console.log("Popped item:", lastItem);
console.log("After pop:", groceries);

var firstItem = groceries.shift();
console.log("Shifted item:", firstItem);
console.log("After shift:", groceries);

var searchItem = "Eggs";  
if (groceries.includes(searchItem)) {
    console.log(`${searchItem} → Found`);
} else {
    console.log(`${searchItem} → Not found`);
}
