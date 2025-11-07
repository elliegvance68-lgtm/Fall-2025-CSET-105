var animals = ["cat", "dog", "lion", "tiger", "elephant"];
console.log("Original array:", animals);

function addAtIndex(arr, index, element) {
    if (index >= 0 && index <= arr.length) {
        arr.splice(index, 0, element); 
        console.log(`Added "${element}" at index ${index}`);
    } else {
        console.log("Invalid index");
    }
    return arr;
}

animals = addAtIndex(animals, 4, "bear");

console.log("Array after insertion:", animals);
