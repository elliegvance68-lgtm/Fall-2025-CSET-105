var n = parseInt(prompt("Enter how many grocery items: "));

var groceries = [];
for (var i = 0; i < n; i++) {
    var item = prompt(`Enter item ${i + 1}:`);
    groceries.push(item);
}

console.log("Your grocery list:");
for (var i = 0; i < groceries.length; i++) {
    var item = groceries[i];
    console.log(`item ${i}: ${item}`);
}

while (true) {
    var searchItem = prompt("Search for an item (or type 'quit' to exit):");
    
    if (searchItem === "quit") {
        console.log("Exiting Grocery List Manager.");
        break;
    }

    if (groceries.includes(searchItem)) {
        console.log("Found");
    } else {
        console.log("Not found");
    }
}
